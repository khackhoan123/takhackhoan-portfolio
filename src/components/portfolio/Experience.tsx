'use client';

import React from 'react';
import { Languages, Medal } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { HonorItem } from '@/i18n/types';

const MEDAL_STYLES: Record<HonorItem['medal'], string> = {
  gold: 'text-amber-500 dark:text-amber-400',
  silver: 'text-slate-400 dark:text-slate-300',
  bronze: 'text-orange-700 dark:text-orange-400',
};

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" tabIndex={-1} className="space-y-6 scroll-mt-24 outline-none">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400 mb-1.5">
            {t.experience.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {t.experience.title}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
          {t.experience.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Timeline: Experience & Education */}
        <div className="lg:col-span-2 bg-white/85 dark:bg-slate-800/75 backdrop-blur-md border border-slate-200/90 dark:border-slate-700/80 shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] rounded-xl p-5 sm:p-7">
          <div className="relative border-l border-slate-200 dark:border-slate-700 pl-5 ml-1.5 space-y-7">
            {t.experience.milestones.map((item, idx) => (
              <div key={`${item.period}-${idx}`} className="relative">
                <div
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-white dark:ring-slate-800 ${
                    item.current
                      ? 'bg-emerald-500 dark:bg-emerald-400 shadow-[0_0_0_2px_rgba(16,185,129,0.25)]'
                      : 'bg-orange-500 dark:bg-orange-400'
                  }`}
                />
                <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                  {item.period}
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {item.title}
                </h3>
                <div className="text-xs font-medium text-orange-600 dark:text-orange-400 mb-2">
                  {item.organization}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
                {item.honors && item.honors.length > 0 && (
                  <ul className="mt-2.5 space-y-1.5 rounded-lg bg-orange-50/70 dark:bg-slate-900/70 border border-orange-200/80 dark:border-orange-400/25 px-3.5 py-2.5 text-xs text-slate-800 dark:text-slate-200">
                    {item.honors.map((honor) => (
                      <li key={honor.text} className="flex items-center gap-2 leading-relaxed">
                        <Medal
                          className={`w-3.5 h-3.5 shrink-0 ${MEDAL_STYLES[honor.medal]}`}
                          aria-hidden="true"
                        />
                        <span>{honor.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="bg-white/85 dark:bg-slate-800/75 backdrop-blur-md border border-slate-200/90 dark:border-slate-700/80 shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] rounded-xl p-5 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
              <Languages
                className="w-4 h-4 text-orange-600 dark:text-orange-400 shrink-0"
                aria-hidden="true"
              />
              <h3 className="text-base font-semibold">{t.experience.languages.title}</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.experience.languages.description}
            </p>

            <div className="space-y-3">
              {t.experience.languages.items.map((lang) => (
                <div
                  key={lang.name}
                  className="p-3.5 rounded-lg bg-slate-50/90 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-700/70 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {lang.name}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-orange-600 dark:text-orange-300">
                      {lang.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {lang.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-500/25 text-xs text-emerald-900 dark:text-emerald-200 flex items-center gap-2.5">
            <span
              className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0"
              aria-hidden="true"
            />
            <span>{t.experience.languages.readyBanner}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
