import React from 'react';
import { PortfolioUIProvider } from '@/components/portfolio/PortfolioUIContext';
import Navbar from '@/components/portfolio/Navbar';
import Hero from '@/components/portfolio/Hero';
import Skills from '@/components/portfolio/Skills';
import Projects from '@/components/portfolio/Projects';
import Experience from '@/components/portfolio/Experience';
import Footer from '@/components/portfolio/Footer';
import CosmicBackground from '@/components/ui/CosmicBackground';
import CommandPalette from '@/components/ui/CommandPalette';

export default function PortfolioPage() {
  return (
    <PortfolioUIProvider>
      <div
        id="portfolio-page"
        className="relative min-h-screen w-full text-zinc-100 font-sans selection:bg-amber-400/20 selection:text-amber-200"
      >
        <CosmicBackground />
        <Navbar />

        <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20 flex flex-col gap-20 sm:gap-24">
          <Hero />
          <Skills />
          <Projects />
          <Experience />
          <Footer />
        </main>

        <CommandPalette />
      </div>
    </PortfolioUIProvider>
  );
}
