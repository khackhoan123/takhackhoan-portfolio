import type { PortfolioDictionary } from './types';

export const en: PortfolioDictionary = {
  nav: {
    brandName: 'TA KHAC KHOAN',
    intro: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    copyEmailBtn: 'Copy Email',
    emailCopied: 'Copied!',
    copyFailed: 'Copy failed',
    commandBtnLabel: 'Open Command Palette',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close navigation menu',
    toggleLanguageAria: 'Switch language between English and Vietnamese',
    toggleThemeAria: 'Toggle light and dark theme',
  },
  hero: {
    statusBadge: 'Ho Chi Minh City · Open to Full-Stack, Applied AI & Game Engineering',
    name: 'Ta Khac Khoan',
    role: 'Full-Stack Software & Applied AI Engineer',
    summary:
      'Software Engineer focused on fast web interfaces, reliable full-stack systems, and production Applied AI pipelines. Experienced with React, TypeScript, .NET/Spring Boot, RAG/Hybrid Search, and automated testing.',
    copyEmailBtn: 'takhackhoan@gmail.com',
    emailCopied: 'Copied!',
    copyFailed: 'Copy failed',
    githubBtn: 'GitHub',
    profileName: 'Ta Khac Khoan',
    profileRole: 'Full-Stack Software & Applied AI Engineer',
    location: 'Ho Chi Minh City, Vietnam (UTC+7)',
    avatarAlt: 'Portrait of Ta Khac Khoan, Full-Stack Software & Applied AI Engineer',
  },
  skills: {
    eyebrow: 'Tech Stack',
    title: 'Technical Skills',
    categories: [
      {
        id: 'frontend',
        title: 'Frontend & UI',
        description:
          'Build responsive React, Next.js, and React Native interfaces with TypeScript, Tailwind CSS, and predictable state.',
        tags: [
          'HTML5',
          'CSS3',
          'JavaScript (ES6+)',
          'TypeScript',
          'React',
          'Next.js',
          'React Native',
          'Tailwind CSS',
          'Ant Design',
          'Vue 3 (Familiar)',
          'Responsive UI',
        ],
      },
      {
        id: 'backend',
        title: 'Backend & AI',
        description:
          'Develop RESTful APIs with Spring Boot and .NET 8 / ABP Framework, plus Applied AI (RAG, Hybrid Search, Evals).',
        tags: [
          'Java (Spring Boot)',
          'C# (.NET 8 / ASP.NET Core)',
          'ABP Framework',
          'RESTful APIs',
          'Gemini APIs',
          'Hybrid Search',
          'RAG',
          'Prompt Defense',
          'AI Evals',
        ],
      },
      {
        id: 'testing',
        title: 'Testing & Quality',
        description:
          'Verify releases using Playwright E2E, 500+ xUnit tests, Postman, and root-cause analysis.',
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
        description:
          'Manage relational schemas, Docker containers, daily GitHub PR reviews, and Taiga sprint tracking.',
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
      {
        id: 'game',
        title: 'Game & Prototyping',
        description:
          'Build decoupled Unity 2D gameplay loops, zero-GC object pools, WebGL builds, and automated NUnit test suites.',
        tags: [
          'Unity 6 / 2D',
          'C#',
          'URP 2D',
          'WebGL',
          'Phaser 3',
          'NUnit',
          'AI Coding Agents',
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Selected Work',
    title: 'Featured Projects',
    subtitle:
      'Unity 2D game prototypes, public Web/Applied AI systems, and private enterprise NDA case studies.',
    tabs: {
      all: 'All',
      game: 'Game / Unity',
      public: 'Public',
      enterprise: 'Enterprise (NDA)',
    },
    gameHeader: {
      badge: 'Game / Unity · Playable WebGL & Prototypes',
      subtitle: 'Decoupled C# gameplay architectures, zero-GC mobile feel, and server-authoritative sync.',
    },
    publicHeader: {
      badge: 'Public · FPT Software Mentored & Evaluated',
      subtitle: 'Reviewed and evaluated by FPT Software Academy engineers.',
    },
    enterpriseHeader: {
      badge: 'Enterprise Case Studies · Private · NDA',
      subtitle: 'Private commercial projects focused on architecture and measurable results.',
    },
    solutionLabel: 'Architecture & Implementation',
    keyMetricsLabel: 'Key Metrics',
    gameItems: [
      {
        id: 'neon-sling',
        code: 'GAME 01',
        statusBadge: 'Public · Playable WebGL',
        contextBadge: 'Unity 6 · Mobile 9:16',
        title: 'Neon Sling — 2D Hybrid-Casual Arcade Launcher',
        tags: [
          'Unity 6',
          'C#',
          'URP 2D',
          'WebGL',
          'Object Pooling',
          'NUnit',
          'AI-Assisted Workflow',
        ],
        description:
          '2D hybrid-casual arcade launcher built with a pure C# core, zero-GC object pooling, upgrade meta loop, and automated pre-build validation.',
        highlights: [
          {
            title: 'Pure C# Core & FSM Architecture:',
            detail:
              'Decoupled 1-way assemblies (Game.Core with noEngineReferences: true ← Game.Runtime ← Game.Editor), driving a 3-state FSM (Aiming → Flying → ResultUpgrade) and data-driven ScriptableObject balance.',
          },
          {
            title: 'Zero-GC Flight & Mobile 9:16 Feel:',
            detail:
              'Prewarmed UnityEngine.Pool.ObjectPool<T> for all runtime obstacles/pickups with custom Ground Settle Box2D physics, SafeAreaFitter, dynamic skin trails, and procedural SFX for smooth WebGL mobile play.',
          },
          {
            title: 'Hybrid-Casual Meta & Ads Loop:',
            detail:
              'Built 4 exponential upgrade tracks (Power, Bounce, Boost, Income), an 8-skin shop (Balls & Slings), and simulated IAdsService / IAnalyticsService flows (x2 run coins & ad-unlock skins).',
          },
          {
            title: 'AI-Assisted Workflow & Self-Verification:',
            detail:
              'Enforced architecture rules via AGENTS.md + CODEMAP.md and custom Editor Tools (ScenePatcher, UI/asset generators), backed by NUnit EditMode/PlayMode tests and an automated Pre-Build Validator.',
          },
        ],
        metrics: [
          { value: '3-State FSM', label: 'Pure C# Core' },
          { value: 'Zero-GC', label: 'Prewarmed Pools' },
          { value: 'WebGL', label: 'Playable 9:16 Build' },
        ],
        playUrl: 'https://khackhoan123.itch.io/neonsling',
        playLabel: 'Play Prototype',
        repoUrl: 'https://github.com/khackhoan123/NeonSling',
        repoLabel: 'View Repository',
        diagram: {
          title: 'Architecture & Core Loop Diagram',
          subtitle: '1-Way C# Assemblies, 3-State FSM, Zero-GC ObjectPool & QA Gate',
          imageSrc: '/diagrams/neon-sling-architecture.svg',
          imageAlt:
            'Neon Sling Unity 6 Architecture and Core Loop diagram showing Game.Core pure C# FSM, Game.Runtime zero-GC loop, and Game.Editor AI QA pipeline',
        },
      },
      {
        id: 'casual-rpg-prototype',
        code: 'GAME 02',
        statusBadge: 'Private · In Development',
        contextBadge: 'Unity 2D + .NET 8 Backend',
        isPrivate: true,
        title: '2D Casual RPG Prototype',
        tags: ['Unity 2D', 'C#', '.NET 8', 'SignalR', 'PostgreSQL', 'AI-Assisted Workflow'],
        description:
          '2D casual RPG prototype pairing responsive Unity 2D gameplay mechanics with a server-authoritative .NET 8 and SignalR economy backend.',
        highlights: [
          {
            title: 'Core Gameplay Systems:',
            detail:
              'Implemented modular Finite State Machine (FSM) and responsive hold-and-release input mechanics in Unity 2D & C#.',
          },
          {
            title: 'Server-Authoritative Economy:',
            detail:
              'Architected real-time client-server sync with .NET 8, SignalR, and PostgreSQL to validate progression and prevent client-side tampering.',
          },
          {
            title: 'Verification & Rapid Iteration:',
            detail:
              'Accelerated prototyping with AI coding workflows validated by 15 automated unit tests covering core state and economy edge cases.',
          },
        ],
        metrics: [
          { value: 'Unity 2D', label: 'Modular FSM' },
          { value: 'SignalR', label: 'Authoritative Sync' },
          { value: '15 Tests', label: 'State & Economy' },
        ],
        privateNote: 'Private repository · Gameplay details confidential',
      },
    ],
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
          'React 19 / React Native',
          'Gemini API',
          'Hybrid Search',
          'RAG',
          'Evals',
          'STOMP WebSocket',
          'Spring Retry',
          'SQL Server 2022',
          'Docker',
        ],
        description:
          'Multi-role rental platform with 248 RESTful APIs (47 Controllers, 52 Entities), Hybrid Search, controlled RAG scoring, and 27/27 AI Evals.',
        highlights: [
          {
            title: 'Multi-Tier AI Routing & Resilience:',
            detail:
              'Decoupled @Async indexing, externalized AiModelRouter (Gemini 3.8 Flash reasoning / 3.5 Flash Lite fast), @Retryable (3x exponential backoff), @Recover backup failover, and deterministic SQL fallbackSearch.',
          },
          {
            title: 'Cross-Domain Dual-Vector Hybrid Search:',
            detail:
              'In-memory 70% image / 30% text Cosine Similarity (> 0.5 threshold, top-30 cap) with VLM feature extraction matching 2D anime references to real costumes.',
          },
          {
            title: 'Code-Enforced 50/50 Controlled RAG & HITL:',
            detail:
              'Weekly @Scheduled synthesis writes to PENDING_DYNAMIC_POSE_RULES gated by Admin approve/reject endpoints against Data Poisoning, plus Java-enforced 50/50 score clamping (clampedWcs + clampedCommunity).',
          },
          {
            title: 'AI Defense in Depth & Atomic Billing:',
            detail:
              'XML <untrusted_user_data> input isolation (PromptGuardrailUtil), native Gemini responseSchema structured outputs, and race-condition-free atomic SQL UPDATE token billing (deductTokensSafe).',
          },
          {
            title: 'Quantitative Verification:',
            detail:
              '26 offline JUnit 5 tests (100% pass) plus a 27-case live AI Evals suite (evals/eval_report.md) scoring 10/10 EN/VI Prompt Injection block rate, 8/8 JSON Schema compliance, and 9/9 Moderation accuracy.',
          },
        ],
        metrics: [
          { value: '248 APIs', label: '47 Controllers · 52 Entities' },
          { value: '27/27 Evals', label: '100% Injection, Schema & Mod' },
          { value: '8 RBAC Roles', label: '26 JUnit Tests · FSoft Passed' },
        ],
        repoUrl: 'https://github.com/khackhoan123/cosmate',
        repoLabel: 'View Repository',
        mediaSlots: [
          {
            title: 'Architecture Diagram',
            subtitle: 'System flow & Spring Async + Gemini AI pipeline',
            imageSrc: '/diagrams/cosmate-ai-architecture.svg',
            imageAlt: 'CosMate Applied AI System Architecture diagram showing 3 trust zones, 9 components, and 12 data flows',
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
          'Cinema booking system with 50+ RESTful APIs, SignalR real-time seat locking, and VNPAY checkout.',
        highlights: [
          {
            title: 'SignalR Realtime:',
            detail: 'Locked seats under 100ms to prevent concurrent double-bookings.',
          },
          {
            title: '50+ RESTful APIs:',
            detail: 'Built modular .NET Core endpoints with Repository & Unit of Work.',
          },
          {
            title: 'VNPAY Integration:',
            detail: 'Handled checkout, automated refunds, and IPN webhook verification.',
          },
          {
            title: 'Theater Operations:',
            detail: 'Managed showtime schedules, seat tiers, and dynamic pricing.',
          },
        ],
        metrics: [
          { value: '50+ APIs', label: '.NET Core Web API' },
          { value: '< 100ms', label: 'SignalR Realtime' },
          { value: 'Passed', label: 'Internship Evaluation' },
        ],
        repoUrl: 'https://github.com/khackhoan123/cinema-management-system',
        repoLabel: 'View Repository',
      },
    ],
    enterpriseItems: [
      {
        id: 'pickcourt',
        code: 'CASE STUDY 01',
        ndaBadge: 'Enterprise · NDA',
        domainBadge: 'Sports Court Booking',
        title: 'PickCourt Platform — Multi-Tenant Court Booking & Operations',
        tags: ['.NET 8', 'ABP Framework', 'Next.js', 'React Native', 'xUnit', 'GitHub PR Reviews', 'Taiga'],
        problemLabel: 'Business Problem',
        problem:
          'Operators needed multi-tenant booking rules for conflicts, pricing, and cancellations without regressions.',
        roleLabel: 'My Role',
        role: 'Built production features across .NET 8, Next.js, and React Native with 500+ automated tests and daily GitHub PR / Taiga reviews.',
        solutionLabel: 'Technical Solution',
        solution:
          'Implemented modular .NET 8 & ABP DDD services, Next.js & React Native client flows, and automated conflict tests.',
        impactLabel: 'Measurable Impact',
        impact:
          '500+ automated tests (xUnit & UI validation) caught edge cases early and stabilized releases.',
        metrics: [
          { value: '500+', label: 'Automated Tests' },
          { value: 'PR + Taiga', label: 'Daily QA Workflow' },
          { value: 'NDA', label: 'Private Enterprise' },
        ],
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
          'Fresh-goods fulfillment lacked standardized inbound/outbound workflows and clear test scenarios.',
        roleLabel: 'My Role',
        role: 'Team Leader & BA translating operations into workflows, test scenarios, and acceptance criteria.',
        solutionLabel: 'Technical Solution',
        solution:
          'Designed ERD schemas and ABP DDD services for Lot/Batch Inventory Tracking and Role-Based Workflows across warehouse checkpoints.',
        impactLabel: 'Measurable Impact',
        impact:
          'Aligned a 5-member team from day one, eliminating scope ambiguity and rework.',
        metrics: [
          { value: '5-Member', label: 'Team Led' },
          { value: 'BA + QA', label: 'Workflows & Criteria' },
          { value: 'NDA', label: 'Private Enterprise' },
        ],
      },
    ],
  },
  experience: {
    eyebrow: 'Career & Education',
    title: 'Experience & Education',
    subtitle: 'Engineering internships, automated QA, team leadership, and degree background.',
    milestones: [
      {
        period: '09/2026 – 12/2026',
        title: 'Software Engineering Intern',
        organization: 'LAZTAR (PickCourt Platform & FreshLink Mini-WMS)',
        description:
          'Operated in Agile/Scrum sprints: built PickCourt features (.NET 8, Next.js, React Native) with 500+ xUnit/UI tests, reviewed PRs in Taiga, and led a 5-member FreshLink Mini-WMS team as BA.',
      },
      {
        period: 'Dec 2024 – Apr 2025 & Jan 2026 – Jul 2026',
        title: 'Software Engineering Trainee / Intern',
        organization: 'FPT Software Academy',
        description:
          'Delivered responsive React/TypeScript UIs and Spring Boot / ASP.NET Core APIs under Agile/Scrum workflows with consistent loading, validation, and error states.',
      },
      {
        period: '2022 – 2026',
        title: 'Bachelor of Software Engineering',
        organization: 'FPT University — Korean BrSE Track',
        description:
          'Completed Software Engineering degree covering algorithms, OOP, design patterns, and Korean Bridge SE coursework.',
        honors: [
          {
            medal: 'gold',
            text: 'Bebras Computational Thinking — High Distinction',
          },
          {
            medal: 'silver',
            text: '2nd Prize — District Math Olympiad',
          },
          {
            medal: 'bronze',
            text: '3rd Prize — City Math Olympiad',
          },
        ],
      },
    ],
    languages: {
      title: 'Languages',
      description: 'Technical communication in English and intermediate Korean.',
      items: [
        {
          name: 'English',
          badge: 'Professional Working Proficiency',
          description: 'Clear written documentation, RFC/API reading, and PR reviews.',
        },
        {
          name: 'Korean',
          badge: 'TOPIK Level 3 (Intermediate)',
          description: 'Intermediate conversation, SRS reading, and BrSE track foundation.',
        },
      ],
      readyBanner:
        'Open to Full-Stack, Applied AI & Game (Unity) roles in Ho Chi Minh City (UTC+7) & Remote.',
    },
  },
  footer: {
    eyebrow: 'Contact',
    title: 'Get in Touch',
    subtitle:
      'Available for Full-Stack, Applied AI & Game Engineering roles.',
    copyEmailBtn: 'takhackhoan@gmail.com',
    sendEmailBtn: 'Send Email',
    emailLabel: 'EMAIL',
    emailHint: 'Click to copy',
    emailCopiedHint: 'Copied to clipboard',
    phoneLabel: 'PHONE // ZALO',
    phoneHint: 'Click to copy',
    phoneCopiedHint: 'Phone number copied',
    locationLabel: 'LOCATION',
    locationValue: 'Ho Chi Minh City, Vietnam (UTC+7)',
    locationSub: 'On-site, Hybrid & Remote',
    githubLabel: 'GITHUB',
    githubSub: 'Repositories & Source Code',
    copyright: '© 2026 Ta Khac Khoan. Built with Next.js, TypeScript, and Tailwind CSS.',
    backToTop: 'Back to top',
  },
  commandPalette: {
    title: 'Command Palette',
    placeholder: 'Type a command or search...',
    emptyState: 'No matching commands.',
    closeLabel: 'Close command palette',
    groups: {
      navigation: 'Navigate',
      projects: 'Filter Projects',
      actions: 'Actions',
    },
    actions: {
      goAbout: 'About',
      goSkills: 'Skills',
      goProjects: 'Projects',
      goExperience: 'Experience & Education',
      filterAll: 'All Projects',
      filterGame: 'Game / Unity Projects',
      filterPublic: 'Public Projects (FSoft)',
      filterEnterprise: 'Enterprise (NDA)',
      toggleLanguage: 'Switch Language',
      toggleTheme: 'Toggle Light / Dark Theme',
      copyEmail: 'Copy Email',
    },
  },
};
