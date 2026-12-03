'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface AmbientCanvasProps {
  scrollProgress?: number;
  onLoaded?: () => void;
}

// Exponential inertia damping helper using THREE.MathUtils.damp
function dampVector3(current: THREE.Vector3, target: THREE.Vector3, lambda: number, delta: number) {
  current.x = THREE.MathUtils.damp(current.x, target.x, lambda, delta);
  current.y = THREE.MathUtils.damp(current.y, target.y, lambda, delta);
  current.z = THREE.MathUtils.damp(current.z, target.z, lambda, delta);
}

export default function AmbientCanvas({
  scrollProgress = 0,
  onLoaded,
}: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const scrollRef = useRef<number>(scrollProgress);
  scrollRef.current = scrollProgress;

  const onLoadedRef = useRef(onLoaded);
  onLoadedRef.current = onLoaded;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animationFrameId: number;
    let isMounted = true;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#000000');
    scene.fog = new THREE.FogExp2('#000000', 0.012);

    const sizes = {
      width: window.innerWidth,
      height: window.innerHeight,
    };
    const isPortrait = sizes.width < 768 || sizes.width / sizes.height < 1.0;

    const camera = new THREE.PerspectiveCamera(
      isPortrait ? 54 : 45,
      sizes.width / sizes.height,
      0.5,
      500
    );
    camera.position.set(0, 1.8, 4.8);
    scene.add(camera);

    // 2. Full-Screen Liquid Metallic Waves Background Shader
    const shaderUniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(sizes.width, sizes.height) },
      uScroll: { value: 0 },
    };

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      varying vec2 vUv;
      uniform float uTime;
      uniform vec2 uResolution;
      uniform float uScroll;

      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / uResolution.y;

        float time = uTime * 0.08;
        float scroll = uScroll;

        float angle1 = 0.6;
        float angle2 = -0.7;
        float angle3 = 1.2;

        float freq1 = 2.4;
        float freq2 = 3.2;
        float freq3 = 4.0;

        vec2 warpedUv = uv;
        float scrollDeform = scroll * 5.0;

        warpedUv.x += sin(uv.y * 2.5 + time * 0.2 + scrollDeform) * 0.35;
        warpedUv.y += cos(uv.x * 2.5 - time * 0.15 - scrollDeform * 0.8) * 0.35;

        warpedUv.x += sin(uv.y * 1.2 - time * 0.1 - scrollDeform * 1.5) * 0.25;
        warpedUv.y += cos(uv.x * 1.2 + time * 0.18 + scrollDeform * 1.2) * 0.25;

        vec2 scrollDrift = vec2(scroll * 0.04, -scroll * 0.02);
        warpedUv += scrollDrift;

        vec2 dir1 = vec2(cos(angle1), sin(angle1));
        vec2 dir2 = vec2(cos(angle2), sin(angle2));
        vec2 dir3 = vec2(cos(angle3), sin(angle3));

        float w1 = sin(dot(warpedUv, dir1) * freq1 + time * 1.0);
        float w2 = cos(dot(warpedUv, dir2) * freq2 - time * 1.4 + w1 * 0.4);
        float w3 = sin(dot(warpedUv, dir3) * freq3 + time * 1.8 + w2 * 0.5);

        float waveField = w1 * 0.50 + w2 * 0.35 + w3 * 0.15;

        float wideSheen = pow(max(0.0, 1.0 - abs(waveField - 0.1)), 2.5);
        float crispSpecular = pow(max(0.0, 1.0 - abs(waveField - 0.15)), 8.0);
        float crest = wideSheen * 0.5 + crispSpecular * 0.9;

        // Molten Gold to Sapphire Blue
        vec3 c0_shadow = vec3(0.0012, 0.0008, 0.0005);
        vec3 c0_wave1  = vec3(0.095, 0.050, 0.018);
        vec3 c0_wave2  = vec3(0.055, 0.028, 0.010);
        vec3 c0_crest  = vec3(0.50, 0.35, 0.20);

        vec3 c1_shadow = vec3(0.0004, 0.0007, 0.0014);
        vec3 c1_wave1  = vec3(0.018, 0.042, 0.075);
        vec3 c1_wave2  = vec3(0.010, 0.024, 0.052);
        vec3 c1_crest  = vec3(0.20, 0.40, 0.65);

        float t = smoothstep(0.0, 1.0, scroll);
        vec3 colShadow = mix(c0_shadow, c1_shadow, t);
        vec3 colWave1  = mix(c0_wave1, c1_wave1, t);
        vec3 colWave2  = mix(c0_wave2, c1_wave2, t);
        vec3 colCrest  = mix(c0_crest, c1_crest, t);

        vec3 color = colShadow;
        color = mix(color, colWave2, smoothstep(-0.6, 0.2, waveField));
        color = mix(color, colWave1, smoothstep(0.0, 0.8, waveField));
        color += colCrest * crest * 1.45;

        float vignette = 1.0 - dot(uv, uv) * 0.14;
        color *= vignette;

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    const bgMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: shaderUniforms,
      depthWrite: false,
      depthTest: false,
    });

    const bgGeometry = new THREE.PlaneGeometry(32, 32);
    const bgMesh = new THREE.Mesh(bgGeometry, bgMaterial);
    bgMesh.position.set(0.0, 0.0, -8.0);
    bgMesh.renderOrder = -10;
    camera.add(bgMesh);

    // 3. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      logarithmicDepthBuffer: true,
    });
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isPortrait ? 1.0 : 1.2));
    renderer.shadowMap.enabled = false;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.8;

    // 4. Atmospheric Forge Sparks
    function createSparkTexture(): THREE.CanvasTexture {
      const canvasElement = document.createElement('canvas');
      canvasElement.width = 16;
      canvasElement.height = 16;
      const ctx = canvasElement.getContext('2d');
      if (ctx) {
        const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.25, 'rgba(255, 240, 200, 0.85)');
        gradient.addColorStop(0.6, 'rgba(212, 175, 55, 0.35)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 16, 16);
      }
      return new THREE.CanvasTexture(canvasElement);
    }

    const sparkCount = isPortrait ? 140 : 280;
    const sparkPositions = new Float32Array(sparkCount * 3);
    const sparkColors = new Float32Array(sparkCount * 3);
    const sparkData: Array<{
      speedX: number;
      speedY: number;
      speedZ: number;
    }> = [];

    for (let i = 0; i < sparkCount; i++) {
      sparkPositions[i * 3] = (Math.random() - 0.5) * 8.0;
      sparkPositions[i * 3 + 1] = (Math.random() - 0.5) * 6.0;
      sparkPositions[i * 3 + 2] = (Math.random() - 0.5) * 8.0;

      if (Math.random() < 0.65) {
        sparkColors[i * 3] = 1.0;
        sparkColors[i * 3 + 1] = 0.55 + Math.random() * 0.25;
        sparkColors[i * 3 + 2] = 0.1;
      } else {
        sparkColors[i * 3] = 0.55 + Math.random() * 0.2;
        sparkColors[i * 3 + 1] = 0.85;
        sparkColors[i * 3 + 2] = 1.0;
      }

      sparkData.push({
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: 0.15 + Math.random() * 0.35,
        speedZ: (Math.random() - 0.5) * 0.3,
      });
    }

    const sparkGeometry = new THREE.BufferGeometry();
    sparkGeometry.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    sparkGeometry.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));

    const sparkTexture = createSparkTexture();
    const sparkMaterial = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      map: sparkTexture,
    });

    const sparkParticles = new THREE.Points(sparkGeometry, sparkMaterial);
    scene.add(sparkParticles);

    if (onLoadedRef.current) {
      onLoadedRef.current();
    }

    // 5. Resize Listener
    const onResize = () => {
      sizes.width = window.innerWidth;
      sizes.height = window.innerHeight;
      const currentIsPortrait = sizes.width < 768 || sizes.width / sizes.height < 1.0;
      camera.fov = currentIsPortrait ? 54 : 45;
      camera.aspect = sizes.width / sizes.height;
      camera.updateProjectionMatrix();
      renderer.setSize(sizes.width, sizes.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, currentIsPortrait ? 1.0 : 1.2));
      shaderUniforms.uResolution.value.set(sizes.width, sizes.height);
    };
    window.addEventListener('resize', onResize);

    // 6. Main Render Loop
    const targetCameraPos = new THREE.Vector3(0, 1.8, 4.8);
    const targetLookAt = new THREE.Vector3(0, 0.2, 0.0);
    const currentLookAt = new THREE.Vector3(0, 0.2, 0.0);
    const clock = new THREE.Clock();

    const animate = () => {
      if (!isMounted) return;
      animationFrameId = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsedTime = clock.getElapsedTime();
      const p = Math.min(Math.max(scrollRef.current, 0), 1);

      // Animate forge sparks
      const posArray = sparkParticles.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < sparkCount; i++) {
        const idx = i * 3;
        const data = sparkData[i];
        posArray[idx] += data.speedX * delta;
        posArray[idx + 1] += data.speedY * delta;
        posArray[idx + 2] += data.speedZ * delta;

        if (posArray[idx + 1] > 3.2 || Math.abs(posArray[idx]) > 3.8 || Math.abs(posArray[idx + 2]) > 3.8) {
          posArray[idx + 1] = -2.5;
          posArray[idx] = (Math.random() - 0.5) * 3.5;
          posArray[idx + 2] = (Math.random() - 0.5) * 3.5;
        }
      }
      sparkParticles.geometry.attributes.position.needsUpdate = true;

      const currentIsPortrait = sizes.width < 768 || sizes.width / sizes.height < 1.0;
      const mobileDist = currentIsPortrait ? 1.35 : 1.0;

      const floatY = Math.sin(elapsedTime * 0.35) * 0.12;
      const floatX = Math.cos(elapsedTime * 0.25) * 0.18;
      targetCameraPos.set(floatX, (1.8 + floatY - p * 0.8) * (currentIsPortrait ? 1.1 : 1.0), 4.8 * mobileDist);
      targetLookAt.set(0, 0.2 - p * 0.8, 0);

      dampVector3(camera.position, targetCameraPos, 3.8, delta);
      dampVector3(currentLookAt, targetLookAt, 4.2, delta);
      camera.lookAt(currentLookAt);

      shaderUniforms.uTime.value = elapsedTime;
      shaderUniforms.uScroll.value = p;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      isMounted = false;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', onResize);
      bgGeometry.dispose();
      bgMaterial.dispose();
      sparkGeometry.dispose();
      sparkMaterial.dispose();
      sparkTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      id="webgl-canvas-container"
      className="fixed inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full block outline-none" />
    </div>
  );
}
