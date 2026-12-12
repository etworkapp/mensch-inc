import { COMPANY_IDENTITY, type LegalDocKey } from '../data/companyData';

interface FooterProps {
  onOpenLegal: (doc: LegalDocKey) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-[#1E1E24] bg-[#070709] py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#1A1A20]">
          <div>
            <a
              href="#about"
              className="font-display text-lg font-bold tracking-tight text-[#F4F4F5] hover:text-[#EF4444] transition-colors"
            >
              Mensch <span className="text-[#EF4444]">Inc</span>
            </a>
            <p className="text-xs text-[#8F8F99] mt-1.5">
              {COMPANY_IDENTITY.legalClassification} ·{' '}
              <a
                href={`mailto:${COMPANY_IDENTITY.contactEmail}`}
                className="font-mono text-[#D4D4D8] hover:text-[#EF4444] transition-colors break-all"
              >
                {COMPANY_IDENTITY.contactEmail}
              </a>
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A1A1AA]"
          >
            <a href="#about" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              About
            </a>
            <a href="#philosophy" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Philosophy
            </a>
            <a href="#divisions" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Divisions
            </a>
            <a href="#portfolio" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Portfolio
            </a>
            <a href="#governance" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Process
            </a>
            <a href="#contact" className="hover:text-[#EF4444] transition-colors whitespace-nowrap">
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#7F7F8A]">
          <p className="font-mono tabular-nums">
            © 2026 {COMPANY_IDENTITY.name} · All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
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
              Developer Distribution Notice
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
