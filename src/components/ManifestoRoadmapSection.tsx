import { ArrowUpRight, Calendar, FileDown } from 'lucide-react';
import {
  ENGINEERING_CHANGELOG,
  STUDIO_MANIFESTO,
} from '../data/companyData';

interface ManifestoRoadmapSectionProps {
  onDownloadProfile: () => void;
  onRequestCall: () => void;
}

export function ManifestoRoadmapSection({
  onDownloadProfile,
  onRequestCall,
}: ManifestoRoadmapSectionProps) {
  return (
    <section id="roadmap" className="py-20 sm:py-24 border-b border-white/[0.08]">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Founder & Studio Manifesto */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#EF4444] mb-3">
                {STUDIO_MANIFESTO.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.1] mb-5">
                {STUDIO_MANIFESTO.headline}
              </h2>
              <div className="space-y-4 text-base text-white/65 leading-[1.7] max-w-[64ch]">
                {STUDIO_MANIFESTO.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.08] space-y-4">
              {STUDIO_MANIFESTO.commitments.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
                >
                  <span className="font-display text-sm font-semibold text-white shrink-0">
                    {item.label}
                  </span>
                  <span className="text-sm text-white/60 sm:text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onRequestCall}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                Request a 20-Min Studio Call
              </button>

              <button
                type="button"
                onClick={onDownloadProfile}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white/85 hover:text-white bg-[#131318] hover:bg-[#1B1B22] border border-white/15 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <FileDown className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
                Download Company Profile (PDF)
              </button>
            </div>
          </div>

          {/* Right: Public Engineering Changelog & 2027 Roadmap */}
          <div className="lg:col-span-6 bg-[#0F0F13] border border-white/[0.08] rounded-lg overflow-hidden surface-specular">
            <div className="px-6 sm:px-8 py-5 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Public Engineering Changelog & Roadmap
                </h3>
                <p className="text-xs text-white/50 mt-0.5">
                  Verified studio milestones and upcoming release schedule
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#EF4444] tabular-nums whitespace-nowrap">
                2026 — 2027
              </span>
            </div>

            <div className="divide-y divide-white/[0.07]">
              {ENGINEERING_CHANGELOG.map((entry) => (
                <div key={entry.title} className="px-6 sm:px-8 py-5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono mb-2">
                    <span className="text-white/90 font-semibold tabular-nums">
                      {entry.date}
                    </span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span
                      className={
                        entry.phase === 'Planned'
                          ? 'text-white/55'
                          : 'text-[#EF4444] font-semibold'
                      }
                    >
                      {entry.phase}
                    </span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="text-white/45">{entry.scope}</span>
                  </div>

                  <h4 className="font-display text-base font-bold text-white mb-1.5">
                    {entry.title}
                  </h4>
                  <p className="text-sm text-white/60 leading-[1.6]">
                    {entry.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="px-6 sm:px-8 py-4 border-t border-white/[0.08] bg-[#0B0B0F] flex items-center justify-between gap-4">
              <span className="text-xs text-white/55">
                Interested in joining our Q1 2027 Closed Testing cohort?
              </span>
              <button
                type="button"
                onClick={onRequestCall}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#EF4444] hover:text-[#F87171] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Join Cohort
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
