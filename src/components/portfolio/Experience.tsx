'use client';

import React from 'react';
import { Languages, Award } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" tabIndex={-1} className="space-y-6 scroll-mt-24 outline-none">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-1.5">
            {t.experience.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50">
            {t.experience.title}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-md">{t.experience.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Timeline: Experience & Education */}
        <div className="lg:col-span-2 bg-[#0B0B10]/75 backdrop-blur-md border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] rounded-xl p-5 sm:p-7">
          <div className="relative border-l border-white/15 pl-5 ml-1.5 space-y-7">
            {t.experience.milestones.map((item, idx) => (
              <div key={`${item.period}-${idx}`} className="relative">
                <div
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-[#0B0B10] ${
                    item.current ? 'bg-emerald-400 shadow-[0_0_0_2px_rgba(52,211,153,0.25)]' : 'bg-zinc-400'
                  }`}
                />
                <span className="font-mono text-xs text-zinc-400 tabular-nums">{item.period}</span>
                <h3 className="text-base sm:text-lg font-semibold text-zinc-100 mt-0.5">
                  {item.title}
                </h3>
                <div className="text-xs font-medium text-zinc-400 mb-2">{item.organization}</div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {item.description}
                </p>
                {item.honors && (
                  <div className="mt-2.5 flex items-start gap-2 rounded-lg bg-zinc-950/70 border border-white/10 px-3 py-2 text-xs text-zinc-200">
                    <Award
                      className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item.honors}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="bg-[#0B0B10]/75 backdrop-blur-md border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] rounded-xl p-5 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-zinc-100">
              <Languages className="w-4 h-4 text-zinc-300 shrink-0" aria-hidden="true" />
              <h3 className="text-base font-semibold">{t.experience.languages.title}</h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              {t.experience.languages.description}
            </p>

            <div className="space-y-3">
              {t.experience.languages.items.map((lang) => (
                <div
                  key={lang.name}
                  className="p-3.5 rounded-lg bg-zinc-950/70 border border-white/10 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium text-zinc-100">{lang.name}</span>
                    <span className="font-mono text-[11px] text-zinc-300">{lang.badge}</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{lang.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-zinc-950 border border-white/10 text-xs text-zinc-300 flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
            <span>{t.experience.languages.readyBanner}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
