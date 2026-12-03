export type Locale = 'en' | 'vi';

export interface SkillCategory {
  id: 'frontend' | 'backend' | 'testing' | 'devops';
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface ProjectMetric {
  value: string;
  label: string;
  accent?: 'amber' | 'light' | 'emerald';
}

export interface PublicProjectItem {
  id: string;
  code: string;
  evaluationBadge: string;
  contextBadge: string;
  title: string;
  tags: string[];
  description: string;
  highlights: Array<{
    title: string;
    detail: string;
  }>;
  metrics: ProjectMetric[];
  repoUrl: string;
  repoLabel: string;
  archivedNote: string;
  mediaSlots?: Array<{
    title: string;
    subtitle: string;
  }>;
}

export interface EnterpriseCaseStudyItem {
  id: string;
  code: string;
  ndaBadge: string;
  domainBadge: string;
  title: string;
  tags: string[];
  problemLabel: string;
  problem: string;
  roleLabel: string;
  role: string;
  solutionLabel: string;
  solution: string;
  impactLabel: string;
  impact: string;
  metrics: ProjectMetric[];
  diagramSlot: {
    title: string;
    subtitle: string;
  };
}

export interface ExperienceItem {
  period: string;
  title: string;
  organization: string;
  description: string;
  highlight?: boolean;
}

export interface LanguageProficiency {
  name: string;
  badge: string;
  badgeVariant: 'gold' | 'neutral';
  description: string;
}

export interface PortfolioDictionary {
  nav: {
    brandName: string;
    intro: string;
    skills: string;
    projects: string;
    experience: string;
    cvPdf: string;
    cvPdfFallbackTooltip: string;
    toggleLanguageAria: string;
  };
  hero: {
    statusBadge: string;
    name: string;
    role: string;
    summary: string;
    downloadCvBtn: string;
    githubBtn: string;
    emailBtn: string;
    emailCopied: string;
    profileName: string;
    profileRole: string;
    location: string;
    avatarAlt: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: SkillCategory[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      all: string;
      public: string;
      enterprise: string;
    };
    publicHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    enterpriseHeader: {
      badge: string;
      title: string;
      subtitle: string;
    };
    solutionLabel: string;
    keyMetricsLabel: string;
    publicItems: PublicProjectItem[];
    enterpriseItems: EnterpriseCaseStudyItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    milestones: ExperienceItem[];
    languages: {
      title: string;
      description: string;
      items: LanguageProficiency[];
      readyBanner: string;
    };
  };
  footer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    downloadCvBtn: string;
    sendEmailBtn: string;
    emailLabel: string;
    emailHint: string;
    emailCopiedHint: string;
    phoneLabel: string;
    phoneHint: string;
    phoneCopiedHint: string;
    locationLabel: string;
    locationValue: string;
    locationSub: string;
    githubLabel: string;
    githubSub: string;
    copyright: string;
    backToTop: string;
  };
  cvModal: {
    title: string;
    downloadPdfBtn: string;
    downloadPdfFallbackBtn: string;
    printBtn: string;
    closeBtn: string;
    headerName: string;
    headerRole: string;
    headerLocation: string;
    summaryTitle: string;
    summaryText: string;
    skillsTitle: string;
    skillsList: Array<{ label: string; value: string }>;
    projectsTitle: string;
    projectsList: Array<{
      name: string;
      stack: string;
      badge: string;
      bullets: string[];
    }>;
    experienceTitle: string;
    experienceList: Array<{
      organization: string;
      role: string;
      period: string;
    }>;
    languagesTitle: string;
    languagesList: Array<{
      label: string;
      detail: string;
    }>;
    footerNote: string;
    printBtnShort: string;
    downloadPdfShort: string;
  };
}
