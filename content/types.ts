export type Locale = "tr" | "en";

export type NavItem = {
  label: string;
  href: string;
};

export type ProjectTone = "gold" | "sand" | "warm" | "red" | "technical";
export type ProjectLayout = "large" | "small" | "standard";

export type SiteContent = {
  locale: Locale;
  languageName: string;
  brand: string;
  header: {
    nav: NavItem[];
    menuLabel: string;
  };
  languageSwitcher: {
    label: string;
  };
  themeToggle: {
    lightLabel: string;
    darkLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryButton: NavItem;
    secondaryButton: NavItem;
    visual: {
      eyebrow: string;
      title: string;
      apps: Array<{
        name: string;
        logoSrc: string;
      }>;
      stats: Array<{
        value: string;
        label: string;
        accent?: boolean;
      }>;
    };
  };
  about: {
    label: string;
    title: string;
    paragraphs: string[];
    features: Array<{
      title: string;
      description: string;
    }>;
  };
  projectsSection: {
    label: string;
    title: string;
    description: string;
    privacyLabel: string;
  };
  projects: Array<{
    title: string;
    category: string;
    description: string;
    tone: ProjectTone;
    layout?: ProjectLayout;
    logoSrc?: string;
    featureSrc?: string;
    downloads?: string;
    privacyUrl?: string;
    playStoreUrl?: string;
    appStoreUrl?: string;
  }>;
  moreApps: {
    title: string;
    items: Array<{
      title: string;
      note: string;
      logoSrc?: string;
    }>;
  };
  engineering: {
    label: string;
    title: string;
    description: string;
    items: Array<{
      title: string;
      category: string;
      description: string;
      logoSrc?: string;
      links?: NavItem[];
    }>;
    storeLink: NavItem;
  };
  process: {
    label: string;
    title: string;
    description: string;
    steps: Array<{
      step: string;
      title: string;
      description: string;
    }>;
  };
  founders: {
    label: string;
    title: string;
    people: Array<{
      name: string;
      role: string;
      linkedinUrl?: string;
    }>;
  };
  contact: {
    label: string;
    title: string;
    description: string;
    links: NavItem[];
  };
  footer: {
    brand: string;
    description: string;
    copyright: string;
  };
};
