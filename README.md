# Ta Khac Khoan — Personal Portfolio (`takhackhoan-portfolio`)

> Full-Stack Software Engineer · Applied AI & Unity 6 Game Prototyping  
> Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0F172A?style=for-the-badge&logo=tailwind-css&logoColor=38BDF8)](https://tailwindcss.com/)

- **Live Production:** https://takhackhoan-portfolio.vercel.app/

---

## Overview

Personal engineering portfolio showcasing Full-Stack Software Engineering, Applied AI pipelines, and Unity 6 Game Prototyping:

- **Positioning & Experience:**
  - Full-Stack Software Engineer focused on fast web interfaces, reliable full-stack systems (`.NET 8`, `ABP Framework`, `Spring Boot 3`, `React` / `Next.js` / `React Native`), Applied AI (`RAG`, `Hybrid Search`, `AI Evals`, `Prompt Defense`), and automated testing (`500+ xUnit` tests, `Playwright`).
- **Project Categories:**
  - **Game / Unity:**
    - **Neon Sling** — 2D Hybrid-Casual Arcade Launcher (`Unity 6`, `C#`, `URP 2D`, `WebGL`, `Object Pooling`, `NUnit`, `AI-Assisted Workflow`) with an interactive SVG architecture modal (`neon-sling-architecture.svg`).
    - **2D Casual RPG Prototype** *(Private · In Development)* — `Unity 2D` + `.NET 8`, `SignalR`, and `PostgreSQL` server-authoritative economy backend.
  - **Public (FPT Evaluated):**
    - **CosMate** *(Passed Fresher Evaluation)* — AI-Powered Cosplay Rental Platform (`Java 21`, `Spring Boot 3`, `React 19 / React Native`, `Gemini API`, `Hybrid Search`, `RAG`, `Evals`, `Docker`).
    - **CineManage System** *(Passed Internship Evaluation)* — `.NET Core Web API`, `React TypeScript`, `SignalR` real-time seat locking, and `VNPAY` integration.
  - **Enterprise (NDA):**
    - **PickCourt** & **FreshLink Mini-WMS** — Sanitized enterprise case studies with interactive SVG architecture modals.

---

## Key Features

- **Bilingual i18n (`EN` / `VI`):** Strongly-typed translation dictionaries (`src/i18n/types.ts`, `en.ts`, `vi.ts`) with hydration-safe `en` SSR default and `localStorage` persistence.
- **Interactive SVG Architecture Modals:** Zoomable/inspectable architecture diagrams via `DiagramLightbox` for game and enterprise/public systems.
- **Command Palette (`Ctrl+K` / `⌘K`):** Keyboard-driven quick navigation, theme toggle, language switch, and email copy (`CommandPalette.tsx`).
- **Light / Dark Theme:** System-aware and toggleable light/dark mode managed via `PortfolioUIContext`.
- **Dynamic Social Previews & SEO:** Auto-generated OpenGraph (`src/app/opengraph-image.tsx`) and Twitter (`src/app/twitter-image.tsx`) images, plus `/portfolio` server-side redirect to `/`.

---

## Project Structure

```text
src/
├── app/
│   ├── favicon.ico
│   ├── globals.css          # Tailwind v4, theme variables, reduced-motion & print styles
│   ├── layout.tsx           # Root layout, next/font, SEO/OG metadata, providers
│   ├── opengraph-image.tsx  # Dynamic OpenGraph image
│   ├── page.tsx             # Main bilingual portfolio page
│   ├── twitter-image.tsx    # Dynamic Twitter card image
│   └── portfolio/
│       └── page.tsx         # Server-side redirect ('/')
├── components/
│   ├── portfolio/
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── PortfolioUIContext.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   └── ui/
│       ├── CommandPalette.tsx
│       ├── CopyEmailButton.tsx
│       ├── CosmicBackground.tsx
│       ├── DiagramLightbox.tsx
│       ├── GithubIcon.tsx
│       └── SpotlightCard.tsx
└── i18n/
    ├── en.ts
    ├── LanguageContext.tsx
    ├── types.ts
    └── vi.ts
```

---

## Local Development & Build

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type-check
npx tsc --noEmit

# Production build & start
npm run build
npm run start
```
