export type Locale = "tr" | "en";

export type NavItem = {
  label: string;
  href: string;
};

export type ProjectTone = "gold" | "sand" | "warm" | "red" | "technical";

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
    title: string;
    description: string;
    primaryButton: NavItem;
    secondaryButton: NavItem;
    visual: {
      apps: Array<{
        name: string;
        logoSrc: string;
      }>;
      caption: string;
    };
  };
  projectsSection: {
    title: string;
    description: string;
    privacyLabel: string;
    downloadsLabel: string;
  };
  projects: Array<{
    title: string;
    category: string;
    description: string;
    tone: ProjectTone;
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
  about: {
    title: string;
    paragraphs: string[];
    stats: Array<{
      value: string;
      label: string;
    }>;
    foundersTitle: string;
    founders: Array<{
      name: string;
      role: string;
      linkedinUrl?: string;
    }>;
  };
  engineering: {
    title: string;
    description: string;
    storeLink: NavItem;
    items: Array<{
      title: string;
      category: string;
      description: string;
      logoSrc?: string;
      links?: NavItem[];
    }>;
  };
  contact: {
    title: string;
    description: string;
    email: NavItem;
    links: NavItem[];
  };
  footer: {
    brand: string;
    description: string;
    copyright: string;
  };
};
