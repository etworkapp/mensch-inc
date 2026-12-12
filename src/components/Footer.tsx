import { COMPANY_IDENTITY, type LegalDocKey } from '../data/companyData';

interface FooterProps {
  onOpenLegal: (doc: LegalDocKey) => void;
  onOpenCommandPalette: () => void;
  onOpenCookies: () => void;
  onDownloadProfile: () => void;
}

export function Footer({
  onOpenLegal,
  onOpenCommandPalette,
  onOpenCookies,
  onDownloadProfile,
}: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050507] py-12">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/[0.08]">
          <div>
            <a
              href="#about"
              className="font-display text-lg font-bold tracking-tight text-white hover:text-[#EF4444] transition-colors"
            >
              Mensch <span className="text-[#EF4444]">Inc</span>
            </a>
            <p className="text-xs text-white/50 mt-1.5">
              {COMPANY_IDENTITY.legalClassification} ·{' '}
              <a
                href={`mailto:${COMPANY_IDENTITY.contactEmail}`}
                className="font-mono text-white/80 hover:text-[#EF4444] transition-colors break-all"
              >
                {COMPANY_IDENTITY.contactEmail}
              </a>
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/60"
          >
            <a href="#philosophy" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Philosophy
            </a>
            <a href="#divisions" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Divisions
            </a>
            <a href="#stack" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Stack
            </a>
            <a href="#portfolio" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Portfolio
            </a>
            <a href="#roadmap" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Roadmap
            </a>
            <a href="#engagement" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Engagement
            </a>
            <a href="#governance" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Trust
            </a>
            <a href="#contact" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/45">
          <p className="font-mono tabular-nums">
            © 2026 {COMPANY_IDENTITY.name} · All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={onDownloadProfile}
              className="hover:text-[#EF4444] transition-colors cursor-pointer whitespace-nowrap"
            >
              Company Profile (PDF)
            </button>
            <button
              type="button"
              onClick={onOpenCookies}
              className="hover:text-[#EF4444] transition-colors cursor-pointer whitespace-nowrap"
            >
              Manage Cookies (0 Trackers)
            </button>
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="font-mono hover:text-[#EF4444] transition-colors cursor-pointer whitespace-nowrap"
            >
              Quick Jump (⌘K)
            </button>
            <a
              href="./privacy.html"
              className="hover:text-[#EF4444] transition-colors whitespace-nowrap"
            >
              Privacy Page
            </a>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#EF4444] transition-colors cursor-pointer whitespace-nowrap"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('distribution')}
              className="hover:text-[#EF4444] transition-colors cursor-pointer whitespace-nowrap"
            >
              Distribution Notice
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#EF4444] transition-colors cursor-pointer whitespace-nowrap"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
