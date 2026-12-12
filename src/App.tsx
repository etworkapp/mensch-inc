import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { DivisionsSection } from './components/DivisionsSection';
import { TechStackSection } from './components/TechStackSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ManifestoRoadmapSection } from './components/ManifestoRoadmapSection';
import {
  EngagementSection,
  type PrefilledScope,
} from './components/EngagementSection';
import { GovernanceSection } from './components/GovernanceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { EngineeringBriefModal } from './components/EngineeringBriefModal';
import { CommandPalette } from './components/CommandPalette';
import { ChatAssistantWidget } from './components/ChatAssistantWidget';
import { CookiePreferencesModal } from './components/CookiePreferencesModal';
import { PrintableProfileSheet } from './components/PrintableProfileSheet';
import type { EngineeringBrief, LegalDocKey } from './data/companyData';

export default function App() {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);
  const [activeBrief, setActiveBrief] = useState<EngineeringBrief | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [cookiesOpen, setCookiesOpen] = useState(false);
  const [prefilledScope, setPrefilledScope] = useState<PrefilledScope | null>(null);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectScope = (scope: PrefilledScope) => {
    setPrefilledScope({ ...scope });
    scrollToSection('contact');
  };

  const handleRequestCall = () => {
    setPrefilledScope({
      inquiryType: 'Enterprise & Software Partnership',
      message:
        'Hello Mensch Inc team,\n\nI would like to schedule a 20-minute technical discovery call / testing walkthrough.\n- Preferred Date & Time (with Timezone):\n- Primary Topic (Android Product / One Document Testing / Custom Engineering):\n',
    });
    scrollToSection('contact');
  };

  const handleDownloadProfile = () => {
    window.print();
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
    <>
      <div className="min-h-screen bg-[#070709] text-[#F4F4F5] flex flex-col print:hidden">
        <Navbar onContactClick={() => scrollToSection('contact')} />

        <main className="flex-1">
          <HeroSection
            onExplorePortfolio={() => scrollToSection('portfolio')}
            onContactStudio={() => scrollToSection('contact')}
            onOpenCommandPalette={() => setCommandOpen(true)}
            onDownloadProfile={handleDownloadProfile}
          />
          <PhilosophySection />
          <DivisionsSection />
          <TechStackSection />
          <PortfolioSection onOpenBrief={setActiveBrief} />
          <ManifestoRoadmapSection
            onDownloadProfile={handleDownloadProfile}
            onRequestCall={handleRequestCall}
          />
          <EngagementSection onSelectScope={handleSelectScope} />
          <GovernanceSection />
          <ContactSection
            onOpenLegal={setActiveLegalDoc}
            onOpenCookies={() => setCookiesOpen(true)}
            prefilledScope={prefilledScope}
          />
        </main>

        <Footer
          onOpenLegal={setActiveLegalDoc}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onOpenCookies={() => setCookiesOpen(true)}
          onDownloadProfile={handleDownloadProfile}
        />

        <LegalModal
          docKey={activeLegalDoc}
          onClose={() => setActiveLegalDoc(null)}
        />

        <EngineeringBriefModal
          brief={activeBrief}
          onClose={() => setActiveBrief(null)}
        />

        <CookiePreferencesModal
          isOpen={cookiesOpen}
          onClose={() => setCookiesOpen(false)}
        />

        <CommandPalette
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
          onNavigate={scrollToSection}
          onOpenLegal={setActiveLegalDoc}
          onOpenCookies={() => setCookiesOpen(true)}
          onDownloadProfile={handleDownloadProfile}
        />

        <ChatAssistantWidget
          onNavigate={scrollToSection}
          onDownloadProfile={handleDownloadProfile}
          onRequestCall={handleRequestCall}
        />
      </div>

      {/* Print-Only 1-Page Executive Company Profile Deck */}
      <PrintableProfileSheet />
    </>
  );
}
