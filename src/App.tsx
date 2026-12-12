import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { DivisionsSection } from './components/DivisionsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { GovernanceSection } from './components/GovernanceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { CommandPalette } from './components/CommandPalette';
import type { LegalDocKey } from './data/companyData';

export default function App() {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#070709] text-[#F4F4F5] flex flex-col">
      <Navbar onContactClick={() => scrollToSection('contact')} />

      <main className="flex-1">
        <HeroSection
          onExplorePortfolio={() => scrollToSection('portfolio')}
          onContactStudio={() => scrollToSection('contact')}
          onOpenCommandPalette={() => setCommandOpen(true)}
        />
        <PhilosophySection />
        <DivisionsSection />
        <PortfolioSection />
        <GovernanceSection />
        <ContactSection onOpenLegal={setActiveLegalDoc} />
      </main>

      <Footer
        onOpenLegal={setActiveLegalDoc}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      <LegalModal
        docKey={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={scrollToSection}
        onOpenLegal={setActiveLegalDoc}
      />
    </div>
  );
}
