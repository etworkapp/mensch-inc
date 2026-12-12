import { COMPANY_PILLARS, ENGINEERING_BENCHMARKS } from '../data/companyData';

export function PhilosophySection() {
  return (
    <section id="philosophy" className="py-20 sm:py-24 border-b border-white/[0.08]">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Executive Thesis & Mission Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/[0.08]">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#EF4444] mb-3">
              Executive Thesis & Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.1] mb-5">
              Built on the discipline of{' '}
              <span className="text-[#EF4444]">enduring enterprise software.</span>
            </h2>
            <p className="text-sm text-white/55 leading-[1.68]">
              The most respected technology organizations earn trust through technical
              restraint—fast execution, strict data boundaries, and interfaces that stay out of the
              operator’s way.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-base text-white/75 leading-[1.72]">
              The word <span className="text-[#EF4444] font-semibold">Mensch</span> signifies a
              person of integrity and accountability. We apply that ethos directly to software
              engineering: every application built by Mensch Inc respects local compute, protects
              confidential user documents from silent extraction, and ships with measurable
              performance budgets rather than marketing bloat.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="bg-[#0F0F13] border border-white/[0.08] hover:border-[#7F1D1D] transition-colors duration-200 rounded-lg p-6 surface-specular">
                <p className="text-xs font-mono font-semibold text-[#EF4444] mb-2">
                  Our Mission
                </p>
                <p className="text-sm text-white/80 leading-[1.68]">
                  Build fast, deterministic Android utilities and document tools that run locally
                  on device hardware—giving individuals and professional teams total control over
                  their workflow and data.
                </p>
              </div>

              <div className="bg-[#0F0F13] border border-white/[0.08] hover:border-[#7F1D1D] transition-colors duration-200 rounded-lg p-6 surface-specular">
                <p className="text-xs font-mono font-semibold text-[#EF4444] mb-2">
                  Our Vision
                </p>
                <p className="text-sm text-white/80 leading-[1.68]">
                  Establish a high-trust catalog of focused mobile products on Google Play—each
                  defined by architectural longevity, clean compliance standing, and zero-compromise
                  privacy standards.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Measurable Engineering Standards Strip */}
        <div className="py-12 border-b border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ENGINEERING_BENCHMARKS.map((item) => (
            <div key={item.label}>
              <p className="font-mono text-2xl sm:text-3xl font-bold text-[#EF4444] tabular-nums tracking-tight mb-2">
                {item.metric}
              </p>
              <p className="font-display text-sm font-semibold text-white mb-1">
                {item.label}
              </p>
              <p className="text-xs text-white/50 leading-relaxed">{item.context}</p>
            </div>
          ))}
        </div>

        {/* 4 Core Operating Principles */}
        <div className="pt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {COMPANY_PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-3">
              <p className="font-mono text-sm font-semibold text-[#EF4444] tabular-nums">
                {pillar.index}
              </p>
              <h3 className="font-display text-lg font-bold text-white tracking-tight">
                {pillar.title}
              </h3>
              <p className="text-sm text-white/60 leading-[1.68]">{pillar.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
