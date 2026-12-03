'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Check, Copy, Mail } from 'lucide-react';

interface CopyEmailButtonProps {
  label: string;
  copiedLabel: string;
  failedLabel: string;
  variant?: 'primary' | 'secondary' | 'compact';
  className?: string;
}

const EMAIL_ADDRESS = 'takhackhoan@gmail.com';

const VARIANT_STYLES: Record<NonNullable<CopyEmailButtonProps['variant']>, string> = {
  primary:
    'rounded-lg px-4 py-2.5 min-h-[44px] bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-white active:scale-[0.99] transition-colors',
  secondary:
    'rounded-lg px-4 py-2.5 min-h-[44px] bg-zinc-900/80 border border-white/10 text-zinc-100 font-medium text-sm hover:bg-zinc-800 hover:border-white/25 transition-colors',
  compact:
    'rounded-lg px-3 py-1.5 min-h-[36px] bg-zinc-100 text-zinc-950 font-medium text-xs hover:bg-white active:scale-[0.99] transition-colors',
};

export default function CopyEmailButton({
  label,
  copiedLabel,
  failedLabel,
  variant = 'primary',
  className = '',
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    timerRef.current = setTimeout(() => {
      setStatus('idle');
    }, 2200);
  };

  const liveMessage =
    status === 'copied'
      ? `${copiedLabel} (${EMAIL_ADDRESS})`
      : status === 'failed'
        ? failedLabel
        : '';

  return (
    <span className="inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${EMAIL_ADDRESS}`}
        className={`inline-flex items-center justify-center gap-2 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] ${VARIANT_STYLES[variant]} ${className}`}
      >
        {status === 'copied' ? (
          <>
            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{copiedLabel}</span>
          </>
        ) : (
          <>
            {variant === 'compact' ? (
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{status === 'failed' ? failedLabel : label}</span>
          </>
        )}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {liveMessage}
      </span>
    </span>
  );
}
