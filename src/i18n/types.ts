export type Locale = 'en' | 'vi';

export interface SkillCategory {
  id: 'frontend' | 'backend' | 'testing' | 'devops';
  title: string;
  description: string;
  tags: string[];
}

export interface ProjectMetric {
  value: string;
  label: string;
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
  current?: boolean;
}

export interface LanguageProficiency {
  name: string;
  badge: string;
  description: string;
}

export interface PortfolioDictionary {
  nav: {
    brandName: string;
    intro: string;
    skills: string;
    projects: string;
    experience: string;
    copyEmailBtn: string;
    emailCopied: string;
    copyFailed: string;
    commandBtnLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    toggleLanguageAria: string;
  };
  hero: {
    statusBadge: string;
    name: string;
    role: string;
    summary: string;
    copyEmailBtn: string;
    emailCopied: string;
    copyFailed: string;
    githubBtn: string;
    profileName: string;
    profileRole: string;
    location: string;
    avatarAlt: string;
  };
  skills: {
    eyebrow: string;
    title: string;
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
      subtitle: string;
    };
    enterpriseHeader: {
      badge: string;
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
    copyEmailBtn: string;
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
  commandPalette: {
    title: string;
    placeholder: string;
    emptyState: string;
    closeLabel: string;
    groups: {
      navigation: string;
      projects: string;
      actions: string;
    };
    actions: {
      goAbout: string;
      goSkills: string;
      goProjects: string;
      goExperience: string;
      filterAll: string;
      filterPublic: string;
      filterEnterprise: string;
      toggleLanguage: string;
      copyEmail: string;
    };
  };
}
