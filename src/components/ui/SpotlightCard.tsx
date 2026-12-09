'use client';

import React, { useRef } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'article';
}

export default function SpotlightCard({
  children,
  className = '',
  as: Component = 'div',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`spotlight-card bg-white/85 dark:bg-slate-800/75 backdrop-blur-md border border-slate-200/90 dark:border-slate-700/80 shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] rounded-xl hover:border-orange-500/35 dark:hover:border-orange-400/45 transition-colors duration-200 ${className}`}
    >
      {children}
    </Component>
  );
}
