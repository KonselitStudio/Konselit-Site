import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { EngineeringSection } from "@/components/EngineeringSection";
import { FoundersSection } from "@/components/FoundersSection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsSection } from "@/components/ProjectsSection";

export default function Home() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <EngineeringSection />
        <ProcessSection />
        <FoundersSection />
        <ContactSection />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
