import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans min-h-screen flex flex-col">
      {/* Header section with hero content */}
      <section className="py-20">
        <HeroSection />
      </section>

      {/* About me section */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <AboutSection />
        </div>
      </section>

      {/* Skills section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <SkillsSection />
        </div>
      </section>

      {/* Projects section */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <ProjectsSection />
        </div>
      </section>

      {/* Contact section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <ContactSection />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} Kartavya X Dev. All rights reserved.</p>
          
          
        </div>
      </footer>
    </div>
  );
}
