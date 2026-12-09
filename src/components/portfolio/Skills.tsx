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
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-1.5">
          {t.skills.eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50">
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
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/10 group-hover:border-amber-400/35 group-hover:text-amber-300 flex items-center justify-center text-zinc-300 shrink-0 transition-colors duration-200">
                  {SKILL_ICONS[cat.id]}
                </div>
                <h3 className="text-base font-semibold text-zinc-100">{cat.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{cat.description}</p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
              {cat.tags.map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-[11px] text-zinc-200 bg-zinc-900/90 border border-white/10 group-hover:border-white/15 rounded px-2 py-0.5 transition-colors"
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
