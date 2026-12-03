import React from 'react';
import { PortfolioUIProvider } from '@/components/portfolio/PortfolioUIContext';
import Navbar from '@/components/portfolio/Navbar';
import Hero from '@/components/portfolio/Hero';
import Skills from '@/components/portfolio/Skills';
import Projects from '@/components/portfolio/Projects';
import Experience from '@/components/portfolio/Experience';
import Footer from '@/components/portfolio/Footer';
import AmbientBackdrop from '@/components/ui/AmbientBackdrop';
import CommandPalette from '@/components/ui/CommandPalette';

export default function PortfolioPage() {
  return (
    <PortfolioUIProvider>
      <div
        id="portfolio-page"
        className="relative min-h-screen w-full bg-[#09090B] text-zinc-100 font-sans selection:bg-amber-400/20 selection:text-amber-200"
      >
        <AmbientBackdrop />
        <Navbar />

        <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-16 flex flex-col gap-16 sm:gap-20">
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
