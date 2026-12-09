'use client';

import React from 'react';
import { Layout, Server, Gamepad2, ShieldCheck, Cloud } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { SkillCategory } from '@/i18n/types';
import SpotlightCard from '@/components/ui/SpotlightCard';

const SKILL_ICONS: Record<SkillCategory['id'], React.ReactNode> = {
  frontend: <Layout className="w-4 h-4" aria-hidden="true" />,
  backend: <Server className="w-4 h-4" aria-hidden="true" />,
  game: <Gamepad2 className="w-4 h-4" aria-hidden="true" />,
  testing: <ShieldCheck className="w-4 h-4" aria-hidden="true" />,
  devops: <Cloud className="w-4 h-4" aria-hidden="true" />,
};

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" tabIndex={-1} className="space-y-6 scroll-mt-24 outline-none">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400 mb-1.5">
          {t.skills.eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {t.skills.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {t.skills.categories.map((cat, idx) => (
          <SpotlightCard
            key={cat.id}
            className={`group p-5 sm:p-6 flex flex-col justify-between gap-4 ${
              idx === t.skills.categories.length - 1 && t.skills.categories.length % 2 === 1
                ? 'md:col-span-2'
                : ''
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-orange-50 dark:bg-slate-900/80 border border-orange-200/80 dark:border-slate-700 group-hover:border-orange-400 dark:group-hover:border-orange-400/50 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0 transition-colors duration-200">
                  {SKILL_ICONS[cat.id]}
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {cat.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {cat.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/80 dark:border-slate-700/70">
              {cat.tags.map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200 bg-slate-100/90 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-700/80 rounded-md px-2 py-0.5 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
