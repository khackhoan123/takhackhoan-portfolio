'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import {
  Mail,
  Phone,
  MapPin,
  Download,
  Copy,
  Check,
  ShieldCheck,
  Cpu,
  Server,
  Layout,
  Cloud,
  GraduationCap,
  Briefcase,
  Languages,
  CheckCircle2,
  ExternalLink,
  ChevronUp,
  FileText,
  Printer,
  X,
  Lock,
  Archive,
  Layers,
  PlayCircle,
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { getCvDownloadInfo } from '@/config/cv';
import type { SkillCategory, ProjectMetric } from '@/i18n/types';

function GithubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

const SKILL_ICONS: Record<SkillCategory['id'], React.ReactNode> = {
  frontend: <Layout className="w-4 h-4" />,
  backend: <Server className="w-4 h-4" />,
  testing: <ShieldCheck className="w-4 h-4" />,
  devops: <Cloud className="w-4 h-4" />,
};

const NAV_SECTIONS = ['hero', 'skills', 'projects', 'experience'] as const;
type NavSectionId = (typeof NAV_SECTIONS)[number];

const METRIC_COLOR: Record<NonNullable<ProjectMetric['accent']>, string> = {
  amber: 'text-amber-300',
  light: 'text-[#FFF6ED]',
  emerald: 'text-emerald-400',
};

// Dynamically import 3D ambient background & glow cursor without SSR
const AmbientScene = dynamic(() => import('@/components/3d/AmbientScene'), {
  ssr: false,
  loading: () => null,
});

const GlowCursor = dynamic(() => import('@/components/ui/GlowCursor'), {
  ssr: false,
  loading: () => null,
});

