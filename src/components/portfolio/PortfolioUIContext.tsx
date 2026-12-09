'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export type ProjectTab = 'all' | 'game' | 'public' | 'enterprise';
export type ThemeMode = 'light' | 'dark';

export const NAV_SECTIONS = ['hero', 'skills', 'projects', 'experience'] as const;
export type NavSectionId = (typeof NAV_SECTIONS)[number];

const THEME_STORAGE_KEY = 'portfolio-theme';

interface PortfolioUIContextValue {
  projectTab: ProjectTab;
  setProjectTab: (tab: ProjectTab) => void;
  activeSection: NavSectionId;
  setActiveSection: (section: NavSectionId) => void;
  isCommandOpen: boolean;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  theme: ThemeMode;
  toggleTheme: () => void;
}

const PortfolioUIContext = createContext<PortfolioUIContextValue | undefined>(undefined);

function applyThemeToDocument(next: ThemeMode) {
  const isDark = next === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = isDark ? 'dark' : 'light';
  }
}

export function PortfolioUIProvider({ children }: { children: React.ReactNode }) {
  const [projectTab, setProjectTab] = useState<ProjectTab>('all');
  const [activeSection, setActiveSection] = useState<NavSectionId>('hero');
  const [isCommandOpen, setIsCommandOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<ThemeMode>('light');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      const initial: ThemeMode = saved === 'dark' ? 'dark' : 'light';
      setTheme(initial);
      applyThemeToDocument(initial);
    } catch {
      applyThemeToDocument('light');
    }

    const handleStorage = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY) {
        const synced: ThemeMode = e.newValue === 'dark' ? 'dark' : 'light';
        setTheme(synced);
        applyThemeToDocument(synced);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      applyThemeToDocument(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors in restricted environments
      }
      return next;
    });
  }, []);

  const openCommandPalette = useCallback(() => setIsCommandOpen(true), []);
  const closeCommandPalette = useCallback(() => setIsCommandOpen(false), []);

  return (
    <PortfolioUIContext.Provider
      value={{
        projectTab,
        setProjectTab,
        activeSection,
        setActiveSection,
        isCommandOpen,
        openCommandPalette,
        closeCommandPalette,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </PortfolioUIContext.Provider>
  );
}

export function usePortfolioUI(): PortfolioUIContextValue {
  const ctx = useContext(PortfolioUIContext);
  if (!ctx) {
    throw new Error('usePortfolioUI must be used within a PortfolioUIProvider');
  }
  return ctx;
}
