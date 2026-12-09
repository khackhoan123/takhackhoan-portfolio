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
        <div className="inline-flex items-start sm:items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 font-mono text-[11px] sm:text-xs text-zinc-300">
          <span
            className="w-2 h-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/15 shrink-0 mt-[4px] sm:mt-0"
            aria-hidden="true"
          />
          <span>{t.hero.statusBadge}</span>
        </div>

        {/* Compact Circular Avatar + Sans-Serif Name & Muted Role */}
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden ring-1 ring-white/20 ring-offset-2 ring-offset-[#06060A] bg-zinc-900 shrink-0">
            <Image
              src="/images/avatar.jpg"
              alt={t.hero.avatarAlt}
              fill
              priority
              sizes="(max-width: 640px) 64px, 80px"
              className="object-cover object-top brightness-95"
            />
          </div>

          <div className="space-y-1 min-w-0">
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-zinc-50 leading-tight">
              {t.hero.name}
            </h1>
            <h2 className="text-sm sm:text-lg font-medium text-zinc-400">
              {t.hero.role}
            </h2>
          </div>
        </div>

        {/* Summary (2 short sentences) */}
        <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl">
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
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 min-h-[44px] bg-zinc-900/80 border border-white/10 text-sm font-medium text-zinc-100 hover:bg-zinc-900 hover:border-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06060A]"
          >
            <GithubIcon className="w-4 h-4 text-zinc-300 shrink-0" />
            <span>{t.hero.githubBtn}</span>
            <ExternalLink className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
