import type { SiteContent } from "@/content/types";

export const trContent: SiteContent = {
  locale: "tr",
  languageName: "Türkçe",
  brand: "Konselit",
  header: {
    nav: [
      { label: "Ana Sayfa", href: "#anasayfa" },
      { label: "Uygulamalar", href: "#projeler" },
      { label: "Hakkımızda", href: "#hakkimizda" },
      { label: "Mühendislik", href: "#muhendislik" },
      { label: "İletişim", href: "#iletisim" },
    ],
    menuLabel: "Menüyü aç veya kapat",
  },
  languageSwitcher: {
    label: "Dil seçimi",
  },
  themeToggle: {
    lightLabel: "Açık temaya geç",
    darkLabel: "Koyu temaya geç",
  },
  hero: {
    eyebrow: "Konselit Studio",
    title: "Oyuncular için mobil uygulamalar geliştiriyoruz.",
    description:
      "VI Base, V Base, FF Base ve MCMods gibi uygulamalarımız Google Play ve App Store'da. Yanında mühendisler için Revit ve BIM araçları da üretiyoruz.",
    primaryButton: { label: "Uygulamalar", href: "#projeler" },
    secondaryButton: { label: "İletişim", href: "#iletisim" },
    visual: {
      eyebrow: "Mağazada",
      title: "Konselit uygulamaları",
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
        { value: "8", label: "mağazada uygulama" },
        { value: "1M+", label: "ulaşılan kullanıcı", accent: true },
      ],
    },
  },
  about: {
    label: "Hakkımızda",
    title: "Konselit ne yapar?",
    paragraphs: [
      "Konselit Studio, oyuncular için rehber, veri tabanı ve bulmaca uygulamaları geliştiren bağımsız bir stüdyodur. Uygulamalarımızı tasarımdan mağaza yayınına, çok dilli içerikten analitiğe kadar uçtan uca kendimiz üretiriz.",
      "Kurucularımızdan birinin inşaat mühendisliği geçmişi sayesinde, aynı ürün disipliniyle Revit ve Navisworks için mühendislik araçları da geliştiriyoruz.",
    ],
    features: [
      {
        title: "Ürün Odaklı",
        description:
          "Her projeye yalnızca teknik bir iş olarak değil, gerçek bir ürün yaklaşımıyla bakarız. Kullanım, sürdürülebilirlik ve bütünlük bizim için önemlidir.",
      },
      {
        title: "Mağazaya Hazır",
        description:
          "Mağaza görselleri, çok dilli metinler, gizlilik sayfaları ve sürüm takibi işin parçası. Uygulamalarımız altı dile kadar yerelleştirilir.",
      },
      {
        title: "Hızlı ve Esnek Geliştirme",
        description:
          "Fikirden uygulamaya giden süreçte hızlı hareket eder, ihtiyaçlara göre esnek çözümler üretiriz. Geliştirme sürecini pratik ama sağlam bir yapıda ilerletiriz.",
      },
    ],
  },
  projectsSection: {
    label: "Uygulamalar",
    title: "Mağazada yayındaki uygulamalarımız.",
    description:
      "Oyun rehberlerinden bulmaca oyunlarına; hepsi Google Play'de, bir kısmı App Store'da da var.",
    privacyLabel: "Gizlilik",
  },
  projects: [
    {
      title: "VI Base",
      category: "Oyun Rehberi",
      description:
        "Yeni nesil açık dünya oyunu için harita, araç, karakter ve haber rehberi. Çok dilli, reklamsız ve bildirim destekli.",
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
      category: "Oyun Rehberi",
      description:
        "Yaklaşık 640 araç, garaj takibi, görevler ve hile kodlarıyla kapsamlı bir yardımcı uygulama. Altı dilde.",
      tone: "gold",
      logoSrc: "/assets/apps/vbase-logo.webp",
      featureSrc: "/assets/apps/vbase-feature.webp",
      downloads: "5K+",
      privacyUrl: "https://github.com/KonselitStudio/v-base-privacy-policy",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.konselit.vbase",
    },
    {
      title: "FF Base",
      category: "Oyun Rehberi",
      description:
        "Karakter, evcil hayvan ve silah veri tabanı, kombinasyon oluşturucu ve güncel etkinlik akışı. Çevrimdışı da çalışır.",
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
      category: "Mod Kataloğu",
      description: "Pocket Edition için 75.000'den fazla mod ve eklentiyi ücretsiz ve reklamsız sunan katalog.",
      tone: "technical",
      logoSrc: "/assets/apps/mcmods-logo.webp",
      featureSrc: "/assets/apps/mcmods-feature.webp",
      downloads: "1K+",
      privacyUrl: "https://konselitstudio.github.io/mcmods-privacy/",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.konselit.mcmods",
    },
    {
      title: "Fliparrow",
      category: "Bulmaca Oyunu",
      description:
        "Yanından ok geçince ters dönen oklarla özgün bir bulmaca oyunu. Yeni yayınlanan ilk oyunumuz.",
      tone: "red",
      logoSrc: "/assets/apps/fliparrow-logo.webp",
      featureSrc: "/assets/apps/fliparrow-feature.webp",
      downloads: "Yeni",
      privacyUrl: "https://konselitstudio.github.io/fliparrow-privacy/",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.konselit.fliparrow",
    },
    {
      title: "V Vehicles 2",
      category: "Garaj Takibi",
      description:
        "V Garage güncellemesi ve 119 garaj desteğiyle araç koleksiyonunu düzenli ve çevrimdışı yönetmek için geliştirilen yeni nesil V Vehicles deneyimi.",
      tone: "sand",
      logoSrc: "/assets/apps/vv2-logo.webp",
      featureSrc: "/assets/apps/vv2-feature.webp",
      downloads: "1K+",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.siorre.gta2",
    },
    {
      title: "V Vehicles",
      category: "Araç Kataloğu",
      description:
        "Serinin ilk uygulaması. Zamanla 1M+ indirmeye ulaşarak en bilinen işlerimizden biri oldu.",
      tone: "gold",
      logoSrc: "/assets/project-logos/vvehicles.svg",
      downloads: "1M+",
      appStoreUrl: "https://apps.apple.com/us/app/v-vehicles/id6737740399",
    },
    {
      title: "Game Advisor",
      category: "Oyun Keşfi",
      description: "Oyun keşfi, kütüphane ve haberleri sade bir arayüzde bir araya getiren mobil uygulama.",
      tone: "sand",
      logoSrc: "/assets/apps/game-advisor-logo.webp",
      downloads: "100+",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.siorre.gameadvisor",
    },
  ],
  moreApps: {
    title: "Yolda ve önceki uygulamalar",
    items: [
      { title: "Rotate Rings Pop", note: "Yakında", logoSrc: "/assets/apps/rotate-rings-logo.webp" },
      { title: "Blokova", note: "Yapımda", logoSrc: "/assets/apps/blokova-logo.webp" },
      { title: "Wally AI", note: "Duvar kâğıtları", logoSrc: "/assets/project-logos/wally-ai.svg" },
      { title: "LoL Champion Tracker", note: "Şampiyon takibi", logoSrc: "/assets/project-logos/lol-champion-tracker.svg" },
      { title: "PUBG Stats App", note: "İstatistik takibi", logoSrc: "/assets/project-logos/pubg-stats-app.svg" },
    ],
  },
  engineering: {
    label: "Mühendislik",
    title: "İnşaat mühendisliği için de araç geliştiriyoruz.",
    description:
      "Revit, Navisworks ve AutoCAD içinde çalışan eklentiler; metraj, kalıp ve 4D planlama gibi tekrar eden işleri hızlandırır.",
    storeLink: { label: "Autodesk App Store'daki eklentilerimiz", href: "https://marketplace.autodesk.com/publisher-profile?id=U3X5TQW7GU6V2SFV" },
    items: [
      {
        title: "BIMQuantityGrid",
        category: "Revit eklentisi",
        description:
          "Revit içinde metraj, malzeme, oda kaplamaları ve BOQ; model değiştikçe canlı miktarlar ve Excel çıktısı.",
        logoSrc: "/assets/apps/bimquantitygrid-logo.webp",
        links: [
          { label: "Autodesk App Store", href: "https://marketplace.autodesk.com/apps/514338d0-6c62-4209-a606-a36373541260" },
          { label: "Dokümantasyon", href: "https://github.com/KonselitStudio/BIMQuantityGrid-Docs" },
        ],
      },
      {
        title: "Navisworks 4D AutoMapper",
        category: "Navisworks eklentisi",
        description: "Primavera / TimeLiner görevlerini model elemanlarına eşleyip kat bazlı 4D simülasyon kurar.",
        logoSrc: "/assets/apps/4d-automapper-logo.webp",
        links: [
          { label: "Autodesk App Store", href: "https://marketplace.autodesk.com/apps/0e5c2338-55f5-4e36-9149-6cde39d24f6a" },
          { label: "Gizlilik", href: "https://konselitstudio.github.io/4d-automapper-privacy/" },
        ],
      },
      {
        title: "Formwork Grid",
        category: "Revit eklentisi · yakında",
        logoSrc: "/assets/apps/formworkgrid-logo.png",
        description: "Yerinde dökme betonun kalıp alanını kat, eleman ve tipe göre ölçen ücretsiz eklenti.",
      },
      {
        title: "MCP–Revit",
        category: "BIM / Yapay zekâ",
        description:
          "Doğal dil ile canlı Revit modeli arasında denetlenebilir bir köprü. IPCMC 2026'da bildiri olarak sunuldu.",
      },
      {
        title: "MCP–AutoCAD",
        category: "CAD / Yapay zekâ",
        description: "Canlı AutoCAD planlarını okuyup duvar, açıklık ve odaları çizimi değiştirmeden çıkaran sistem.",
      },
      {
        title: "AutoCAD C# Plugin",
        category: "AutoCAD eklentisi",
        description: "Kütle diyagramı, enkesit ve benzeri teknik çizimleri kullanıcı girdilerinden üretir.",
      },
      {
        title: "BlackRed Elevations",
        category: "Mobil uygulama",
        description: "Karayolu ve demiryolu projelerinde profil ve kot işlemlerini pratikleştiren uygulama.",
        logoSrc: "/assets/project-logos/blackred-elevations.svg",
      },
      {
        title: "YTÜ Beton Kano Website",
        category: "Web sitesi",
        description: "YTÜ Beton Kano takımı için yönetilebilir web sitesi.",
      },
    ],
  },
  process: {
    label: "Yaklaşım",
    title: "Nasıl çalışıyoruz?",
    description:
      "Süreci net, üretken ve sürdürülebilir tutarız. Her adımda ürünün gerçek kullanımını ve uzun vadeli yapısını düşünürüz.",
    steps: [
      {
        step: "01",
        title: "Fikir",
        description:
          "Her proje, ihtiyacı ve amacı doğru anlamakla başlar. Önce ne yapılacağını değil, neden yapılacağını netleştiririz.",
      },
      {
        step: "02",
        title: "Tasarım",
        description:
          "Yapının görünümünü ve kullanım deneyimini birlikte düşünürüz. Sade, anlaşılır ve güçlü bir arayüz dili kurmayı hedefleriz.",
      },
      {
        step: "03",
        title: "Geliştirme",
        description:
          "Tasarımı çalışan bir ürüne dönüştürürken hız, esneklik ve sağlamlık arasında doğru dengeyi kurarız.",
      },
      {
        step: "04",
        title: "Yayın ve İyileştirme",
        description:
          "Ürün yayına çıktıktan sonra da süreci bitmiş saymayız. Geri bildirimlerle yapıyı güçlendirir, gerektiğinde geliştirmeye devam ederiz.",
      },
    ],
  },
  founders: {
    label: "Kurucular",
    title: "Kurucular",
    people: [
      { name: "Ahmet Said Acer", role: "Co-Founder · İnşaat Mühendisi", linkedinUrl: "https://www.linkedin.com/in/ahmet-said-acer-610659229" },
      { name: "Ahmet Enes Gümüş", role: "Co-Founder · Bilgisayar Mühendisi", linkedinUrl: "https://www.linkedin.com/in/ahmet-enes-g%C3%BCm%C3%BC%C5%9F-a34045379" },
    ],
  },
  contact: {
    label: "İletişim",
    title: "Yeni bir şey üretmek istiyorsanız, konuşalım.",
    description:
      "Üzerinde çalıştığınız bir fikir, geliştirmek istediğiniz bir ürün ya da birlikte şekillendirebileceğimiz bir proje varsa bize ulaşabilirsiniz.",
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
    description: "Oyuncular için mobil uygulamalar, mühendisler için BIM araçları.",
    copyright: "© 2026 Konselit Studio. Tüm hakları saklıdır.",
  },
};
