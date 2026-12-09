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
      <div className="bg-white/85 dark:bg-slate-800/75 backdrop-blur-md border border-slate-200/90 dark:border-slate-700/80 shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] rounded-xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-slate-200/80 dark:border-slate-700/80">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
              {t.footer.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
              {t.footer.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl">
              {t.footer.subtitle}
            </p>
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
              className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 min-h-[44px] bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-800 hover:border-orange-500/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <Mail className="w-4 h-4 text-orange-600 dark:text-orange-400 shrink-0" aria-hidden="true" />
              <span>{t.footer.sendEmailBtn}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => handleCopy('email', 'takhackhoan@gmail.com')}
            aria-label="Copy email address takhackhoan@gmail.com"
            className="text-left p-4 rounded-lg bg-slate-50/90 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-700/70 hover:border-orange-500/40 dark:hover:border-orange-400/50 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400 mb-1">
              <span>{t.footer.emailLabel}</span>
              {copiedField === 'email' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-600 dark:group-hover:text-orange-400" aria-hidden="true" />
              )}
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
              takhackhoan@gmail.com
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
              {copiedField === 'email' ? t.footer.emailCopiedHint : t.footer.emailHint}
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleCopy('phone', '0944183376')}
            aria-label="Copy phone number 0944 183 376"
            className="text-left p-4 rounded-lg bg-slate-50/90 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-700/70 hover:border-orange-500/40 dark:hover:border-orange-400/50 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400 mb-1">
              <span>{t.footer.phoneLabel}</span>
              {copiedField === 'phone' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <Phone className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-600 dark:group-hover:text-orange-400" aria-hidden="true" />
              )}
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              0944 183 376
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
              {copiedField === 'phone' ? t.footer.phoneCopiedHint : t.footer.phoneHint}
            </div>
          </button>

          <div className="p-4 rounded-lg bg-slate-50/90 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-700/70">
            <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mb-1">
              {t.footer.locationLabel}
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.footer.locationValue}
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
              {t.footer.locationSub}
            </div>
          </div>

          <a
            href="https://github.com/khackhoan123"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg bg-slate-50/90 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-700/70 hover:border-orange-500/40 dark:hover:border-orange-400/50 transition-colors group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400 mb-1">
              <span>{t.footer.githubLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-600 dark:group-hover:text-orange-400" aria-hidden="true" />
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
              @khackhoan123
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
              {t.footer.githubSub}
            </div>
          </a>
        </div>

        <span className="sr-only" role="status" aria-live="polite">
          {copiedField === 'email'
            ? t.footer.emailCopiedHint
            : copiedField === 'phone'
              ? t.footer.phoneCopiedHint
              : ''}
        </span>

        <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-700/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <div>{t.footer.copyright}</div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t.footer.backToTop}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <span>{t.footer.backToTop}</span>
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
