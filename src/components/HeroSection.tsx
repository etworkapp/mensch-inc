import { ArrowRight, ArrowDownRight } from 'lucide-react';
import {
  COMPANY_IDENTITY,
  HERO_COMPANY_STRIP,
  STUDIO_ASSETS,
} from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExplorePortfolio: () => void;
  onContactStudio: () => void;
}

export function HeroSection({
  onExplorePortfolio,
  onContactStudio,
}: HeroSectionProps) {
  return (
    <section
      id="about"
      className="pt-12 pb-20 sm:pt-16 sm:pb-24 border-b border-[#1E1E24]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Balanced 2-Column Executive Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Company Identity Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              {/* Quiet Unboxed Corporate Kicker */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#EF4444] mb-5">
                <span>Company Profile</span>
                <span aria-hidden="true" className="text-[#52525B]">·</span>
                <span className="text-[#A1A1AA]">
                  Software & Mobile Systems
                </span>
                <span aria-hidden="true" className="text-[#52525B]">·</span>
                <span className="text-[#A1A1AA]">Est. {COMPANY_IDENTITY.foundedYear}</span>
              </div>

              <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#F4F4F5] mb-6">
                Mensch <span className="text-[#EF4444]">Inc.</span> Enterprise-grade software
                precision for <span className="text-[#EF4444]">everyday mobile work.</span>
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.68] text-[#B4B4BC] max-w-[60ch] mb-8">
                Mensch Inc is an independent software and Android engineering studio building
                high-reliability, local-first utility applications on Google Play. Modeled on the
                architectural rigor of leading enterprise software organizations, we deliver compact,
                privacy-preserving tools engineered for speed, clarity, and complete user ownership.
              </p>

              {/* Verified Publisher & Official Contact Line */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#A1A1AA] pb-8 mb-8 border-b border-[#1F1F26]">
                <span className="text-[#EF4444]">Official Desk</span>
                <span aria-hidden="true" className="text-[#3F3F46]">/</span>
                <a
                  href={`mailto:${COMPANY_IDENTITY.contactEmail}`}
                  className="text-[#E4E4E7] hover:text-[#EF4444] transition-colors break-all"
                >
                  {COMPANY_IDENTITY.contactEmail}
                </a>
              </div>
            </div>

            {/* Primary CTA + Secondary Text Action */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExplorePortfolio}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Products & Registry
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onContactStudio}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#EF4444] hover:text-[#F87171] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Start a Conversation
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Studio Architectural Visual */}
          <div className="lg:col-span-6 relative rounded-lg overflow-hidden border border-[#242429] bg-[#111114] min-h-[300px] sm:min-h-[380px]">
            <ResilientImage
              src={STUDIO_ASSETS.studioHero}
              alt="Minimalist obsidian black software engineering studio interior with a recessed crimson architectural light strip"
              fallbackTitle="Mensch Inc"
              fallbackSubtitle={COMPANY_IDENTITY.legalClassification}
              className="w-full h-full object-cover lg:h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/25 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <p className="font-display text-sm font-semibold text-[#F4F4F5]">
                  Mensch Inc — Engineering Studio
                </p>
                <p className="text-xs text-[#D4D4D8] mt-0.5">
                  Android systems · Local-first document tools · Google Play publishing
                </p>
              </div>
              <span className="font-mono text-xs text-[#F87171] tabular-nums whitespace-nowrap">
                Synced {COMPANY_IDENTITY.latestConsoleSync}
              </span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Corporate Overview Strip */}
        <div className="mt-12 pt-8 border-t border-[#1F1F26] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_COMPANY_STRIP.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <p className="text-xs font-medium text-[#EF4444] mb-1.5">{metric.label}</p>
              <p
                className="font-mono text-sm sm:text-[15px] font-semibold text-[#F4F4F5] tabular-nums truncate"
                title={metric.value}
              >
                {metric.value}
              </p>
              <p className="text-xs text-[#8F8F99] mt-1 leading-relaxed">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
