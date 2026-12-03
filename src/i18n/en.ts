import type { PortfolioDictionary } from './types';

export const en: PortfolioDictionary = {
  nav: {
    brandName: 'TA KHAC KHOAN',
    intro: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    cvPdf: 'CV (PDF)',
    toggleLanguageAria: 'Switch language between English and Vietnamese',
  },
  hero: {
    statusBadge: 'OPEN TO WORK • FULL-STACK / BRSE (HO CHI MINH CITY)',
    name: 'TA KHAC KHOAN',
    role: 'Full-Stack Software Engineer & Korean Bridge System Engineer (BrSE)',
    summary:
      'Software Engineering graduate from FPT University with hands-on experience building .NET 8 / Spring Boot backends, React / Next.js web apps, React Native mobile features, 500+ xUnit automated tests, and multimodal AI pipelines.',
    downloadCvBtn: 'View & Download CV',
    githubBtn: 'GitHub',
    emailBtn: 'Email',
    emailCopied: 'Copied!',
    profileName: 'Ta Khac Khoan',
    profileRole: 'Software Engineer / BrSE',
    location: 'Thu Duc City, HCMC',
    avatarAlt: 'Ta Khac Khoan — Full-Stack Software Engineer & Korean BrSE',
  },
  skills: {
    eyebrow: 'Tech Stack & Core Competencies',
    title: 'Technical Arsenal',
    subtitle:
      'Layered architecture from multi-threaded .NET/Java backends and automated testing to React/React Native and multimodal AI.',
    categories: [
      {
        id: 'backend',
        title: 'Backend & Arch',
        subtitle: 'Enterprise Core',
        description:
          'Designing Clean Architecture & DDD services with .NET 8 / ABP Framework and Spring Boot, async workflows, RBAC security, and 500+ xUnit automated tests.',
        tags: [
          '.NET 8',
          'ABP Framework',
          'xUnit',
          'Java 21',
          'Spring Boot 3',
          'Spring Security',
          'RESTful APIs',
        ],
      },
      {
        id: 'frontend',
        title: 'Modern Frontend',
        subtitle: 'Web & Mobile',
        description:
          'Building high-performance React, Next.js, and React Native interfaces with TypeScript, dark glassmorphic UIs, and WebGL/Three.js.',
        tags: [
          'React',
          'React Native',
          'TypeScript',
          'Next.js',
          'Tailwind CSS',
          'SignalR',
          'Three.js / OGL',
        ],
      },
      {
        id: 'ai',
        title: 'AI & Integrations',
        subtitle: 'Multimodal & Vectors',
        description:
          'Integrating Google Gemini Multimodal APIs for computer vision and smart recommendations, in-memory Vector Search, and Cosine Similarity.',
        tags: [
          'Gemini Multimodal API',
          'Vector Embeddings',
          'In-memory Vector Search',
          'Cosine Similarity',
        ],
      },
      {
        id: 'devops',
        title: 'DevOps & Database',
        subtitle: 'Deploy & Modeling',
        description:
          'ERD & domain modeling, relational query optimization, multi-service Docker containerization, and Linux VPS deployment.',
        tags: ['SQL Server', 'PostgreSQL', 'MySQL', 'Docker', 'VPS Deploy', 'Linux'],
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
      subtitle: 'Private commercial engagements under NDA — focused on architecture, domain modeling, and measurable impact.',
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
        repoUrl: 'https://github.com/khackhoan0103',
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
        repoUrl: 'https://github.com/khackhoan0103',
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
        title: 'PickCourt — Multi-Tenant Court Booking & Operations Platform',
        tags: ['.NET 8', 'ABP Framework', 'React Native', 'xUnit', 'PostgreSQL'],
        problemLabel: 'Business Problem',
        problem:
          'Court operators needed a reliable multi-tenant booking engine capable of enforcing complex time-slot, pricing, cancellation, and recurring reservation rules across web and mobile without double-bookings.',
        roleLabel: 'My Role',
        role: 'Full-Stack Developer Intern, BA & Team Lead — led a 5-person team, authored domain models/acceptance criteria, and owned core .NET 8 backend modules & React Native mobile flows.',
        solutionLabel: 'Technical Solution',
        solution:
          'Implemented modular DDD services on .NET 8 & ABP Framework with strict domain invariants, built React Native booking & schedule screens, and engineered a comprehensive automated regression suite.',
        impactLabel: 'Measurable Impact',
        impact:
          '500+ xUnit automated tests covering complex booking rules and edge cases, cutting regression bugs to near zero and accelerating sprint sign-offs.',
        metrics: [
          { value: '500+', label: 'xUnit Automated Tests', accent: 'amber' },
          { value: '5-Person', label: 'Team Led', accent: 'light' },
          { value: 'NDA', label: 'Private Enterprise', accent: 'emerald' },
        ],
        diagramSlot: {
          title: 'Sanitized Draw.io Architecture Diagram',
          subtitle: 'PickCourt DDD bounded contexts & booking state flow (NDA-safe placeholder)',
        },
      },
      {
        id: 'freshlink-wms',
        code: 'CASE STUDY 02',
        ndaBadge: 'Enterprise · NDA',
        domainBadge: 'Cold-Chain & Mini-WMS',
        title: 'FreshLink Mini-WMS — Inventory & Fulfillment Management',
        tags: ['.NET 8', 'ABP Framework', 'ERD & Domain Modeling', 'React Native', 'BA'],
        problemLabel: 'Business Problem',
        problem:
          'Fresh-goods fulfillment lacked real-time stock lot traceability, batch expiry tracking, and standardized inbound/outbound workflows across warehouse staff.',
        roleLabel: 'My Role',
        role: 'Business Analyst, Domain Architect & Team Lead — translated stakeholder operations into ERD schemas, domain boundaries, and sprint acceptance criteria for a 5-person engineering team.',
        solutionLabel: 'Technical Solution',
        solution:
          'Designed normalized ERD & ABP Framework domain entities for batch/lot inventory movements, paired with mobile-friendly receiving/picking workflows and role-based audit trails.',
        impactLabel: 'Measurable Impact',
        impact:
          'Delivered unambiguous ERD, domain modeling, and acceptance criteria that aligned a 5-person team from day one, eliminating scope rework across warehouse modules.',
        metrics: [
          { value: 'ERD + DDD', label: 'Domain Architecture', accent: 'amber' },
          { value: '5-Person', label: 'Team Alignment', accent: 'light' },
          { value: 'NDA', label: 'Private Enterprise', accent: 'emerald' },
        ],
        diagramSlot: {
          title: 'Sanitized Draw.io Architecture Diagram',
          subtitle: 'FreshLink Mini-WMS ERD & warehouse state transitions (NDA-safe placeholder)',
        },
      },
    ],
  },
  experience: {
    eyebrow: 'Career & Academic Journey',
    title: 'Experience & Education',
    subtitle:
      'Production team leadership, enterprise full-stack training, and bilingual Korean-English bridge capabilities.',
    milestones: [
      {
        period: '09/2026 – Present',
        title: 'Full-Stack Developer Intern, BA & Team Lead',
        organization: 'LAZTAR Co., Ltd.',
        description:
          'Leading a 5-person engineering team building enterprise platforms on .NET 8 (ABP Framework) and React Native. Authored ERD, domain models, and acceptance criteria, delivered core backend APIs & mobile features, and wrote 500+ xUnit automated tests for complex business rules.',
        highlight: true,
      },
      {
        period: '01/2026 – 07/2026',
        title: 'Java Full-stack Fresher Training',
        organization: 'FPT Software Academy',
        description:
          'Intensive Java Enterprise fresher program covering Java 21, Spring Boot 3, Spring Security, microservices architecture, and Agile/Scrum delivery workflows. Passed Fresher Evaluation with CosMate.',
      },
      {
        period: '12/2024 – 04/2025',
        title: '.NET & React Internship',
        organization: 'FPT Software Academy',
        description:
          'Software Engineering Intern contributing to CineManage System with .NET Core Web API, React TypeScript UI, SignalR real-time synchronization, and VNPAY integration. Passed Internship Evaluation.',
      },
      {
        period: '2022 – 2026',
        title: 'B.S. in Software Engineering',
        organization: 'FPT University — Korean Bridge System Engineer (BrSE) Track',
        description:
          'Bachelor of Software Engineering with strong foundations in computer science, data structures & algorithms, OOP, design patterns, and Korean BrSE specialization.',
      },
    ],
    languages: {
      title: 'Language Proficiency',
      description:
        'Strong bilingual communication foundation for Bridge System Engineer (BrSE) and international engineering teams.',
      items: [
        {
          name: 'Korean',
          badge: 'TOPIK Level 3',
          badgeVariant: 'gold',
          description:
            'Direct communication, reading Software Requirements Specifications (SRS), technical translation, and business alignment with Korean stakeholders.',
        },
        {
          name: 'English',
          badge: 'Upper-Intermediate (IELTS 6.0 Equiv.)',
          badgeVariant: 'neutral',
          description:
            'Reading technical RFCs and international API documentation, fluent written technical reports, and cross-team collaboration.',
        },
      ],
      readyBanner:
        'Open to Full-Stack Engineer or Korean BrSE roles in Ho Chi Minh City & Remote.',
    },
  },
  footer: {
    eyebrow: 'Direct Contact',
    title: 'Ready to Collaborate & Deliver',
    subtitle:
      'Reach out to discuss software engineering opportunities, full-stack projects, or Korean Bridge System Engineer (BrSE) roles.',
    downloadCvBtn: 'View & Download CV',
    sendEmailBtn: 'Send Email',
    emailLabel: 'DIRECT EMAIL',
    emailHint: 'Click to copy',
    emailCopiedHint: 'Copied to clipboard',
    phoneLabel: 'PHONE // ZALO',
    phoneHint: 'Click to copy',
    phoneCopiedHint: 'Phone number copied',
    locationLabel: 'LOCATION',
    locationValue: 'Thu Duc City, HCMC',
    locationSub: 'Vietnam // On-site & Hybrid',
    githubLabel: 'GITHUB PROFILE',
    githubSub: 'Repositories & Source Code',
    copyright:
      '© 2026 TA KHAC KHOAN. All rights reserved. Crafted with Dark Skeuomorphism & Glassmorphism.',
    backToTop: 'Back to top',
  },
  cvModal: {
    title: 'Engineer Resume — Ta Khac Khoan',
    downloadPdfBtn: 'Download Official PDF (English CV)',
    printBtn: 'Print Resume',
    closeBtn: 'Close',
    headerName: 'TA KHAC KHOAN',
    headerRole: 'Full-Stack Software Engineer & Korean Bridge System Engineer (BrSE)',
    headerLocation: 'Thu Duc City, HCMC',
    summaryTitle: 'PROFESSIONAL SUMMARY',
    summaryText:
      'Software Engineering graduate from FPT University and Full-Stack Developer / BA & Team Lead with hands-on experience in .NET 8 (ABP Framework), Java 21 (Spring Boot 3), React, Next.js, React Native, 500+ xUnit automated tests, and multimodal AI. Equipped with Korean (TOPIK 3) and Upper-Intermediate English for Full-Stack or Korean BrSE roles.',
    skillsTitle: 'TECHNICAL SKILLS',
    skillsList: [
      {
        label: 'Backend:',
        value:
          '.NET 8, ABP Framework, xUnit, Java 21, Spring Boot 3, Spring Security, ASP.NET Core Web API, RESTful APIs.',
      },
      {
        label: 'Frontend & Mobile:',
        value: 'React, React Native, TypeScript, Next.js, Tailwind CSS, SignalR, Three.js / OGL.',
      },
      {
        label: 'AI & Algorithms:',
        value:
          'Google Gemini Multimodal API, In-memory Vector Search, Vector Embeddings, Cosine Similarity.',
      },
      {
        label: 'DevOps & DB:',
        value: 'SQL Server, PostgreSQL, MySQL, Docker, Linux VPS Deployment, Git, Firebase.',
      },
    ],
    projectsTitle: 'FEATURED PROJECTS',
    projectsList: [
      {
        name: 'PickCourt & FreshLink Mini-WMS',
        stack: '.NET 8, ABP Framework, React Native, xUnit, ERD/DDD',
        badge: 'Enterprise · NDA (LAZTAR Co., Ltd.)',
        bullets: [
          'Led a 5-person team; authored ERD, domain modeling, and sprint acceptance criteria.',
          'Built core .NET 8 / ABP Framework backend APIs, React Native mobile features, and 500+ xUnit automated tests.',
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
        organization: 'LAZTAR Co., Ltd.',
        role: 'Full-Stack Developer Intern, BA & Team Lead (.NET 8, ABP, React Native, 500+ xUnit tests)',
        period: '09/2026 – Present',
      },
      {
        organization: 'FPT Software Academy',
        role: 'Java Full-stack Fresher Training',
        period: '01/2026 – 07/2026',
      },
      {
        organization: 'FPT Software Academy',
        role: '.NET & React Internship',
        period: '12/2024 – 04/2025',
      },
      {
        organization: 'FPT University',
        role: 'B.S. in Software Engineering — Korean BrSE Track',
        period: '2022 – 2026',
      },
    ],
    languagesTitle: 'LANGUAGES',
    languagesList: [
      {
        label: 'Korean:',
        detail:
          'TOPIK Level 3 — Direct communication, SRS comprehension, and technical alignment with Korean partners.',
      },
      {
        label: 'English:',
        detail:
          'Upper-Intermediate (IELTS 6.0 Equiv.) — Reading RFC/API documentation, fluent technical writing and communication.',
      },
    ],
    footerNote: 'Ta Khac Khoan • Engineering Resume 2026',
    printBtnShort: 'Print Resume',
    downloadPdfShort: 'Download Official PDF',
  },
};
