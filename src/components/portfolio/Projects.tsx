'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Archive,
  Lock,
  Layers,
  PlayCircle,
  Maximize2,
  Gamepad2,
  Play,
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { usePortfolioUI, type ProjectTab } from '@/components/portfolio/PortfolioUIContext';
import GithubIcon from '@/components/ui/GithubIcon';
import SpotlightCard from '@/components/ui/SpotlightCard';
import DiagramLightbox, { type ActiveDiagram } from '@/components/ui/DiagramLightbox';

export default function Projects() {
  const { t } = useLanguage();
  const { projectTab, setProjectTab } = usePortfolioUI();
  const [activeDiagram, setActiveDiagram] = useState<ActiveDiagram | null>(null);

  const tabs: Array<{ id: ProjectTab; label: string }> = [
    { id: 'all', label: t.projects.tabs.all },
    { id: 'game', label: t.projects.tabs.game },
    { id: 'public', label: t.projects.tabs.public },
    { id: 'enterprise', label: t.projects.tabs.enterprise },
  ];

  return (
    <section id="projects" tabIndex={-1} className="space-y-8 scroll-mt-24 outline-none">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400 mb-1.5">
            {t.projects.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {t.projects.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-lg mt-1.5">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/85 dark:bg-slate-800/85 border border-slate-200 dark:border-slate-700 shadow-xs max-w-full self-start md:self-auto"
        >
          {tabs.map((tab) => {
            const isSelected = projectTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setProjectTab(tab.id)}
                className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                  isSelected
                    ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-sm shadow-orange-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-700/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category 0: Game / Unity · Playable WebGL & Prototypes */}
      {(projectTab === 'all' || projectTab === 'game') && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-700/80">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-orange-600 dark:text-orange-400">
              <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.projects.gameHeader.badge}</span>
            </span>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {t.projects.gameHeader.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {t.projects.gameItems.map((game) => (
              <SpotlightCard as="article" key={game.id} className="p-5 sm:p-7">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-700/80">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="text-orange-600 dark:text-orange-400 font-bold">
                        {game.code}
                      </span>
                      <span className="text-slate-300 dark:text-slate-600">•</span>
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          game.isPrivate
                            ? 'text-amber-700 dark:text-amber-300'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {game.isPrivate && <Lock className="w-3 h-3" aria-hidden="true" />}
                        <span>{game.statusBadge}</span>
                      </span>
                      <span className="text-slate-300 dark:text-slate-600">•</span>
                      <span className="text-slate-600 dark:text-slate-400">{game.contextBadge}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                      {game.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5 lg:max-w-xs lg:justify-end">
                    {game.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200 bg-slate-100/90 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-700/80 rounded-md px-2 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 flex flex-col lg:flex-row items-stretch gap-6">
                  <div className="flex-1 space-y-4">
                    <div>
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                        {t.projects.solutionLabel}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {game.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {game.highlights.map((item) => (
                        <div
                          key={item.title}
                          className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-semibold text-slate-900 dark:text-slate-100">
                              {item.title}
                            </strong>{' '}
                            <span className="text-slate-600 dark:text-slate-300">
                              {item.detail}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      {game.playUrl && game.playLabel && (
                        <a
                          href={game.playUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg px-4 py-2 min-h-[40px] bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white text-xs font-semibold shadow-sm shadow-orange-500/25 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          <span>{game.playLabel}</span>
                          <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
                        </a>
                      )}

                      {game.repoUrl && game.repoLabel && (
                        <a
                          href={game.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 min-h-[40px] bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 hover:border-orange-500/45 hover:bg-white dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                        >
                          <GithubIcon className="w-3.5 h-3.5 text-slate-700 dark:text-slate-200" />
                          <span>{game.repoLabel}</span>
                          <ExternalLink
                            className="w-3 h-3 text-slate-500 dark:text-slate-400"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      {game.privateNote && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                          <Lock
                            className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400"
                            aria-hidden="true"
                          />
                          <span>{game.privateNote}</span>
                        </span>
                      )}
                    </div>

                    {game.diagram && (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveDiagram({
                              src: game.diagram!.imageSrc,
                              alt: game.diagram!.imageAlt,
                              title: game.diagram!.title,
                              subtitle: game.diagram!.subtitle,
                            })
                          }
                          aria-label={`${game.diagram.title} — Click to zoom`}
                          className="group w-full text-left rounded-xl border border-slate-200 dark:border-slate-700 hover:border-orange-500/60 dark:hover:border-orange-400/60 bg-slate-900 overflow-hidden shadow-xs transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                        >
                          <div className="bg-[#0f172a] p-2 sm:p-3 overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={game.diagram.imageSrc}
                              alt={game.diagram.imageAlt}
                              width={1280}
                              height={720}
                              loading="lazy"
                              className="w-full h-auto rounded-md border border-slate-700/70 transition-transform duration-300 group-hover:scale-[1.01]"
                            />
                          </div>
                          <div className="px-3.5 py-2.5 border-t border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-900 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-7 h-7 rounded-md bg-orange-50 dark:bg-slate-800 border border-orange-200 dark:border-slate-700 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0 transition-colors">
                                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors truncate">
                                  {game.diagram.title}
                                </div>
                                <div className="text-[11px] text-slate-600 dark:text-slate-400 truncate">
                                  {game.diagram.subtitle}
                                </div>
                              </div>
                            </div>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 dark:bg-slate-800 border border-orange-200/80 dark:border-slate-700 group-hover:border-orange-500/50 font-mono text-[11px] font-medium text-orange-700 dark:text-orange-300 shrink-0 transition-colors">
                              <Maximize2 className="w-3 h-3" aria-hidden="true" />
                              <span>Zoom</span>
                            </span>
                          </div>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Metrics Column */}
                  <div className="w-full lg:w-56 shrink-0 rounded-lg bg-slate-50/90 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-700/70 p-4 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {t.projects.keyMetricsLabel}
                      </span>
                      <div className="mt-3 grid grid-cols-3 lg:grid-cols-1 gap-3">
                        {game.metrics.map((metric) => (
                          <div key={metric.label}>
                            <div className="font-mono font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 tabular-nums">
                              {metric.value}
                            </div>
                            <div className="text-[11px] text-slate-600 dark:text-slate-400">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      )}

      {/* Category 1: Public · FPT Software Mentored & Evaluated */}
      {(projectTab === 'all' || projectTab === 'public') && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-700/80">
            <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              {t.projects.publicHeader.badge}
            </span>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {t.projects.publicHeader.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {t.projects.publicItems.map((project) => (
              <SpotlightCard as="article" key={project.id} className="p-5 sm:p-7">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-700/80">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="text-orange-600 dark:text-orange-400 font-bold">
                        {project.code}
                      </span>
                      <span className="text-slate-300 dark:text-slate-600">•</span>
                      <span className="font-medium text-emerald-700 dark:text-emerald-400">
                        {project.evaluationBadge}
                      </span>
                      <span className="text-slate-300 dark:text-slate-600">•</span>
                      <span className="text-slate-600 dark:text-slate-400">
                        {project.contextBadge}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5 lg:max-w-xs lg:justify-end">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200 bg-slate-100/90 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-700/80 rounded-md px-2 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 flex flex-col lg:flex-row items-stretch gap-6">
                  <div className="flex-1 space-y-4">
                    <div>
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                        {t.projects.solutionLabel}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {project.highlights.map((item) => (
                        <div
                          key={item.title}
                          className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-semibold text-slate-900 dark:text-slate-100">
                              {item.title}
                            </strong>{' '}
                            <span className="text-slate-600 dark:text-slate-300">
                              {item.detail}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 min-h-[40px] bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 hover:border-orange-500/45 hover:bg-white dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                      >
                        <GithubIcon className="w-3.5 h-3.5 text-slate-700 dark:text-slate-200" />
                        <span>{project.repoLabel}</span>
                        <ExternalLink
                          className="w-3 h-3 text-slate-500 dark:text-slate-400"
                          aria-hidden="true"
                        />
                      </a>
                      {project.archivedNote && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                          <Archive className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                          <span>{project.archivedNote}</span>
                        </span>
                      )}
                    </div>

                    {project.mediaSlots && project.mediaSlots.length > 0 && (
                      <div className="pt-2 space-y-3">
                        {project.mediaSlots.map((slot, idx) =>
                          slot.imageSrc ? (
                            <button
                              key={slot.title}
                              type="button"
                              onClick={() =>
                                setActiveDiagram({
                                  src: slot.imageSrc!,
                                  alt: slot.imageAlt ?? slot.title,
                                  title: slot.title,
                                  subtitle: slot.subtitle,
                                })
                              }
                              aria-label={`${slot.title} — Click to zoom`}
                              className="group w-full text-left rounded-xl border border-slate-200 dark:border-slate-700 hover:border-orange-500/60 dark:hover:border-orange-400/60 bg-slate-900 overflow-hidden shadow-xs transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                            >
                              <div className="bg-[#0f172a] p-2 sm:p-3 overflow-hidden">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={slot.imageSrc}
                                  alt={slot.imageAlt ?? slot.title}
                                  width={1280}
                                  height={752}
                                  loading="lazy"
                                  className="w-full h-auto rounded-md border border-slate-700/70 transition-transform duration-300 group-hover:scale-[1.01]"
                                />
                              </div>
                              <div className="px-3.5 py-2.5 border-t border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-900 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="w-7 h-7 rounded-md bg-orange-50 dark:bg-slate-800 border border-orange-200 dark:border-slate-700 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0 transition-colors">
                                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors truncate">
                                      {slot.title}
                                    </div>
                                    <div className="text-[11px] text-slate-600 dark:text-slate-400 truncate">
                                      {slot.subtitle}
                                    </div>
                                  </div>
                                </div>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 dark:bg-slate-800 border border-orange-200/80 dark:border-slate-700 group-hover:border-orange-500/50 font-mono text-[11px] font-medium text-orange-700 dark:text-orange-300 shrink-0 transition-colors">
                                  <Maximize2 className="w-3 h-3" aria-hidden="true" />
                                  <span>Zoom</span>
                                </span>
                              </div>
                            </button>
                          ) : (
                            <div
                              key={slot.title}
                              className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/55 p-3 flex items-center gap-3"
                            >
                              <div className="w-8 h-8 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0">
                                {idx === 0 ? (
                                  <Layers className="w-4 h-4" aria-hidden="true" />
                                ) : (
                                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                                  {slot.title}
                                </div>
                                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                                  {slot.subtitle}
                                </div>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>

                  {/* Metrics Column */}
                  <div className="w-full lg:w-56 shrink-0 rounded-lg bg-slate-50/90 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-700/70 p-4 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {t.projects.keyMetricsLabel}
                      </span>
                      <div className="mt-3 grid grid-cols-3 lg:grid-cols-1 gap-3">
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <div className="font-mono font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 tabular-nums">
                              {metric.value}
                            </div>
                            <div className="text-[11px] text-slate-600 dark:text-slate-400">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      )}

      {/* Category 2: Enterprise Case Studies (Private · NDA) */}
      {(projectTab === 'all' || projectTab === 'enterprise') && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-700/80">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-orange-600 dark:text-orange-400">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.projects.enterpriseHeader.badge}</span>
            </span>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {t.projects.enterpriseHeader.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {t.projects.enterpriseItems.map((study) => (
              <SpotlightCard
                as="article"
                key={study.id}
                className="p-5 sm:p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="pb-4 border-b border-slate-200/80 dark:border-slate-700/80 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="text-orange-600 dark:text-orange-400 font-bold">
                          {study.code}
                        </span>
                        <span className="text-slate-300 dark:text-slate-600">•</span>
                        <span className="inline-flex items-center gap-1 font-medium text-amber-700 dark:text-amber-300">
                          <Lock className="w-3 h-3" aria-hidden="true" />
                          <span>{study.ndaBadge}</span>
                        </span>
                      </div>
                      <span className="text-slate-600 dark:text-slate-400">
                        {study.domainBadge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                      {study.title}
                    </h3>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200 bg-slate-100/90 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-700/80 rounded-md px-2 py-0.5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="font-mono font-semibold uppercase tracking-wider text-[10px] text-slate-500 dark:text-slate-400 block mb-0.5">
                        {study.problemLabel}
                      </span>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {study.problem}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono font-semibold uppercase tracking-wider text-[10px] text-slate-500 dark:text-slate-400 block mb-0.5">
                        {study.roleLabel}
                      </span>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {study.role}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono font-semibold uppercase tracking-wider text-[10px] text-slate-500 dark:text-slate-400 block mb-0.5">
                        {study.solutionLabel}
                      </span>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-emerald-50/90 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-500/25">
                      <span className="font-mono font-semibold uppercase tracking-wider text-[10px] text-emerald-700 dark:text-emerald-400 block mb-0.5">
                        {study.impactLabel}
                      </span>
                      <p className="text-emerald-950 dark:text-emerald-100 leading-relaxed">
                        {study.impact}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-50/90 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-700/70 p-3">
                    {study.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-mono font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 tabular-nums">
                          {metric.value}
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-400">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {study.diagramSlot && (
                    <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/55 p-3 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0">
                        <Layers className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                          {study.diagramSlot.title}
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-400">
                          {study.diagramSlot.subtitle}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      )}

      <DiagramLightbox diagram={activeDiagram} onClose={() => setActiveDiagram(null)} />
    </section>
  );
}
