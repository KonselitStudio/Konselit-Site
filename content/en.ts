import type { SiteContent } from "@/content/types";

export const enContent: SiteContent = {
  locale: "en",
  languageName: "English",
  brand: "Konselit",
  header: {
    nav: [
      { label: "Home", href: "#anasayfa" },
      { label: "Apps", href: "#projeler" },
      { label: "About", href: "#hakkimizda" },
      { label: "Engineering", href: "#muhendislik" },
      { label: "Contact", href: "#iletisim" },
    ],
    menuLabel: "Open or close menu",
  },
  languageSwitcher: {
    label: "Language",
  },
  themeToggle: {
    lightLabel: "Switch to light theme",
    darkLabel: "Switch to dark theme",
  },
  hero: {
    eyebrow: "Konselit Studio",
    title: "We build mobile apps for gamers.",
    description:
      "Our apps, including VI Base, V Base, FF Base and MCMods, are on Google Play and the App Store. We also build Revit and BIM tools for engineers.",
    primaryButton: { label: "Apps", href: "#projeler" },
    secondaryButton: { label: "Contact", href: "#iletisim" },
    visual: {
      eyebrow: "On the stores",
      title: "Konselit apps",
      apps: [
        { name: "VI Base", logoSrc: "/assets/apps/vibase-logo.webp" },
        { name: "V Base", logoSrc: "/assets/apps/vbase-logo.webp" },
        { name: "FF Base", logoSrc: "/assets/apps/ffbase-logo.webp" },
        { name: "MCMods", logoSrc: "/assets/apps/mcmods-logo.webp" },
        { name: "Fliparrow", logoSrc: "/assets/apps/fliparrow-logo.webp" },
        { name: "V Vehicles 2", logoSrc: "/assets/apps/vv2-logo.webp" },
        { name: "Game Advisor", logoSrc: "/assets/apps/game-advisor-logo.webp" },
        { name: "V Vehicles", logoSrc: "/assets/project-logos/vvehicles.svg" },
      ],
      stats: [
        { value: "8", label: "apps on the stores" },
        { value: "1M+", label: "users reached", accent: true },
      ],
    },
  },
  about: {
    label: "About",
    title: "What does Konselit do?",
    paragraphs: [
      "Konselit Studio is an independent studio building guide, database and puzzle apps for gamers. We take our apps end to end ourselves, from design and multilingual content to store launch and analytics.",
      "Thanks to one founder's background in civil engineering, we bring the same product discipline to engineering tools for Revit and Navisworks.",
    ],
    features: [
      {
        title: "Product-Focused",
        description:
          "We treat every project as a real product, not just a technical task. Usability, sustainability, and cohesion matter to us.",
      },
      {
        title: "Store-Ready",
        description:
          "Store graphics, multilingual listings, privacy pages and release tracking are part of the job. Our apps are localized into up to six languages.",
      },
      {
        title: "Fast and Flexible Development",
        description:
          "We move quickly from idea to application and adapt to changing needs with practical, solid development workflows.",
      },
    ],
  },
  projectsSection: {
    label: "Apps",
    title: "Our apps on the stores.",
    description: "From game guides to puzzle games: all on Google Play, some on the App Store too.",
    privacyLabel: "Privacy",
  },
  projects: [
    {
      title: "VI Base",
      category: "Game Guide",
      description:
        "Map, vehicle, character and news guide for the next open-world game. Multilingual, ad-free, with notifications.",
      tone: "gold",
      logoSrc: "/assets/apps/vibase-logo.webp",
      featureSrc: "/assets/apps/vibase-feature.webp",
      downloads: "10K+",
      privacyUrl: "https://konselitstudio.github.io/VI-BASE-Privacy-Policy/",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.konselit.vibase",
      appStoreUrl: "https://apps.apple.com/us/app/vi-base/id6793246050",
    },
    {
      title: "V Base",
      category: "Game Guide",
      description:
        "A complete companion with about 640 vehicles, a garage tracker, missions and cheat codes. In six languages.",
      tone: "gold",
      logoSrc: "/assets/apps/vbase-logo.webp",
      featureSrc: "/assets/apps/vbase-feature.webp",
      downloads: "5K+",
      privacyUrl: "https://github.com/KonselitStudio/v-base-privacy-policy",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.konselit.vbase",
    },
    {
      title: "FF Base",
      category: "Game Guide",
      description:
        "Character, pet and weapon database, combo builder and a live events feed. Works offline too.",
      tone: "warm",
      logoSrc: "/assets/apps/ffbase-logo.webp",
      featureSrc: "/assets/apps/ffbase-feature.webp",
      downloads: "1K+",
      privacyUrl: "https://konselitstudio.github.io/ff-base-legal/",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.konselit.ffbase",
      appStoreUrl: "https://apps.apple.com/us/app/ff-base-guide-for-free-fire/id6802702722",
    },
    {
      title: "MCMods",
      category: "Mod Catalog",
      description: "A free, ad-free catalog of more than 75,000 mods and add-ons for Pocket Edition.",
      tone: "technical",
      logoSrc: "/assets/apps/mcmods-logo.webp",
      featureSrc: "/assets/apps/mcmods-feature.webp",
      downloads: "1K+",
      privacyUrl: "https://konselitstudio.github.io/mcmods-privacy/",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.konselit.mcmods",
    },
    {
      title: "Fliparrow",
      category: "Puzzle Game",
      description: "An original puzzle game where arrows flip when another arrow passes by. Our first released game.",
      tone: "red",
      logoSrc: "/assets/apps/fliparrow-logo.webp",
      featureSrc: "/assets/apps/fliparrow-feature.webp",
      downloads: "New",
      privacyUrl: "https://konselitstudio.github.io/fliparrow-privacy/",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.konselit.fliparrow",
    },
    {
      title: "V Vehicles 2",
      category: "Garage Tracker",
      description:
        "The next-generation V Vehicles experience, built around the V Garage update and 119 garages, to manage a vehicle collection offline.",
      tone: "sand",
      logoSrc: "/assets/apps/vv2-logo.webp",
      featureSrc: "/assets/apps/vv2-feature.webp",
      downloads: "1K+",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.siorre.gta2",
    },
    {
      title: "V Vehicles",
      category: "Vehicle Catalog",
      description: "The first app in the series. Reaching 1M+ downloads over time, it became one of our best-known projects.",
      tone: "gold",
      logoSrc: "/assets/project-logos/vvehicles.svg",
      downloads: "1M+",
      appStoreUrl: "https://apps.apple.com/us/app/v-vehicles/id6737740399",
    },
    {
      title: "Game Advisor",
      category: "Game Discovery",
      description: "A mobile app that brings game discovery, a library and news together in a clean interface.",
      tone: "sand",
      logoSrc: "/assets/apps/game-advisor-logo.webp",
      downloads: "100+",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.siorre.gameadvisor",
    },
  ],
  moreApps: {
    title: "Coming up and earlier apps",
    items: [
      { title: "Rotate Rings Pop", note: "Coming soon", logoSrc: "/assets/apps/rotate-rings-logo.webp" },
      { title: "Blokova", note: "In development", logoSrc: "/assets/apps/blokova-logo.webp" },
      { title: "Wally AI", note: "Wallpapers", logoSrc: "/assets/project-logos/wally-ai.svg" },
      { title: "LoL Champion Tracker", note: "Champion tracking", logoSrc: "/assets/project-logos/lol-champion-tracker.svg" },
      { title: "PUBG Stats App", note: "Stats tracking", logoSrc: "/assets/project-logos/pubg-stats-app.svg" },
    ],
  },
  engineering: {
    label: "Engineering",
    title: "We also build tools for civil engineering.",
    description:
      "Add-ins for Revit, Navisworks and AutoCAD that speed up repetitive work such as quantity takeoff, formwork and 4D planning.",
    storeLink: { label: "Our add-ins on the Autodesk App Store", href: "https://marketplace.autodesk.com/publisher-profile?id=U3X5TQW7GU6V2SFV" },
    items: [
      {
        title: "BIMQuantityGrid",
        category: "Revit add-in",
        description:
          "Quantity takeoff, materials, room finishes and BOQ inside Revit, with live quantities as the model changes and Excel export.",
        logoSrc: "/assets/apps/bimquantitygrid-logo.webp",
        links: [
          { label: "Autodesk App Store", href: "https://marketplace.autodesk.com/apps/514338d0-6c62-4209-a606-a36373541260" },
          { label: "Documentation", href: "https://github.com/KonselitStudio/BIMQuantityGrid-Docs" },
        ],
      },
      {
        title: "Navisworks 4D AutoMapper",
        category: "Navisworks add-in",
        description: "Maps Primavera / TimeLiner tasks to model elements and builds level-based 4D simulations.",
        logoSrc: "/assets/apps/4d-automapper-logo.webp",
        links: [
          { label: "Autodesk App Store", href: "https://marketplace.autodesk.com/apps/0e5c2338-55f5-4e36-9149-6cde39d24f6a" },
          { label: "Privacy", href: "https://konselitstudio.github.io/4d-automapper-privacy/" },
        ],
      },
      {
        title: "Formwork Grid",
        category: "Revit add-in · coming soon",
        logoSrc: "/assets/apps/formworkgrid-logo.png",
        description: "A free add-in that measures the formwork area of cast-in-place concrete by level, element and type.",
      },
      {
        title: "MCP–Revit",
        category: "BIM / AI",
        description:
          "An auditable bridge between natural language and a live Revit model. Presented as a paper at IPCMC 2026.",
      },
      {
        title: "MCP–AutoCAD",
        category: "CAD / AI",
        description: "Reads live AutoCAD plans and extracts walls, openings and rooms without changing the drawing.",
      },
      {
        title: "AutoCAD C# Plugin",
        category: "AutoCAD add-in",
        description: "Generates mass diagrams, cross sections and similar technical drawings from user inputs.",
      },
      {
        title: "BlackRed Elevations",
        category: "Mobile app",
        description: "Makes profile and elevation work in road and railway projects more practical.",
        logoSrc: "/assets/project-logos/blackred-elevations.svg",
      },
      {
        title: "YTÜ Concrete Canoe Website",
        category: "Website",
        description: "A manageable website for the YTÜ Concrete Canoe team.",
      },
    ],
  },
  process: {
    label: "Approach",
    title: "How do we work?",
    description:
      "We keep the process clear, productive, and sustainable. At every step, we consider real-world use and the long-term structure of the product.",
    steps: [
      {
        step: "01",
        title: "Idea",
        description:
          "Every project starts with understanding the need and the purpose. We clarify why it should exist before deciding what to build.",
      },
      {
        step: "02",
        title: "Design",
        description:
          "We think about structure, visual direction, and usability together. The goal is a simple, clear, and strong interface language.",
      },
      {
        step: "03",
        title: "Development",
        description:
          "As we turn design into a working product, we balance speed, flexibility, and technical reliability.",
      },
      {
        step: "04",
        title: "Launch and Improve",
        description:
          "The process does not end at launch. We strengthen the product through feedback and continue improving it when needed.",
      },
    ],
  },
  founders: {
    label: "Founders",
    title: "Founders",
    people: [
      { name: "Ahmet Said Acer", role: "Co-Founder · Civil Engineer", linkedinUrl: "https://www.linkedin.com/in/ahmet-said-acer-610659229" },
      { name: "Ahmet Enes Gümüş", role: "Co-Founder · Computer Engineer", linkedinUrl: "https://www.linkedin.com/in/ahmet-enes-g%C3%BCm%C3%BC%C5%9F-a34045379" },
    ],
  },
  contact: {
    label: "Contact",
    title: "If you want to build something new, let’s talk.",
    description:
      "If you have an idea, a product you want to develop, or a project we can shape together, you can reach out to us.",
    links: [
      { label: "konselit@gmail.com", href: "mailto:konselit@gmail.com" },
      { label: "Google Play", href: "https://play.google.com/store/apps/dev?id=7127955770522139712" },
      { label: "App Store", href: "https://apps.apple.com/us/developer/ahmet-enes-gumus/id1777687976" },
      { label: "Autodesk", href: "https://marketplace.autodesk.com/publisher-profile?id=U3X5TQW7GU6V2SFV" },
      { label: "GitHub", href: "https://github.com/KonselitStudio" },
    ],
  },
  footer: {
    brand: "Konselit",
    description: "Mobile apps for gamers, BIM tools for engineers.",
    copyright: "© 2026 Konselit Studio. All rights reserved.",
  },
};
