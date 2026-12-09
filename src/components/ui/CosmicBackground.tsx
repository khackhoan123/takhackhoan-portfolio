'use client';

import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  depth: number;
  twinkleSpeed: number;
  twinklePhase: number;
  tint: string;
}

const STAR_COUNT = 105;

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nebulaIndigoRef = useRef<HTMLDivElement | null>(null);
  const nebulaAmberRef = useRef<HTMLDivElement | null>(null);
  const nebulaSlateRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId: number | null = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const stars: Star[] = Array.from({ length: STAR_COUNT }, (_, i) => {
      const depth = (i % 3) + 1;
      const isWarm = i % 9 === 0;
      return {
        x: Math.random(),
        y: Math.random(),
        radius: 0.6 + Math.random() * 1.2,
        baseAlpha: 0.25 + (depth / 3) * 0.5,
        depth,
        twinkleSpeed: 0.4 + Math.random() * 0.9,
        twinklePhase: Math.random() * Math.PI * 2,
        tint: isWarm ? '253, 230, 138' : '228, 228, 231',
      };
    });

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const updateNebulaParallax = (reduced: boolean) => {
      if (reduced) {
        if (nebulaIndigoRef.current) nebulaIndigoRef.current.style.transform = 'translate3d(0, 0, 0)';
        if (nebulaAmberRef.current) nebulaAmberRef.current.style.transform = 'translate3d(0, 0, 0)';
        if (nebulaSlateRef.current) nebulaSlateRef.current.style.transform = 'translate3d(0, 0, 0)';
        return;
      }

      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

      if (nebulaIndigoRef.current) {
        nebulaIndigoRef.current.style.transform = `translate3d(${(progress * 24).toFixed(1)}px, ${(progress * 90).toFixed(1)}px, 0)`;
      }
      if (nebulaAmberRef.current) {
        nebulaAmberRef.current.style.transform = `translate3d(${(progress * -20).toFixed(1)}px, ${(progress * -70).toFixed(1)}px, 0)`;
      }
      if (nebulaSlateRef.current) {
        nebulaSlateRef.current.style.transform = `translate3d(0, ${(progress * 55).toFixed(1)}px, 0)`;
      }
    };

    const drawFrame = (timeMs: number, reduced: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const scrollOffset = reduced ? 0 : window.scrollY;
      const t = timeMs * 0.001;

      for (const star of stars) {
        const px = star.x * width;
        const parallaxShift = (scrollOffset * star.depth * 0.045) % height;
        let py = (star.y * height - parallaxShift) % height;
        if (py < 0) py += height;

        const twinkle = reduced
          ? 1
          : 0.72 + 0.28 * Math.sin(t * star.twinkleSpeed + star.twinklePhase);
        const alpha = Math.min(star.baseAlpha * twinkle, 0.9);

        ctx.beginPath();
        ctx.arc(px, py, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.tint}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const startLoop = () => {
      if (motionQuery.matches || document.hidden || rafId !== null) return;
      const tick = (now: number) => {
        if (motionQuery.matches || document.hidden) {
          stopLoop();
          return;
        }
        drawFrame(now, false);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      updateNebulaParallax(motionQuery.matches);
    };

    const handleResize = () => {
      resizeCanvas();
      updateNebulaParallax(motionQuery.matches);
      if (motionQuery.matches) {
        drawFrame(0, true);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (!motionQuery.matches) {
        startLoop();
      }
    };

    const handleMotionChange = () => {
      stopLoop();
      updateNebulaParallax(motionQuery.matches);
      if (motionQuery.matches) {
        drawFrame(0, true);
      } else {
        startLoop();
      }
    };

    resizeCanvas();
    updateNebulaParallax(motionQuery.matches);
    if (motionQuery.matches) {
      drawFrame(0, true);
    } else {
      startLoop();
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      stopLoop();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F8FAFC] dark:bg-[#0F172A] transition-colors duration-300"
    >
      {/* Daylight Mesh Light Gradients (Hidden in Dark) */}
      <div className="dark:hidden">
        <div
          ref={nebulaIndigoRef}
          className="absolute -top-40 -left-24 w-[780px] h-[560px] rounded-full blur-3xl will-change-transform"
          style={{
            background:
              'radial-gradient(circle at center, rgba(56, 189, 248, 0.22) 0%, rgba(99, 102, 241, 0.08) 48%, transparent 74%)',
          }}
        />
        <div
          ref={nebulaAmberRef}
          className="absolute top-[18%] -right-32 w-[720px] h-[560px] rounded-full blur-3xl will-change-transform"
          style={{
            background:
              'radial-gradient(circle at center, rgba(249, 115, 22, 0.18) 0%, rgba(251, 191, 36, 0.09) 48%, transparent 74%)',
          }}
        />
        <div
          ref={nebulaSlateRef}
          className="absolute -bottom-44 left-1/4 w-[800px] h-[520px] rounded-full blur-3xl will-change-transform"
          style={{
            background:
              'radial-gradient(circle at center, rgba(251, 146, 60, 0.12) 0%, rgba(14, 165, 233, 0.08) 50%, transparent 75%)',
          }}
        />
      </div>

      {/* Aurora Slate-Navy Dark Gradients (Visible in Dark) */}
      <div className="hidden dark:block">
        <div
          className="absolute -top-44 -left-32 w-[780px] h-[560px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle at center, rgba(56, 189, 248, 0.20) 0%, rgba(99, 102, 241, 0.10) 48%, transparent 74%)',
          }}
        />
        <div
          className="absolute top-[24%] -right-40 w-[720px] h-[540px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle at center, rgba(249, 115, 22, 0.16) 0%, rgba(245, 158, 11, 0.06) 50%, transparent 74%)',
          }}
        />
        <div
          className="absolute -bottom-48 left-1/3 w-[800px] h-[520px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle at center, rgba(99, 102, 241, 0.18) 0%, rgba(30, 41, 59, 0.08) 50%, transparent 74%)',
          }}
        />
      </div>

      {/* 2D Starfield Canvas (Dark Aurora Mode Only) */}
      <canvas ref={canvasRef} className="hidden dark:block absolute inset-0 w-full h-full opacity-80" />
    </div>
  );
}