export default function PortfolioPage() {
  const { locale, t, setLocale } = useLanguage();
  const cvInfo = getCvDownloadInfo(locale);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);
  const [isCvModalOpen, setIsCvModalOpen] = useState<boolean>(false);
  const [projectTab, setProjectTab] = useState<'all' | 'public' | 'enterprise'>('all');
  const [activeSection, setActiveSection] = useState<NavSectionId>('hero');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  // Respect prefers-reduced-motion media query
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  // Close CV modal on Escape key
  useEffect(() => {
    if (!isCvModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCvModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCvModalOpen]);

  // Track scroll progress for background wave dynamics & edge-case ScrollSpy bounds
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
        setScrollProgress(progress);
      }

      if (scrollY < 80) {
        setActiveSection('hero');
      } else if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('experience');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver ScrollSpy for active navbar indicator
  useEffect(() => {
    const elements = NAV_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const scrollY = window.scrollY || window.pageYOffset;
        if (scrollY < 80) {
          setActiveSection('hero');
          return;
        }
        if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
          setActiveSection('experience');
          return;
        }

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          if (NAV_SECTIONS.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0, 0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    navigator.clipboard.writeText('takhackhoan@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCopyPhone = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    navigator.clipboard.writeText('0944183376');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2200);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const el = document.getElementById(sectionId);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div
      id="portfolio-page"
      className="relative min-h-screen w-full max-w-full overflow-x-hidden bg-black text-[#FFF6ED] font-sans selection:bg-[#C88A35]/30 selection:text-[#FFF6ED] tabular-nums lining-nums"
    >
      {/* 1. Ambient Liquid Bronze Background & Forge Sparks (disabled when reduced motion is preferred) */}
      {!prefersReducedMotion && <AmbientScene scrollProgress={scrollProgress} />}

      {/* 2. Luminous Glow Cursor (disabled when reduced motion is preferred) */}
      {!prefersReducedMotion && (
        <GlowCursor
          color="#C88A35"
          secondaryColor="#FFF6ED"
          trailWidth={6}
          trailLength={36}
          glowIntensity={1.8}
          blendMode="screen"
          idleFade={true}
        />
      )}

      {/* Subtle Ambient Vignette Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[2] bg-radial-[circle_at_center,transparent_40%,rgba(0,0,0,0.85)_100%]" />

      {/* ========================================================
          NAVBAR WITH SMOOTH ANCHOR MENU, EN|VI TOGGLE & CV ACTION
      ======================================================== */}
      <header className="fixed top-0 left-0 right-0 z-40 px-4 py-3 sm:px-8 backdrop-blur-md bg-black/45 border-b border-white/10 transition-all print:hidden">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 sm:gap-4">
          {/* Left Action: Personal Monogram & Brand */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, 'hero')}
            className="group flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#FFF6ED]/90 hover:text-amber-200 transition-colors shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <div className="w-8 h-8 rounded-full bg-white/5 border border-amber-500/30 flex items-center justify-center group-hover:border-amber-400 group-hover:scale-105 transition-all">
              <span className="font-heading font-bold text-xs tracking-wider text-amber-300">TK</span>
            </div>
            <span className="hidden sm:inline font-light tracking-widest font-sans">{t.nav.brandName}</span>
          </a>

          {/* Center: In-page Anchor Links Menu with ScrollSpy */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]"
          >
            {(
              [
                { id: 'hero', label: t.nav.intro },
                { id: 'skills', label: t.nav.skills },
                { id: 'projects', label: t.nav.projects },
                { id: 'experience', label: t.nav.experience },
              ] as const
            ).map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs uppercase tracking-widest transition-all cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    isActive
                      ? 'text-amber-300 bg-amber-400/10 border border-amber-400/30 shadow-[0_0_12px_rgba(200,138,53,0.18)]'
                      : 'text-neutral-400 hover:text-amber-200 border border-transparent'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-amber-400"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: EN | VI Toggle + Download Official PDF CV */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label={t.nav.toggleLanguageAria}
              className="inline-flex items-center rounded-full p-0.5 bg-white/[0.06] border border-white/15 backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                aria-label="Switch to English"
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wider transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  locale === 'en'
                    ? 'bg-amber-400/20 text-amber-200 border border-amber-400/40 shadow-sm'
                    : 'text-neutral-400 hover:text-white border border-transparent'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale('vi')}
                aria-pressed={locale === 'vi'}
                aria-label="Chuyển sang Tiếng Việt"
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wider transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  locale === 'vi'
                    ? 'bg-amber-400/20 text-amber-200 border border-amber-400/40 shadow-sm'
                    : 'text-neutral-400 hover:text-white border border-transparent'
                }`}
              >
                VI
              </button>
            </div>

            <a
              href={cvInfo.href}
              download={cvInfo.filename}
              title={cvInfo.isFallbackToEn ? t.nav.cvPdfFallbackTooltip : t.nav.cvPdf}
              aria-label={cvInfo.isFallbackToEn ? t.nav.cvPdfFallbackTooltip : t.nav.cvPdf}
              className="text-xs font-semibold px-3 py-1.5 sm:px-4 sm:py-1.5 rounded-full bg-gradient-to-b from-[#FFF6ED] to-[#E2D5C5] text-black shadow-[0_2px_8px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,1)] hover:brightness-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-1.5 font-sans shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.nav.cvPdf}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-16 sm:pb-20 flex flex-col gap-14 sm:gap-20 print:hidden w-full overflow-x-hidden">
        {/* ========================================================
            SECTION 1: HERO & PROFILE SHOWCASE (#hero)
        ======================================================== */}
        <section id="hero" className="relative w-full pt-2 sm:pt-4 pb-2 scroll-mt-24 sm:scroll-mt-28">
          <div className="bg-[#161412]/85 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_12px_32px_rgba(0,0,0,0.85)] p-5 sm:p-8 lg:p-12 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br from-amber-500/15 to-transparent blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-gradient-to-tr from-amber-600/10 to-transparent blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-8 sm:gap-10">
              <div className="flex-1 space-y-5 sm:space-y-6 w-full text-center lg:text-left">
                <div className="flex justify-center lg:justify-start">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] sm:text-[11px] font-medium tracking-wider text-emerald-400 uppercase max-w-full leading-snug">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <span>{t.hero.statusBadge}</span>
                  </span>
                </div>

                <div>
                  <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#FFF6ED] leading-tight mb-2 sm:mb-3">
                    {t.hero.name}
                  </h1>
                  <h2 className="text-sm sm:text-lg lg:text-xl font-medium font-sans tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-[#FFF6ED] to-amber-400 tabular-nums lining-nums">
                    {t.hero.role}
                  </h2>
                </div>

                <p className="text-neutral-200 text-xs sm:text-base lg:text-lg leading-relaxed max-w-2xl font-light font-sans tabular-nums lining-nums mx-auto lg:mx-0">
                  {t.hero.summary}
                </p>

                <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5">
                  <button
                    type="button"
                    onClick={() => setIsCvModalOpen(true)}
                    aria-label={t.hero.downloadCvBtn}
                    className="col-span-2 sm:col-auto rounded-full px-5 py-2.5 min-h-[44px] bg-gradient-to-b from-[#FFF6ED] to-[#E2D5C5] text-black font-semibold text-xs sm:text-sm shadow-[0_3px_10px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,1)] hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <Download className="w-4 h-4 text-black shrink-0" />
                    <span>{t.hero.downloadCvBtn}</span>
                  </button>

                  <a
                    href="https://github.com/khackhoan123"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile of Ta Khac Khoan"
                    className="rounded-full px-3.5 py-2.5 min-h-[44px] bg-white/5 border border-white/10 text-xs sm:text-sm text-neutral-200 hover:text-white hover:bg-white/10 hover:border-amber-400/40 backdrop-blur-sm transition-all flex items-center justify-center gap-2 group font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <GithubIcon className="w-4 h-4 text-amber-300 group-hover:scale-110 transition-transform shrink-0" />
                    <span>{t.hero.githubBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address takhackhoan@gmail.com"
                    className="rounded-full px-3.5 py-2.5 min-h-[44px] bg-white/5 border border-white/10 text-xs sm:text-sm text-neutral-200 hover:text-white hover:bg-white/10 hover:border-amber-400/40 backdrop-blur-sm transition-all flex items-center justify-center gap-2 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="text-emerald-300 text-[11px] sm:text-xs">{t.hero.emailCopied}</span>
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                        <span>{t.hero.emailBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Profile Card with Real Avatar */}
              <div className="flex flex-col items-center p-3.5 sm:p-5 rounded-2xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.15)] mx-auto lg:mx-0 self-center shrink-0 group">
                <div className="relative w-36 h-44 sm:w-48 sm:h-60 rounded-2xl overflow-hidden border border-white/15 shadow-[0_8px_30px_rgba(0,0,0,0.6)] group-hover:border-amber-400/50 transition-all duration-500">
                  <Image
                    src="/images/avatar.jpg"
                    alt={t.hero.avatarAlt}
                    fill
                    priority
                    sizes="(max-width: 640px) 144px, 192px"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                </div>

                <div className="text-center mt-3 sm:mt-4 space-y-1 w-full">
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-[#FFF6ED] tracking-wide tabular-nums lining-nums">
                    {t.hero.profileName}
                  </h3>
                  <p className="text-[11px] sm:text-xs font-mono text-amber-300 tracking-wider font-medium">
                    {t.hero.profileRole}
                  </p>
                  <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] text-neutral-300 pt-0.5 sm:pt-1 font-sans">
                    <MapPin className="w-3 h-3 text-amber-400/80" />
                    <span>{t.hero.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 2: TECHNICAL ARSENAL (#skills)
        ======================================================== */}
        <section id="skills" className="space-y-6 scroll-mt-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-amber-400 mb-2">
                <Cpu className="w-4 h-4" />
                <span>{t.skills.eyebrow}</span>
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#FFF6ED] tabular-nums lining-nums">
                {t.skills.title}
              </h2>
            </div>
            <p className="text-xs text-neutral-300 max-w-sm font-sans">{t.skills.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.skills.categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-[#161412]/85 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_12px_32px_rgba(0,0,0,0.85)] p-5 sm:p-6 hover:border-amber-400/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3.5">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform shrink-0">
                      {SKILL_ICONS[cat.id]}
                    </div>
                    <div>
                      <h3 className="font-sans text-lg font-bold text-[#FFF6ED] tabular-nums lining-nums">
                        {cat.title}
                      </h3>
                      <span className="text-[10px] text-amber-400/80 uppercase tracking-widest font-mono">
                        {cat.subtitle}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-200 leading-relaxed mb-4 font-light font-sans tabular-nums lining-nums">
                    {cat.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cat.tags.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full px-2.5 py-0.5 bg-white/[0.07] border border-white/15 text-[10px] sm:text-[11px] text-[#FFF6ED] font-medium backdrop-blur-sm group-hover:border-amber-400/40 transition-colors font-sans tabular-nums lining-nums"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================
            SECTION 3: FEATURED PROJECTS (#projects)
        ======================================================== */}
        <section id="projects" className="space-y-8 scroll-mt-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-amber-400 mb-2">
                <Briefcase className="w-4 h-4" />
                <span>{t.projects.eyebrow}</span>
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#FFF6ED] tabular-nums lining-nums">
                {t.projects.title}
              </h2>
              <p className="text-xs text-neutral-300 max-w-lg font-sans mt-2">{t.projects.subtitle}</p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Project categories"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white/[0.05] border border-white/15 backdrop-blur-md self-start md:self-auto"
            >
              {(
                [
                  { id: 'all', label: t.projects.tabs.all },
                  { id: 'public', label: t.projects.tabs.public },
                  { id: 'enterprise', label: t.projects.tabs.enterprise },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={projectTab === tab.id}
                  onClick={() => setProjectTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    projectTab === tab.id
                      ? 'bg-amber-400/20 text-amber-200 border border-amber-400/40 shadow-sm'
                      : 'text-neutral-400 hover:text-white border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* CATEGORY 1: PUBLIC · FPT SOFTWARE MENTORED & EVALUATED */}
          {(projectTab === 'all' || projectTab === 'public') && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono font-semibold text-emerald-300">
                    {t.projects.publicHeader.badge}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 font-sans">{t.projects.publicHeader.subtitle}</p>
              </div>

              <div className="flex flex-col gap-6 sm:gap-8">
                {t.projects.publicItems.map((project) => (
                  <div
                    key={project.id}
                    className="bg-[#161412]/85 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_12px_32px_rgba(0,0,0,0.85)] p-5 sm:p-8 lg:p-10 hover:border-amber-400/40 hover:shadow-[0_0_35px_rgba(200,138,53,0.15)] transition-all duration-300 relative overflow-hidden group"
                  >
                    <div className="flex flex-col lg:flex-row items-start justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 border-b border-white/10">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-mono font-bold text-amber-400 tracking-wider">
                            {project.code}
                          </span>
                          <span className="text-white/30">•</span>
                          <span className="rounded-full px-2.5 py-0.5 bg-emerald-500/15 border border-emerald-500/30 text-[10px] sm:text-[11px] text-emerald-300 font-medium font-sans">
                            {project.evaluationBadge}
                          </span>
                          <span className="rounded-full px-2.5 py-0.5 bg-white/5 border border-white/10 text-[10px] sm:text-[11px] text-neutral-300 font-sans">
                            {project.contextBadge}
                          </span>
                        </div>
                        <h3 className="font-sans text-xl sm:text-2xl lg:text-3xl font-bold text-[#FFF6ED] group-hover:text-amber-200 transition-colors tabular-nums lining-nums">
                          {project.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1 lg:pt-0">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full px-2.5 py-0.5 sm:px-3 sm:py-1 bg-white/[0.07] border border-white/15 text-[10px] sm:text-[11px] text-[#FFF6ED] backdrop-blur-sm font-sans tabular-nums lining-nums"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 sm:pt-6 flex flex-col lg:flex-row items-stretch gap-6 lg:gap-8">
                      <div className="flex-1 space-y-4">
                        <h4 className="text-xs uppercase font-mono tracking-widest text-amber-300">
                          {t.projects.solutionLabel}
                        </h4>
                        <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-light font-sans tabular-nums lining-nums">
                          {project.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-2">
                          {project.highlights.map((item) => (
                            <div
                              key={item.title}
                              className="flex items-start gap-2.5 text-xs text-neutral-100 font-sans tabular-nums lining-nums"
                            >
                              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                              <span>
                                <strong>{item.title}</strong> {item.detail}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Repo Link + Archived VPS Note */}
                        <div className="pt-3 flex flex-wrap items-center gap-3">
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 bg-white/5 border border-white/15 hover:border-amber-400/50 hover:bg-white/10 text-xs font-medium text-[#FFF6ED] transition-all font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                          >
                            <GithubIcon className="w-3.5 h-3.5 text-amber-300" />
                            <span>{project.repoLabel}</span>
                            <ExternalLink className="w-3 h-3 text-neutral-400" />
                          </a>
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-400 italic font-sans">
                            <Archive className="w-3.5 h-3.5 text-amber-400/70" />
                            <span>{project.archivedNote}</span>
                          </span>
                        </div>

                        {/* Media / Architecture Diagram & GIF Demo Slots (CosMate) */}
                        {project.mediaSlots && project.mediaSlots.length > 0 && (
                          <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {project.mediaSlots.map((slot, sIdx) => (
                              <div
                                key={slot.title}
                                className="rounded-xl border border-dashed border-amber-500/30 bg-black/40 p-3.5 flex items-center gap-3"
                              >
                                <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-300 shrink-0">
                                  {sIdx === 0 ? (
                                    <Layers className="w-4 h-4" />
                                  ) : (
                                    <PlayCircle className="w-4 h-4" />
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-semibold text-amber-200 truncate font-sans">
                                    {slot.title}
                                  </div>
                                  <div className="text-[11px] text-neutral-400 font-sans">
                                    {slot.subtitle}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="w-full lg:w-72 shrink-0 rounded-xl bg-black/50 border border-white/10 p-4 sm:p-5 flex flex-col justify-between space-y-4">
                        <div>
                          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400/80">
                            {t.projects.keyMetricsLabel}
                          </span>
                          <div className="mt-3 grid grid-cols-3 lg:grid-cols-1 gap-3">
                            {project.metrics.map((metric) => (
                              <div key={metric.label}>
                                <div
                                  className={`font-sans font-bold text-xl sm:text-2xl tracking-tight lining-nums tabular-nums ${
                                    METRIC_COLOR[metric.accent ?? 'light']
                                  }`}
                                >
                                  {metric.value}
                                </div>
                                <div className="text-[11px] sm:text-xs text-neutral-400 font-sans">
                                  {metric.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CATEGORY 2: ENTERPRISE CASE STUDIES (PRIVATE · NDA) */}
          {(projectTab === 'all' || projectTab === 'enterprise') && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 bg-amber-500/15 border border-amber-500/35 text-[11px] font-mono font-semibold text-amber-300">
                    <Lock className="w-3 h-3" />
                    <span>{t.projects.enterpriseHeader.badge}</span>
                  </span>
                </div>
                <p className="text-xs text-neutral-400 font-sans">
                  {t.projects.enterpriseHeader.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {t.projects.enterpriseItems.map((study) => (
                  <div
                    key={study.id}
                    className="bg-[#161412]/85 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_12px_32px_rgba(0,0,0,0.85)] p-5 sm:p-7 hover:border-amber-400/40 hover:shadow-[0_0_35px_rgba(200,138,53,0.15)] transition-all duration-300 flex flex-col justify-between gap-5 group"
                  >
                    <div className="space-y-4">
                      <div className="pb-4 border-b border-white/10 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-mono font-bold text-amber-400 tracking-wider">
                              {study.code}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 bg-amber-500/15 border border-amber-500/35 text-[10px] sm:text-[11px] text-amber-200 font-mono font-semibold">
                              <Lock className="w-2.5 h-2.5" />
                              <span>{study.ndaBadge}</span>
                            </span>
                          </div>
                          <span className="rounded-full px-2.5 py-0.5 bg-white/5 border border-white/10 text-[10px] sm:text-[11px] text-neutral-300 font-sans">
                            {study.domainBadge}
                          </span>
                        </div>
                        <h3 className="font-sans text-lg sm:text-xl font-bold text-[#FFF6ED] group-hover:text-amber-200 transition-colors tabular-nums lining-nums">
                          {study.title}
                        </h3>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {study.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full px-2.5 py-0.5 bg-white/[0.07] border border-white/15 text-[10px] text-[#FFF6ED] font-sans"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Structured Case Study: Business Problem -> My Role -> Technical Solution -> Measurable Impact */}
                      <div className="space-y-3 text-xs font-sans">
                        <div>
                          <span className="font-mono uppercase tracking-wider text-[10px] text-amber-400 block mb-0.5">
                            {study.problemLabel}
                          </span>
                          <p className="text-neutral-200 leading-relaxed font-light">{study.problem}</p>
                        </div>
                        <div>
                          <span className="font-mono uppercase tracking-wider text-[10px] text-amber-400 block mb-0.5">
                            {study.roleLabel}
                          </span>
                          <p className="text-neutral-200 leading-relaxed font-light">{study.role}</p>
                        </div>
                        <div>
                          <span className="font-mono uppercase tracking-wider text-[10px] text-amber-400 block mb-0.5">
                            {study.solutionLabel}
                          </span>
                          <p className="text-neutral-200 leading-relaxed font-light">{study.solution}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                          <span className="font-mono uppercase tracking-wider text-[10px] text-emerald-300 block mb-0.5">
                            {study.impactLabel}
                          </span>
                          <p className="text-emerald-100/90 leading-relaxed font-normal">{study.impact}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Metrics Row */}
                      <div className="grid grid-cols-3 gap-2 rounded-xl bg-black/50 border border-white/10 p-3.5">
                        {study.metrics.map((metric) => (
                          <div key={metric.label}>
                            <div
                              className={`font-sans font-bold text-base sm:text-lg tracking-tight lining-nums tabular-nums ${
                                METRIC_COLOR[metric.accent ?? 'light']
                              }`}
                            >
                              {metric.value}
                            </div>
                            <div className="text-[10px] sm:text-[11px] text-neutral-400 font-sans">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Sanitized Draw.io Diagram Placeholder */}
                      <div className="rounded-xl border border-dashed border-amber-500/30 bg-black/40 p-3.5 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-300 shrink-0">
                          <Layers className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-amber-200 truncate font-sans">
                            {study.diagramSlot.title}
                          </div>
                          <div className="text-[11px] text-neutral-400 font-sans">
                            {study.diagramSlot.subtitle}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ========================================================
            SECTION 4: EXPERIENCE, EDUCATION & LANGUAGES (#experience)
        ======================================================== */}
        <section id="experience" className="space-y-6 scroll-mt-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-amber-400 mb-2">
                <GraduationCap className="w-4 h-4" />
                <span>{t.experience.eyebrow}</span>
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#FFF6ED] tabular-nums lining-nums">
                {t.experience.title}
              </h2>
            </div>
            <p className="text-xs text-neutral-300 max-w-sm font-sans">{t.experience.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Timeline: Experience & Education (2 Columns) */}
            <div className="lg:col-span-2 bg-[#161412]/85 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_12px_32px_rgba(0,0,0,0.85)] p-5 sm:p-8">
              <div className="relative border-l border-amber-500/30 pl-4 sm:pl-6 ml-2 sm:ml-3 space-y-6 sm:space-y-8">
                {t.experience.milestones.map((item, idx) => (
                  <div key={`${item.period}-${idx}`} className="relative group">
                    <div
                      className={`absolute -left-[23px] sm:-left-[31px] top-1.5 w-3 h-3 rounded-full ring-4 ring-[#161412] group-hover:scale-125 transition-transform ${
                        item.highlight
                          ? 'bg-amber-400 shadow-[0_0_10px_rgba(200,138,53,0.8)]'
                          : idx === 1
                            ? 'bg-amber-300 shadow-[0_0_10px_rgba(200,138,53,0.6)]'
                            : 'bg-[#FFF6ED] shadow-[0_0_10px_rgba(255,246,237,0.5)]'
                      }`}
                    />
                    <span
                      className={`text-xs font-mono font-bold tracking-wider lining-nums tabular-nums ${
                        item.highlight || idx === 1 ? 'text-amber-300' : 'text-neutral-400'
                      }`}
                    >
                      {item.period}
                    </span>
                    <h3 className="font-sans text-lg sm:text-xl lg:text-2xl font-bold text-[#FFF6ED] mt-1 tabular-nums lining-nums">
                      {item.title}
                    </h3>
                    <div
                      className={`text-xs mb-2 font-sans ${
                        idx === t.experience.milestones.length - 1
                          ? 'text-amber-300 font-medium'
                          : 'text-neutral-400'
                      }`}
                    >
                      {item.organization}
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-light font-sans tabular-nums lining-nums">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages & Bridge Capability (1 Column) */}
            <div className="bg-[#161412]/85 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_12px_32px_rgba(0,0,0,0.85)] p-5 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2.5 text-amber-400 mb-4">
                  <Languages className="w-5 h-5" />
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-[#FFF6ED] tabular-nums lining-nums">
                    {t.experience.languages.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed mb-6 font-light font-sans tabular-nums lining-nums">
                  {t.experience.languages.description}
                </p>

                <div className="space-y-4 sm:space-y-5">
                  {t.experience.languages.items.map((lang) => (
                    <div
                      key={lang.name}
                      className="p-3.5 sm:p-4 rounded-xl bg-white/5 border border-white/10 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#FFF6ED] font-sans">
                          {lang.name}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold border lining-nums tabular-nums ${
                            lang.badgeVariant === 'gold'
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                              : 'bg-white/10 text-white border-white/15'
                          }`}
                        >
                          {lang.badge}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-200 leading-relaxed font-light font-sans tabular-nums lining-nums">
                        {lang.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-amber-500/15 to-transparent border border-amber-500/20 text-xs text-amber-200 flex items-center gap-3 font-sans">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0" />
                <span>{t.experience.languages.readyBanner}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 5: CONNECT FOOTER
        ======================================================== */}
        <footer className="w-full">
          <div className="bg-[#161412]/85 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_12px_32px_rgba(0,0,0,0.85)] p-5 sm:p-8 lg:p-12 relative overflow-hidden">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8 pb-6 sm:pb-8 border-b border-white/10">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-amber-400">
                  <Mail className="w-4 h-4" />
                  <span>{t.footer.eyebrow}</span>
                </div>
                <h3 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FFF6ED] tabular-nums lining-nums">
                  {t.footer.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-200 max-w-xl font-light font-sans">
                  {t.footer.subtitle}
                </p>
              </div>

              <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setIsCvModalOpen(true)}
                  className="rounded-full px-5 py-2.5 min-h-[44px] bg-gradient-to-b from-[#FFF6ED] to-[#E2D5C5] text-black font-semibold text-xs sm:text-sm shadow-[0_3px_8px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,1)] hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <Download className="w-4 h-4 text-black shrink-0" />
                  <span>{t.footer.downloadCvBtn}</span>
                </button>

                <a
                  href="mailto:takhackhoan@gmail.com"
                  className="rounded-full px-5 py-2.5 min-h-[44px] bg-white/5 border border-white/10 text-xs sm:text-sm text-neutral-100 hover:bg-white/10 hover:border-amber-400/40 backdrop-blur-sm transition-all flex items-center justify-center gap-2 font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>{t.footer.sendEmailBtn}</span>
                </a>
              </div>
            </div>

            <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-sans">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="text-left p-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 transition-all cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <div className="flex items-center justify-between text-xs text-neutral-400 mb-1">
                  <span>{t.footer.emailLabel}</span>
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-neutral-400 group-hover:text-amber-300" />
                  )}
                </div>
                <div className="text-sm font-medium text-[#FFF6ED] truncate">takhackhoan@gmail.com</div>
                <div className="text-[10px] text-amber-400/90 mt-1">
                  {copiedEmail ? t.footer.emailCopiedHint : t.footer.emailHint}
                </div>
              </button>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="text-left p-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 transition-all cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <div className="flex items-center justify-between text-xs text-neutral-400 mb-1">
                  <span>{t.footer.phoneLabel}</span>
                  {copiedPhone ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Phone className="w-3.5 h-3.5 text-neutral-400 group-hover:text-amber-300" />
                  )}
                </div>
                <div className="text-sm font-medium text-[#FFF6ED] tabular-nums lining-nums">
                  0944 183 376
                </div>
                <div className="text-[10px] text-amber-400/90 mt-1">
                  {copiedPhone ? t.footer.phoneCopiedHint : t.footer.phoneHint}
                </div>
              </button>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xs text-neutral-400 mb-1">{t.footer.locationLabel}</div>
                <div className="text-sm font-medium text-[#FFF6ED]">{t.footer.locationValue}</div>
                <div className="text-[10px] text-neutral-400 mt-1">{t.footer.locationSub}</div>
              </div>

              <a
                href="https://github.com/khackhoan123"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 transition-all group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <div className="flex items-center justify-between text-xs text-neutral-400 mb-1">
                  <span>{t.footer.githubLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-amber-300" />
                </div>
                <div className="text-sm font-medium text-[#FFF6ED] group-hover:text-amber-300 transition-colors">
                  @khackhoan123
                </div>
                <div className="text-[10px] text-neutral-400 mt-1">{t.footer.githubSub}</div>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400 font-sans">
              <div>{t.footer.copyright}</div>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label={t.footer.backToTop}
                className="flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <span>{t.footer.backToTop}</span>
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </footer>
      </main>

      {/* ========================================================
          CV PREVIEW & DOWNLOAD MODAL (SKEUOMORPHIC + 1-PAGE A4 RESUME)
      ======================================================== */}
      {isCvModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.cvModal.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in cv-modal-overlay"
        >
          <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#191613] border border-amber-500/30 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.95)] p-4 sm:p-6 lg:p-8 text-[#FFF6ED] cv-modal-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-white/10 gap-4 no-print">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-amber-400" />
                <h3 className="font-sans text-xl font-bold text-[#FFF6ED] tabular-nums lining-nums">
                  {t.cvModal.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={cvInfo.href}
                  download={cvInfo.filename}
                  title={cvInfo.isFallbackToEn ? t.nav.cvPdfFallbackTooltip : t.cvModal.downloadPdfBtn}
                  className="rounded-full px-4 py-2 bg-gradient-to-b from-[#FFF6ED] to-[#E2D5C5] text-black text-xs font-semibold shadow-[0_2px_8px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,1)] hover:brightness-105 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>
                    {cvInfo.isFallbackToEn ? t.cvModal.downloadPdfFallbackBtn : t.cvModal.downloadPdfBtn}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  aria-label={t.cvModal.printBtn}
                  className="rounded-full px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium text-white transition-all flex items-center gap-1.5 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <Printer className="w-3.5 h-3.5 text-amber-300" />
                  <span>{t.cvModal.printBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsCvModalOpen(false)}
                  aria-label={t.cvModal.closeBtn}
                  className="rounded-full px-3.5 py-2 bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium text-neutral-300 hover:text-white transition-all flex items-center gap-1 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>{t.cvModal.closeBtn}</span>
                </button>
              </div>
            </div>

            <div id="printable-cv" className="py-4 space-y-4 text-sm text-neutral-100 font-sans tabular-nums lining-nums">
              <div className="cv-print-header text-center pb-2 border-b border-white/10 print:border-black print:pb-1">
                <h1 className="font-sans text-2xl font-bold uppercase tracking-wide text-[#FFF6ED] print:text-black">
                  {t.cvModal.headerName}
                </h1>
                <h2 className="text-amber-300 print:text-neutral-800 font-semibold text-xs sm:text-sm mt-0.5">
                  {t.cvModal.headerRole}
                </h2>
                <div className="cv-print-contact text-xs text-neutral-300 print:text-neutral-700 font-mono mt-1 flex flex-wrap justify-center gap-2 sm:gap-3">
                  <span>takhackhoan@gmail.com</span>
                  <span className="text-white/30 print:text-black">•</span>
                  <span>0944 183 376</span>
                  <span className="text-white/30 print:text-black">•</span>
                  <span>github.com/khackhoan123</span>
                  <span className="text-white/30 print:text-black">•</span>
                  <span>{t.cvModal.headerLocation}</span>
                </div>
              </div>

              <div className="cv-print-block">
                <div className="cv-print-section-title font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400 print:text-black border-b border-white/10 print:border-black pb-1 mb-2">
                  {t.cvModal.summaryTitle}
                </div>
                <p className="text-xs leading-relaxed text-neutral-200 print:text-black font-light font-sans">
                  {t.cvModal.summaryText}
                </p>
              </div>

              <div className="cv-print-block">
                <div className="cv-print-section-title font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400 print:text-black border-b border-white/10 print:border-black pb-1 mb-2">
                  {t.cvModal.skillsTitle}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
                  {t.cvModal.skillsList.map((skill) => (
                    <div key={skill.label}>
                      <span className="font-bold text-[#FFF6ED] print:text-black">{skill.label}</span>{' '}
                      {skill.value}
                    </div>
                  ))}
                </div>
              </div>

              <div className="cv-print-block">
                <div className="cv-print-section-title font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400 print:text-black border-b border-white/10 print:border-black pb-1 mb-2">
                  {t.cvModal.projectsTitle}
                </div>
                <div className="space-y-3 text-xs font-sans">
                  {t.cvModal.projectsList.map((proj) => (
                    <div key={proj.name} className="cv-print-item">
                      <div className="flex flex-wrap items-baseline justify-between gap-1">
                        <div>
                          <strong className="text-[#FFF6ED] print:text-black text-xs sm:text-sm">
                            {proj.name}
                          </strong>
                          <span className="text-neutral-400 print:text-neutral-700 ml-1.5">
                            | <em>{proj.stack}</em>
                          </span>
                        </div>
                        <span className="font-mono text-amber-300 print:text-black text-[11px]">
                          {proj.badge}
                        </span>
                      </div>
                      <ul className="cv-print-bullets text-neutral-200 print:text-black font-light mt-1 space-y-0.5">
                        {proj.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>• {bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cv-print-block">
                <div className="cv-print-section-title font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400 print:text-black border-b border-white/10 print:border-black pb-1 mb-2">
                  {t.cvModal.experienceTitle}
                </div>
                <div className="space-y-1.5 text-xs font-sans">
                  {t.cvModal.experienceList.map((exp, idx) => (
                    <div
                      key={`${exp.organization}-${idx}`}
                      className="flex flex-col sm:flex-row sm:items-center justify-between"
                    >
                      <div>
                        <strong className="text-[#FFF6ED] print:text-black">{exp.organization}</strong> —{' '}
                        {exp.role}
                      </div>
                      <span className="font-mono text-neutral-400 print:text-black text-[11px]">
                        {exp.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cv-print-block">
                <div className="cv-print-section-title font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400 print:text-black border-b border-white/10 print:border-black pb-1 mb-2">
                  {t.cvModal.languagesTitle}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
                  {t.cvModal.languagesList.map((lang) => (
                    <div key={lang.label}>
                      <strong className="text-[#FFF6ED] print:text-black">{lang.label}</strong> {lang.detail}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 no-print">
              <span className="text-xs text-neutral-400 font-sans">{t.cvModal.footerNote}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-full px-4 py-1.5 bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors cursor-pointer flex items-center gap-1.5 font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <Printer className="w-3.5 h-3.5 text-amber-300" />
                  <span>{t.cvModal.printBtnShort}</span>
                </button>
                <a
                  href={cvInfo.href}
                  download={cvInfo.filename}
                  title={cvInfo.isFallbackToEn ? t.nav.cvPdfFallbackTooltip : t.cvModal.downloadPdfShort}
                  className="rounded-full px-4 py-1.5 bg-gradient-to-b from-[#FFF6ED] to-[#E2D5C5] text-black text-xs font-semibold shadow-sm hover:brightness-105 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.cvModal.downloadPdfShort}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
