import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { EngineeringSection } from "@/components/EngineeringSection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { LanguageProvider } from "@/components/LanguageProvider";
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
        <ContactSection />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
