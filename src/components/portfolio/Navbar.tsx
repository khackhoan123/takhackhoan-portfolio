'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  usePortfolioUI,
  NAV_SECTIONS,
  type NavSectionId,
} from '@/components/portfolio/PortfolioUIContext';
import CopyEmailButton from '@/components/ui/CopyEmailButton';

const SCROLLSPY_OFFSET = 140;

export default function Navbar() {
  const { locale, t, setLocale } = useLanguage();
  const { activeSection, setActiveSection, openCommandPalette } = usePortfolioUI();
  const [shortcutLabel, setShortcutLabel] = useState<'Ctrl K' | '⌘K'>('Ctrl K');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isMac = /mac/i.test(navigator.platform || navigator.userAgent);
    if (isMac) setShortcutLabel('⌘K');
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrollMetrics = () => {
      rafId = null;
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      if (scrollY < 40) {
        setActiveSection('hero');
        return;
      }

      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveSection('experience');
        return;
      }

      let current: NavSectionId = 'hero';
      for (const id of NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= SCROLLSPY_OFFSET) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollMetrics);
      }
    };

    updateScrollMetrics();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [setActiveSection]);

  const navItems: Array<{ id: NavSectionId; label: string }> = [
    { id: 'hero', label: t.nav.intro },
    { id: 'skills', label: t.nav.skills },
    { id: 'projects', label: t.nav.projects },
    { id: 'experience', label: t.nav.experience },
  ];

  const handleNavClick = (id: NavSectionId) => {
    setActiveSection(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0B0B10]/70 backdrop-blur-md border-b border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Brand */}
        <a
          href="#hero"
          onClick={() => handleNavClick('hero')}
          className="group flex items-center gap-2.5 text-xs uppercase tracking-widest text-zinc-100 hover:text-white transition-colors shrink-0 rounded-md min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <span className="w-9 h-9 rounded-lg bg-[#111113] border border-white/15 flex items-center justify-center font-mono font-semibold text-xs text-zinc-100 group-hover:border-white/30 transition-colors">
            TK
          </span>
          <span className="hidden sm:inline font-medium tracking-wider font-mono text-zinc-300 group-hover:text-white transition-colors">
            {t.nav.brandName}
          </span>
        </a>

        {/* Desktop ScrollSpy Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3 py-1.5 rounded-md text-xs font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isActive
                    ? 'text-zinc-50 bg-white/[0.06]'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-amber-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions: Command Palette + EN | VI Toggle + Copy Email (Desktop) + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label={t.nav.commandBtnLabel}
            title={`${t.nav.commandBtnLabel} (${shortcutLabel})`}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 min-w-[40px] min-h-[40px] rounded-lg bg-[#111113] border border-white/10 text-[11px] font-mono text-zinc-300 hover:text-zinc-100 hover:border-white/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">{shortcutLabel}</span>
          </button>

          <div
            role="group"
            aria-label={t.nav.toggleLanguageAria}
            className="inline-flex items-center rounded-lg p-0.5 bg-[#111113] border border-white/10 min-h-[40px]"
          >
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              aria-label="Switch to English"
              className={`px-2.5 min-h-[34px] rounded-md text-[11px] font-mono font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                locale === 'en'
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale('vi')}
              aria-pressed={locale === 'vi'}
              aria-label="Chuyển sang Tiếng Việt"
              className={`px-2.5 min-h-[34px] rounded-md text-[11px] font-mono font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                locale === 'vi'
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              VI
            </button>
          </div>

          <div className="hidden sm:inline-flex">
            <CopyEmailButton
              label={t.nav.copyEmailBtn}
              copiedLabel={t.nav.emailCopied}
              failedLabel={t.nav.copyFailed}
              variant="compact"
            />
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isMobileMenuOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#111113] border border-white/10 text-zinc-300 hover:text-zinc-100 hover:border-white/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-white/10 bg-[#09090B]/95 backdrop-blur-md px-4 py-3 space-y-1"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`flex items-center justify-between px-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isActive
                    ? 'bg-white/[0.08] text-zinc-50 border-l-2 border-amber-400'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                }`}
              >
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      )}

      {/* Thin 2px scroll-progress indicator */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-amber-400/80 will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </header>
  );
}
