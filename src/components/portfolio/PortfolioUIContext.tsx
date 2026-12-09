'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

export type ProjectTab = 'all' | 'game' | 'public' | 'enterprise';

export const NAV_SECTIONS = ['hero', 'skills', 'projects', 'experience'] as const;
export type NavSectionId = (typeof NAV_SECTIONS)[number];

interface PortfolioUIContextValue {
  projectTab: ProjectTab;
  setProjectTab: (tab: ProjectTab) => void;
  activeSection: NavSectionId;
  setActiveSection: (section: NavSectionId) => void;
  isCommandOpen: boolean;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
}

const PortfolioUIContext = createContext<PortfolioUIContextValue | undefined>(undefined);

export function PortfolioUIProvider({ children }: { children: React.ReactNode }) {
  const [projectTab, setProjectTab] = useState<ProjectTab>('all');
  const [activeSection, setActiveSection] = useState<NavSectionId>('hero');
  const [isCommandOpen, setIsCommandOpen] = useState<boolean>(false);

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
