'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Mail, Phone, Copy, Check, ExternalLink, ChevronUp } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import CopyEmailButton from '@/components/ui/CopyEmailButton';

export default function Footer() {
  const { t } = useLanguage();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
    } catch {
      setCopiedField(null);
    }
    timerRef.current = setTimeout(() => {
      setCopiedField(null);
    }, 2200);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full">
      <div className="bg-[#0B0B10]/75 backdrop-blur-md border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] rounded-xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
              {t.footer.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-50">{t.footer.title}</h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">{t.footer.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <CopyEmailButton
              label={t.footer.copyEmailBtn}
              copiedLabel={t.hero.emailCopied}
              failedLabel={t.hero.copyFailed}
              variant="primary"
            />
            <a
              href="mailto:takhackhoan@gmail.com"
              className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 min-h-[44px] bg-zinc-900 border border-white/10 text-sm font-medium text-zinc-100 hover:bg-zinc-800 hover:border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Mail className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span>{t.footer.sendEmailBtn}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => handleCopy('email', 'takhackhoan@gmail.com')}
            aria-label="Copy email address takhackhoan@gmail.com"
            className="text-left p-4 rounded-lg bg-zinc-950/70 border border-white/10 hover:border-white/25 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400 mb-1">
              <span>{t.footer.emailLabel}</span>
              {copiedField === 'email' ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-300" aria-hidden="true" />
              )}
            </div>
            <div className="text-sm font-medium text-zinc-100 truncate">takhackhoan@gmail.com</div>
            <div className="text-[11px] text-zinc-400 mt-1">
              {copiedField === 'email' ? t.footer.emailCopiedHint : t.footer.emailHint}
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleCopy('phone', '0944183376')}
            aria-label="Copy phone number 0944 183 376"
            className="text-left p-4 rounded-lg bg-zinc-950/70 border border-white/10 hover:border-white/25 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400 mb-1">
              <span>{t.footer.phoneLabel}</span>
              {copiedField === 'phone' ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Phone className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-300" aria-hidden="true" />
              )}
            </div>
            <div className="text-sm font-medium text-zinc-100 tabular-nums">0944 183 376</div>
            <div className="text-[11px] text-zinc-400 mt-1">
              {copiedField === 'phone' ? t.footer.phoneCopiedHint : t.footer.phoneHint}
            </div>
          </button>

          <div className="p-4 rounded-lg bg-zinc-950/70 border border-white/10">
            <div className="font-mono text-[11px] text-zinc-400 mb-1">{t.footer.locationLabel}</div>
            <div className="text-sm font-medium text-zinc-100">{t.footer.locationValue}</div>
            <div className="text-[11px] text-zinc-400 mt-1">{t.footer.locationSub}</div>
          </div>

          <a
            href="https://github.com/khackhoan123"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg bg-zinc-950/70 border border-white/10 hover:border-white/25 transition-colors group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400 mb-1">
              <span>{t.footer.githubLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-300" aria-hidden="true" />
            </div>
            <div className="text-sm font-medium text-zinc-100 group-hover:text-amber-400 transition-colors">
              @khackhoan123
            </div>
            <div className="text-[11px] text-zinc-400 mt-1">{t.footer.githubSub}</div>
          </a>
        </div>

        <span className="sr-only" role="status" aria-live="polite">
          {copiedField === 'email'
            ? t.footer.emailCopiedHint
            : copiedField === 'phone'
              ? t.footer.phoneCopiedHint
              : ''}
        </span>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
          <div>{t.footer.copyright}</div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t.footer.backToTop}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-2 text-xs text-zinc-300 hover:text-amber-400 transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <span>{t.footer.backToTop}</span>
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
