# Ta Khac Khoan — Personal Portfolio (`takhackhoan-portfolio`)

> Full-Stack Software Engineer & Korean Bridge System Engineer (BrSE — TOPIK Level 3)  
> Dark-gold Skeuomorphism & Glassmorphism portfolio built with Next.js App Router, TypeScript, and Tailwind CSS.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0F172A?style=for-the-badge&logo=tailwind-css&logoColor=38BDF8)](https://tailwindcss.com/)

- **Live Demo:** `https://takhackhoan-portfolio.vercel.app` *(placeholder — replace with production URL)*
- **Preview Screenshot:** `public/og-image.png` *(placeholder — 1200×630)*

---

## Overview

Personal engineering portfolio showcasing production full-stack experience, FPT Software-evaluated public builds, and NDA-protected enterprise case studies:

- **Experience & Leadership:** Full-Stack Developer Intern, BA & Team Lead at **LAZTAR Co., Ltd.** (`.NET 8`, `ABP Framework`, `React Native`, `500+ xUnit` automated tests, 5-person team leadership), **FPT Software Academy**, and **FPT University** (B.S. in Software Engineering — Korean BrSE).
- **Public · FPT Evaluated Projects:**
  - **CosMate** *(Passed Fresher Evaluation)* — Java 21, Spring Boot 3, React, Gemini Multimodal API, In-memory Vector Search (Cosine Similarity), Spring Async, Docker.
  - **CineManage System** *(Passed Internship Evaluation)* — .NET Core Web API, React TypeScript, SignalR real-time seat locking, VNPAY integration.
- **Enterprise Case Studies (Private · NDA):**
  - **PickCourt** & **FreshLink Mini-WMS** — Structured as *Business Problem → My Role → Technical Solution → Measurable Impact* with sanitized Draw.io architecture diagram slots.
- **Dual-Mode Printable Resume:** Built-in CV preview modal with clean 1-page A4 `@media print` styling and direct PDF download.

---

## Frontend Engineering & Non-Functional Requirements (NFRs)

- **Hydration-Safe Bilingual i18n (`EN` Default / `VI` Secondary):**
  - Strongly-typed translation dictionaries (`src/i18n/types.ts`, `en.ts`, `vi.ts`) covering all UI copy and the Printable CV Modal.
  - SSR and initial client render default to `en` to prevent React hydration mismatches; `localStorage` persistence and `document.documentElement.lang` synchronization happen cleanly on mount and toggle.
- **Performance (Target Lighthouse 95+):**
  - WebGL ambient shader (`AmbientScene`) and cursor trail (`GlowCursor`) are lazy-loaded via `next/dynamic` (`ssr: false`).
  - Hero avatar uses `next/image` with `priority`, explicit `sizes`, and `.avif` / `.webp` output enabled in `next.config.ts`.
  - Google Fonts (`Cormorant Garamond` & `Plus Jakarta Sans`) are self-hosted via `next/font/google` with `display: 'swap'`.
- **Accessibility (a11y):**
  - Full keyboard navigation with `focus-visible` ring styles on all interactive controls, `Escape` key modal dismissal, and descriptive `aria-label` attributes.
  - Honors `prefers-reduced-motion: reduce` by disabling WebGL ambient motion, cursor trails, and CSS transitions.
- **SEO & Social Previews:**
  - Configured Next.js `metadata`, `openGraph`, and `twitter` summary cards (`/og-image.png`, `1200×630`), with `/portfolio` cleanly redirected to `/`.

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Tailwind v4, reduced-motion & A4 print styles
│   ├── layout.tsx           # Root layout, next/font, SEO/OG metadata, LanguageProvider
│   ├── page.tsx             # Main bilingual portfolio page & CV modal
│   └── portfolio/page.tsx   # Server-side redirect('/')
├── components/
│   ├── 3d/
│   │   ├── AmbientCanvas.tsx
│   │   └── AmbientScene.tsx
│   └── ui/
│       └── GlowCursor.tsx
└── i18n/
    ├── LanguageContext.tsx
    ├── types.ts
    ├── en.ts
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
