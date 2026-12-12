import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { DivisionsSection } from './components/DivisionsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { GovernanceSection } from './components/GovernanceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import type { LegalDocKey } from './data/companyData';

export default function App() {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] flex flex-col">
      <Navbar onContactClick={() => scrollToSection('contact')} />

      <main className="flex-1">
        <HeroSection
          onExplorePortfolio={() => scrollToSection('portfolio')}
          onContactStudio={() => scrollToSection('contact')}
        />
        <PhilosophySection />
        <DivisionsSection />
        <PortfolioSection />
        <GovernanceSection />
        <ContactSection onOpenLegal={setActiveLegalDoc} />
      </main>

      <Footer onOpenLegal={setActiveLegalDoc} />

      <LegalModal
        docKey={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />
    </div>
  );
}
