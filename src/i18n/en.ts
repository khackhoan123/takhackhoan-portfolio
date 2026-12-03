import type { PortfolioDictionary } from './types';

export const en: PortfolioDictionary = {
  nav: {
    brandName: 'TA KHAC KHOAN',
    intro: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    cvPdf: 'CV (PDF)',
    cvPdfFallbackTooltip: 'Download English CV (PDF)',
    toggleLanguageAria: 'Switch language between English and Vietnamese',
  },
  hero: {
    statusBadge: 'OPEN TO WORK • FULL-STACK / FRONTEND ENGINEER (HCMC)',
    name: 'TA KHAC KHOAN',
    role: 'Full-Stack & Frontend Software Engineer',
    summary:
      'Software Engineering graduate (FPT University) specializing in Frontend Development (TypeScript, React, Next.js, Tailwind CSS), Full-Stack APIs (Java Spring Boot, ASP.NET Core / .NET 8), automated testing (Playwright, 500+ xUnit tests), and AI integration (Google Gemini Multimodal APIs).',
    downloadCvBtn: 'View & Download CV',
    githubBtn: 'GitHub',
    emailBtn: 'Email',
    emailCopied: 'Copied!',
    profileName: 'Ta Khac Khoan',
    profileRole: 'Full-Stack & Frontend Engineer',
    location: 'Ho Chi Minh City, Vietnam (UTC+7)',
    avatarAlt: 'Ta Khac Khoan — Full-Stack & Frontend Software Engineer',
  },
  skills: {
    eyebrow: 'Tech Stack & Core Competencies',
    title: 'Technical Arsenal',
    subtitle:
      'Balanced engineering across modern Frontend UIs, .NET/Java backends, automated quality assurance, and delivery workflows.',
    categories: [
      {
        id: 'frontend',
        title: 'Frontend & UI',
        subtitle: 'Modern Web Interfaces',
        description:
          'Crafting responsive, accessible interfaces with strong state management, clean component architecture, and consistent loading/error/validation states.',
        tags: [
          'HTML5',
          'CSS3',
          'JavaScript (ES6+)',
          'TypeScript',
          'React',
          'Next.js',
          'Tailwind CSS',
          'Ant Design',
          'Vue 3 (Familiar)',
          'Responsive UI',
        ],
      },
      {
        id: 'backend',
        title: 'Backend & AI',
        subtitle: 'APIs & Multimodal AI',
        description:
          'Designing modular RESTful APIs on Java Spring Boot and .NET 8 / ABP Framework, paired with Google Gemini Multimodal APIs and Vector Embeddings.',
        tags: [
          'Java (Spring Boot)',
          'C# (.NET 8 / ASP.NET Core)',
          'ABP Framework',
          'RESTful APIs',
          'Google Gemini Multimodal APIs',
          'Vector Embeddings (Cosine Similarity)',
        ],
      },
      {
        id: 'testing',
        title: 'Testing & Quality',
        subtitle: 'Automation & Reliability',
        description:
          'Engineering reliable releases with end-to-end Playwright suites, 500+ xUnit automated tests, API contract checks, and systematic root-cause analysis.',
        tags: [
          'Playwright',
          'xUnit (500+ automated tests)',
          'Postman',
          'Axios',
          'Root-Cause Analysis',
          'Regression & Exploratory Testing',
        ],
      },
      {
        id: 'devops',
        title: 'Database, DevOps & Workflow',
        subtitle: 'Data & Team Delivery',
        description:
          'Relational schema design, containerized deployments, daily GitHub PR reviews, Taiga sprint tracking, and structured BA documentation.',
        tags: [
          'SQL Server',
          'PostgreSQL',
          'Firebase',
          'Docker',
          'Git/GitHub (PR Reviews)',
          'Taiga',
          'Technical Documentation & BA',
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Production & Evaluated Work',
    title: 'Featured Projects',
    subtitle:
      'Divided between publicly verifiable FPT Software-evaluated builds and private enterprise NDA case studies.',
    tabs: {
      all: 'All Projects',
      public: 'Public · FPT Evaluated',
      enterprise: 'Enterprise · NDA',
    },
    publicHeader: {
      badge: 'Public · FPT Software Mentored & Evaluated',
      title: 'Public Repositories & Evaluated Builds',
      subtitle: 'Mentored and formally evaluated by FPT Software Academy engineers.',
    },
    enterpriseHeader: {
      badge: 'Enterprise Case Studies · Private · NDA',
      title: 'Production Enterprise Case Studies',
      subtitle:
        'Private commercial engagements under NDA — focused on architecture, domain modeling, and measurable impact.',
    },
    solutionLabel: 'Architecture & Solution:',
    keyMetricsLabel: 'Key Metrics',
    publicItems: [
      {
        id: 'cosmate',
        code: 'PUBLIC 01',
        evaluationBadge: 'Passed Fresher Evaluation',
        contextBadge: 'FPT Software Mentored',
        title: 'CosMate — AI-Powered Cosplay Rental Platform',
        tags: [
          'Java 21',
          'Spring Boot 3',
          'React',
          'Gemini Multimodal API',
          'Cosine Similarity',
          'Spring Async',
          'Docker',
        ],
        description:
          'Multi-role cosplay costume rental platform supporting 3 permission tiers and 80+ RESTful APIs. Integrates AI pose-scoring and smart recommendations via Gemini Multimodal API and In-memory Vector Search (Cosine Similarity). Built with Spring Async for long-running AI reliability and containerized with Docker.',
        highlights: [
          {
            title: '80+ RESTful APIs:',
            detail: 'Multi-tier RBAC security powered by Spring Security & JWT.',
          },
          {
            title: 'Gemini Multimodal API:',
            detail: 'Analyzes user photos and scores cosplay pose accuracy.',
          },
          {
            title: 'In-Memory Vector Search:',
            detail: 'Extracts embeddings and ranks outfit matches via Cosine Similarity.',
          },
          {
            title: 'Spring Async & Docker:',
            detail: 'Non-blocking AI execution and reproducible Dockerized deployment.',
          },
        ],
        metrics: [
          { value: '80+ APIs', label: 'RESTful Endpoints', accent: 'amber' },
          { value: '3 Roles', label: 'RBAC Permissions', accent: 'light' },
          { value: 'Passed', label: 'Fresher Evaluation', accent: 'emerald' },
        ],
        repoUrl: 'https://github.com/khackhoan123/cosmate',
        repoLabel: 'View Repository',
        archivedNote: 'Live VPS archived after evaluation',
        mediaSlots: [
          {
            title: 'Architecture Diagram',
            subtitle: 'System flow & Spring Async + Gemini AI pipeline slot',
          },
          {
            title: 'Interactive Demo GIF',
            subtitle: 'AI pose scoring & vector search walkthrough slot',
          },
        ],
      },
      {
        id: 'cinemanage',
        code: 'PUBLIC 02',
        evaluationBadge: 'Passed Internship Evaluation',
        contextBadge: 'FPT Software Mentored',
        title: 'CineManage System — Real-Time Cinema Booking Ecosystem',
        tags: ['.NET Core Web API', 'React', 'TypeScript', 'SignalR', 'VNPAY', 'JWT'],
        description:
          'Cinema ticket booking ecosystem with 50+ RESTful APIs. Implements real-time seat locking via SignalR hubs to prevent concurrent double-booking, secured with JWT and integrated with the VNPAY payment gateway.',
        highlights: [
          {
            title: 'SignalR Realtime:',
            detail: 'Sub-100ms seat locking eliminates concurrent booking race conditions.',
          },
          {
            title: '50+ RESTful APIs:',
            detail: 'Modular .NET Core Web API with Repository & Unit of Work patterns.',
          },
          {
            title: 'VNPAY Integration:',
            detail: 'Secure checkout flow, automated refunds, and IPN webhook verification.',
          },
          {
            title: 'Theater Operations:',
            detail: 'Dynamic showtime scheduling, VIP/Standard seat tiers, and pricing rules.',
          },
        ],
        metrics: [
          { value: '50+ APIs', label: '.NET Core Web API', accent: 'amber' },
          { value: '< 100ms', label: 'SignalR Realtime', accent: 'light' },
          { value: 'Passed', label: 'Internship Evaluation', accent: 'emerald' },
        ],
        repoUrl: 'https://github.com/khackhoan123/cinema-management-system',
        repoLabel: 'View Repository',
        archivedNote: 'Live VPS archived after evaluation',
      },
    ],
    enterpriseItems: [
      {
        id: 'pickcourt',
        code: 'CASE STUDY 01',
        ndaBadge: 'Enterprise · NDA',
        domainBadge: 'Sports Court Booking & Mobile',
        title: 'PickCourt Platform — Multi-Tenant Court Booking & Operations',
        tags: ['.NET 8', 'ABP Framework', 'xUnit', 'GitHub PR Reviews', 'Taiga'],
        problemLabel: 'Business Problem',
        problem:
          'Court operators needed a reliable multi-tenant booking engine capable of enforcing complex scheduling conflicts, pricing, cancellation, and recurring reservation rules without double-bookings or UI regressions.',
        roleLabel: 'My Role',
        role: 'Software Engineering Intern — built production features paired with 500+ automated tests (xUnit & frontend validation) and collaborated daily via GitHub PR reviews and Taiga.',
        solutionLabel: 'Technical Solution',
        solution:
          'Implemented modular DDD services on .NET 8 & ABP Framework with strict domain invariants, frontend validation guards, and automated test coverage for scheduling conflicts and edge cases.',
        impactLabel: 'Measurable Impact',
        impact:
          '500+ automated tests (xUnit & frontend validation) covering scheduling conflicts, business rules, and UI edge cases — strengthening root-cause tracking and release reliability.',
        metrics: [
          { value: '500+', label: 'Automated Tests', accent: 'amber' },
          { value: 'PR + Taiga', label: 'Daily QA Workflow', accent: 'light' },
          { value: 'NDA', label: 'Private Enterprise', accent: 'emerald' },
        ],
        diagramSlot: {
          title: 'Sanitized Draw.io Architecture Diagram',
          subtitle: 'PickCourt Platform DDD bounded contexts & booking state flow (NDA-safe)',
        },
      },
      {
        id: 'freshlink-wms',
        code: 'CASE STUDY 02',
        ndaBadge: 'Enterprise · NDA',
        domainBadge: 'Cold-Chain & Mini-WMS',
        title: 'FreshLink Mini-WMS — Inventory & Fulfillment Management',
        tags: ['Team Lead & BA', '.NET 8', 'ABP Framework', 'System Workflows', 'Acceptance Criteria'],
        problemLabel: 'Business Problem',
        problem:
          'Fresh-goods fulfillment lacked standardized inbound/outbound system workflows, clear test scenarios, and unambiguous acceptance criteria across warehouse operations.',
        roleLabel: 'My Role',
        role: 'Team Leader & BA — translated operational requirements into system workflows, test scenarios, and acceptance criteria for a 5-member engineering team.',
        solutionLabel: 'Technical Solution',
        solution:
          'Defined normalized ERD & ABP Framework domain workflows for batch/lot inventory movements, paired with structured test scenarios and role-based operational checkpoints.',
        impactLabel: 'Measurable Impact',
        impact:
          'Aligned a 5-member team from day one with clear system workflows, test scenarios, and acceptance criteria, eliminating scope ambiguity and rework.',
        metrics: [
          { value: '5-Member', label: 'Team Led', accent: 'amber' },
          { value: 'BA + QA', label: 'Workflows & Criteria', accent: 'light' },
          { value: 'NDA', label: 'Private Enterprise', accent: 'emerald' },
        ],
        diagramSlot: {
          title: 'Sanitized Draw.io Architecture Diagram',
          subtitle: 'FreshLink Mini-WMS ERD & warehouse state transitions (NDA-safe)',
        },
      },
    ],
  },
  experience: {
    eyebrow: 'Career & Academic Journey',
    title: 'Experience & Education',
    subtitle:
      'Production engineering, automated quality assurance, team leadership, and Korean-English communication.',
    milestones: [
      {
        period: 'Sep 2026 – Present',
        title: 'Software Engineering Intern',
        organization: 'LAZTAR (Enterprise Projects: PickCourt Platform & FreshLink Mini-WMS)',
        description:
          'Built production features for PickCourt paired with 500+ automated tests (xUnit & frontend validation) covering scheduling conflicts, business rules, and UI edge cases. Collaborated daily via GitHub PR reviews and Taiga for root-cause bug tracking and release reliability. Served as Team Leader & BA for FreshLink Mini-WMS, translating operational requirements into system workflows, test scenarios, and acceptance criteria for a 5-member team.',
        highlight: true,
      },
      {
        period: 'Dec 2024 – Apr 2025 & Jan 2026 – Jul 2026',
        title: 'Software Engineering Trainee / Intern',
        organization: 'FPT Software Academy',
        description:
          'Built responsive web interfaces and integrated RESTful APIs using React, TypeScript, Tailwind CSS, Java (Spring Boot), and ASP.NET Core. Delivered reusable UI components with consistent loading, validation, authentication, and API error-handling states.',
      },
      {
        period: '2022 – 2026',
        title: 'Bachelor of Software Engineering',
        organization: 'FPT University — Korean BrSE Track',
        description:
          'Graduated in Software Engineering with strong foundations in computer science, data structures & algorithms, OOP, design patterns, and Korean Bridge System Engineer (BrSE) specialization.',
      },
    ],
    languages: {
      title: 'Language Proficiency',
      description:
        'Clear technical communication in English and intermediate Korean for international and Bridge SE collaboration.',
      items: [
        {
          name: 'English',
          badge: 'Professional Working Proficiency',
          badgeVariant: 'gold',
          description:
            'Clear written & technical communication — reading RFCs/API specs, writing technical documentation, PR reviews, and cross-team collaboration.',
        },
        {
          name: 'Korean',
          badge: 'TOPIK Level 3 (Intermediate)',
          badgeVariant: 'neutral',
          description:
            'Intermediate Korean communication, Software Requirements Specification (SRS) comprehension, and Korean BrSE track foundation.',
        },
      ],
      readyBanner:
        'Open to Full-Stack & Frontend Software Engineer roles in Ho Chi Minh City (UTC+7) & Remote.',
    },
  },
  footer: {
    eyebrow: 'Direct Contact',
    title: 'Ready to Collaborate & Deliver',
    subtitle:
      'Reach out to discuss Frontend, Full-Stack Software Engineering, or QA-oriented engineering opportunities.',
    downloadCvBtn: 'View & Download CV',
    sendEmailBtn: 'Send Email',
    emailLabel: 'DIRECT EMAIL',
    emailHint: 'Click to copy',
    emailCopiedHint: 'Copied to clipboard',
    phoneLabel: 'PHONE // ZALO',
    phoneHint: 'Click to copy',
    phoneCopiedHint: 'Phone number copied',
    locationLabel: 'LOCATION',
    locationValue: 'Ho Chi Minh City, Vietnam (UTC+7)',
    locationSub: 'On-site, Hybrid & Remote',
    githubLabel: 'GITHUB PROFILE',
    githubSub: 'Repositories & Source Code',
    copyright:
      '© 2026 TA KHAC KHOAN. All rights reserved. Crafted with Dark Skeuomorphism & Glassmorphism.',
    backToTop: 'Back to top',
  },
  cvModal: {
    title: 'Engineer Resume — Ta Khac Khoan',
    downloadPdfBtn: 'Download Official PDF (English CV)',
    downloadPdfFallbackBtn: 'Download Official PDF (English CV)',
    printBtn: 'Print Resume',
    closeBtn: 'Close',
    headerName: 'TA KHAC KHOAN',
    headerRole: 'Full-Stack & Frontend Software Engineer',
    headerLocation: 'Ho Chi Minh City, Vietnam (UTC+7)',
    summaryTitle: 'PROFESSIONAL SUMMARY',
    summaryText:
      'Software Engineering graduate (FPT University) specializing in Frontend Development (TypeScript, React, Next.js, Tailwind CSS), Full-Stack APIs (Java Spring Boot, ASP.NET Core / .NET 8), automated testing (Playwright, 500+ xUnit tests), and AI integration (Google Gemini Multimodal APIs).',
    skillsTitle: 'TECHNICAL SKILLS',
    skillsList: [
      {
        label: 'Frontend & UI:',
        value:
          'HTML5, CSS3, JavaScript (ES6+), TypeScript, React, Next.js, Tailwind CSS, Ant Design, Vue 3 (Familiar), Responsive UI.',
      },
      {
        label: 'Backend & AI:',
        value:
          'Java (Spring Boot), C# (.NET 8 / ASP.NET Core, ABP Framework), RESTful APIs, Google Gemini Multimodal APIs, Vector Embeddings (Cosine Similarity).',
      },
      {
        label: 'Testing & Quality:',
        value:
          'Playwright, xUnit (500+ automated tests), Postman, Axios, Root-Cause Analysis, Regression & Exploratory Testing.',
      },
      {
        label: 'DB, DevOps & Workflow:',
        value:
          'SQL Server, PostgreSQL, Firebase, Docker, Git/GitHub (PR Reviews), Taiga, Technical Documentation & BA.',
      },
    ],
    projectsTitle: 'FEATURED PROJECTS',
    projectsList: [
      {
        name: 'PickCourt Platform & FreshLink Mini-WMS',
        stack: '.NET 8, ABP Framework, xUnit, GitHub PR Reviews, Taiga, BA',
        badge: 'Enterprise · NDA (LAZTAR)',
        bullets: [
          'Built production features for PickCourt paired with 500+ automated tests (xUnit & frontend validation) covering scheduling conflicts, business rules, and UI edge cases.',
          'Served as Team Leader & BA for FreshLink Mini-WMS, authoring system workflows, test scenarios, and acceptance criteria for a 5-member team.',
        ],
      },
      {
        name: 'CosMate',
        stack: 'Java 21, Spring Boot 3, React, Gemini Multimodal API, Cosine Similarity, Docker',
        badge: 'Passed Fresher Evaluation · FPT Software',
        bullets: [
          'Built 80+ RESTful APIs with 3-tier RBAC security and Spring Async for long-running AI tasks.',
          'Integrated Gemini Multimodal API and In-memory Vector Search (Cosine Similarity); Dockerized deployment.',
        ],
      },
      {
        name: 'CineManage System',
        stack: '.NET Core Web API, React, TypeScript, SignalR, VNPAY',
        badge: 'Passed Internship Evaluation · FPT Software',
        bullets: [
          'Developed 50+ RESTful APIs with real-time SignalR seat locking to prevent concurrent double-booking.',
          'Integrated VNPAY payment gateway with IPN webhook verification and automated refund handling.',
        ],
      },
    ],
    experienceTitle: 'EXPERIENCE & EDUCATION',
    experienceList: [
      {
        organization: 'LAZTAR',
        role: 'Software Engineering Intern (PickCourt Platform & FreshLink Mini-WMS)',
        period: 'Sep 2026 – Present',
      },
      {
        organization: 'FPT Software Academy',
        role: 'Software Engineering Trainee / Intern (React, TypeScript, Spring Boot, ASP.NET Core)',
        period: 'Dec 2024 – Apr 2025 & Jan 2026 – Jul 2026',
      },
      {
        organization: 'FPT University',
        role: 'Bachelor of Software Engineering (Korean BrSE track)',
        period: '2022 – 2026',
      },
    ],
    languagesTitle: 'LANGUAGES',
    languagesList: [
      {
        label: 'English:',
        detail: 'Professional Working Proficiency — clear written & technical communication.',
      },
      {
        label: 'Korean:',
        detail: 'TOPIK Level 3 (Intermediate) — SRS comprehension and BrSE foundation.',
      },
    ],
    footerNote: 'Ta Khac Khoan • Engineering Resume 2026',
    printBtnShort: 'Print Resume',
    downloadPdfShort: 'Download Official PDF',
  },
};
