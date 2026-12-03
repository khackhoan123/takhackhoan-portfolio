'use client';

import React, { useEffect, useRef } from 'react';

export default function AmbientBackdrop() {
  const primaryOrbRef = useRef<HTMLDivElement | null>(null);
  const secondaryOrbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId: number | null = null;

    const resetOrbs = () => {
      if (primaryOrbRef.current) {
        primaryOrbRef.current.style.transform = 'translate3d(0, 0, 0)';
      }
      if (secondaryOrbRef.current) {
        secondaryOrbRef.current.style.transform = 'translate3d(0, 0, 0)';
      }
    };

    const updatePositions = () => {
      rafId = null;
      if (mediaQuery.matches) {
        resetOrbs();
        return;
      }

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

      if (primaryOrbRef.current) {
        const y = progress * 140;
        const x = Math.sin(progress * Math.PI) * 36;
        primaryOrbRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }

      if (secondaryOrbRef.current) {
        const y = progress * -110;
        const x = Math.cos(progress * Math.PI) * -28;
        secondaryOrbRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (mediaQuery.matches) return;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updatePositions);
      }
    };

    const onMotionChange = () => {
      if (mediaQuery.matches) {
        resetOrbs();
      } else {
        updatePositions();
      }
    };

    updatePositions();
    window.addEventListener('scroll', onScroll, { passive: true });
    mediaQuery.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('scroll', onScroll);
      mediaQuery.removeEventListener('change', onMotionChange);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      <div
        ref={primaryOrbRef}
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-radial from-amber-500/[0.045] via-amber-500/[0.015] to-transparent blur-3xl will-change-transform"
      />
      <div
        ref={secondaryOrbRef}
        className="absolute bottom-[-180px] right-[-120px] w-[560px] h-[420px] rounded-full bg-radial from-zinc-300/[0.035] via-zinc-400/[0.01] to-transparent blur-3xl will-change-transform"
      />
    </div>
  );
}
