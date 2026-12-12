import { motion } from 'motion/react';
import { ArrowRight, ArrowDownRight, Command, FileDown } from 'lucide-react';
import {
  COMPANY_IDENTITY,
  HERO_COMPANY_STRIP,
  STUDIO_ASSETS,
} from '../data/companyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExplorePortfolio: () => void;
  onContactStudio: () => void;
  onOpenCommandPalette: () => void;
  onDownloadProfile: () => void;
}

export function HeroSection({
  onExplorePortfolio,
  onContactStudio,
  onOpenCommandPalette,
  onDownloadProfile,
}: HeroSectionProps) {
  return (
    <section
      id="about"
      className="relative pt-14 pb-20 sm:pt-20 sm:pb-24 border-b border-white/[0.08] overflow-hidden"
    >
      {/* Subtle Dark Mode 2.0 Architectural Grid & Crimson Ambient Horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid [mask-image:radial-gradient(ellipse_95%_75%_at_50%_15%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 w-[1440px] h-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.14)_0%,rgba(127,29,29,0.05)_50%,transparent_80%)] blur-2xl"
      />

      <div className="relative w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Balanced 2-Column Executive Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Company Identity Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-1"
          >
            <div>
              {/* Quiet Unboxed Corporate Kicker */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#EF4444] mb-5">
                <span>Company Profile</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span className="text-white/60">Software & Mobile Systems</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span className="text-white/60">Est. {COMPANY_IDENTITY.foundedYear}</span>
              </div>

              <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white mb-6">
                Mensch <span className="text-[#EF4444]">Inc.</span> Enterprise-grade software
                precision for <span className="text-[#EF4444]">everyday mobile work.</span>
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.68] text-white/70 max-w-[58ch] mb-8">
                Mensch Inc is an independent software and Android engineering studio building
                high-reliability, local-first utility applications on Google Play. Modeled on the
                architectural rigor of leading enterprise software organizations, we deliver compact,
                privacy-preserving tools engineered for speed, clarity, and complete user ownership.
              </p>

              {/* Verified Publisher & Official Contact Line + Quick Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-white/55 pb-7 mb-7 border-b border-white/[0.08]">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="text-[#EF4444]">Official Desk</span>
                  <span aria-hidden="true" className="text-white/20">/</span>
                  <a
                    href={`mailto:${COMPANY_IDENTITY.contactEmail}`}
                    className="text-white/90 hover:text-[#EF4444] transition-colors break-all"
                  >
                    {COMPANY_IDENTITY.contactEmail}
                  </a>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <button
                    type="button"
                    onClick={onDownloadProfile}
                    className="inline-flex items-center gap-1.5 text-white/55 hover:text-[#EF4444] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Profile PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenCommandPalette}
                    className="inline-flex items-center gap-1.5 text-white/55 hover:text-[#EF4444] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Command className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Quick Jump (⌘K)</span>
                  </button>
                </div>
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
          </motion.div>

          {/* Right Studio Architectural Visual */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-lg overflow-hidden border border-white/10 bg-[#0F0F13] min-h-[300px] sm:min-h-[390px] surface-specular"
          >
            <ResilientImage
              src={STUDIO_ASSETS.studioHero}
              alt="Minimalist obsidian black software engineering studio interior with a recessed crimson architectural light strip"
              fallbackTitle="Mensch Inc"
              fallbackSubtitle={COMPANY_IDENTITY.legalClassification}
              className="w-full h-full object-cover lg:h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/92 via-[#070709]/25 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  Mensch Inc — Engineering Studio
                </p>
                <p className="text-xs text-white/75 mt-0.5">
                  Android systems · Local-first document tools · Google Play publishing
                </p>
              </div>
              <span className="font-mono text-xs text-[#F87171] tabular-nums whitespace-nowrap">
                Synced {COMPANY_IDENTITY.latestConsoleSync}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Corporate Overview Strip */}
        <div className="mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_COMPANY_STRIP.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <p className="text-xs font-medium text-[#EF4444] mb-1.5">{metric.label}</p>
              <p
                className="font-mono text-sm sm:text-[15px] font-semibold text-white tabular-nums truncate"
                title={metric.value}
              >
                {metric.value}
              </p>
              <p className="text-xs text-white/50 mt-1 leading-relaxed">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
