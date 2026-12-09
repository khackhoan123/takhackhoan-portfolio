'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import CopyEmailButton from '@/components/ui/CopyEmailButton';
import GithubIcon from '@/components/ui/GithubIcon';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="hero" tabIndex={-1} className="scroll-mt-24 pt-2 pb-4 outline-none">
      <div className="space-y-6">
        {/* Single Minimal Status & Location Line */}
        <div className="inline-flex items-start sm:items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/85 dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700/80 shadow-xs font-mono text-[11px] sm:text-xs text-slate-700 dark:text-slate-200">
          <span
            className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 ring-4 ring-emerald-500/15 shrink-0 mt-[4px] sm:mt-0"
            aria-hidden="true"
          />
          <span>{t.hero.statusBadge}</span>
        </div>

        {/* Compact Circular Avatar + Sans-Serif Name & Role */}
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden ring-2 ring-orange-500/35 dark:ring-orange-400/40 ring-offset-2 ring-offset-[#F8FAFC] dark:ring-offset-[#0F172A] bg-slate-200 dark:bg-slate-800 shrink-0 shadow-md">
            <Image
              src="/images/avatar.jpg"
              alt={t.hero.avatarAlt}
              fill
              priority
              sizes="(max-width: 640px) 64px, 80px"
              className="object-cover object-top"
            />
          </div>

          <div className="space-y-1 min-w-0">
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-slate-900 dark:text-slate-50 leading-tight">
              {t.hero.name}
            </h1>
            <h2 className="text-sm sm:text-lg font-semibold text-orange-600 dark:text-orange-400">
              {t.hero.role}
            </h2>
          </div>
        </div>

        {/* Summary (2 short sentences) */}
        <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
          {t.hero.summary}
        </p>

        {/* Actions */}
        <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
          <CopyEmailButton
            label={t.hero.copyEmailBtn}
            copiedLabel={t.hero.emailCopied}
            failedLabel={t.hero.copyFailed}
            variant="primary"
            className="w-full sm:w-auto"
          />

          <a
            href="https://github.com/khackhoan123"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile of Ta Khac Khoan"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 min-h-[44px] bg-white/90 dark:bg-slate-800/85 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-800 hover:border-orange-500/40 dark:hover:border-orange-400/50 shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-offset-[#0F172A]"
          >
            <GithubIcon className="w-4 h-4 text-slate-700 dark:text-slate-200 shrink-0" />
            <span>{t.hero.githubBtn}</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
