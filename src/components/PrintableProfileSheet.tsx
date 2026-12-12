import {
  COMPANY_IDENTITY,
  ENGINEERING_BENCHMARKS,
  ENGINEERING_DIVISIONS,
  ENGAGEMENT_MODELS,
  PORTFOLIO_PRODUCTS,
} from '../data/companyData';

export function PrintableProfileSheet() {
  const activeApp = PORTFOLIO_PRODUCTS[0];

  return (
    <div className="hidden print:block bg-white text-[#111114] p-8 max-w-[960px] mx-auto font-sans">
      {/* Executive Header */}
      <div className="flex items-start justify-between gap-6 pb-5 border-b-2 border-[#DC2626]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#DC2626] mb-1">
            Official Corporate Capability Profile · Est. {COMPANY_IDENTITY.foundedYear}
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#09090B]">
            Mensch <span className="text-[#DC2626]">Inc</span>
          </h1>
          <p className="text-sm text-[#3F3F46] mt-1">
            {COMPANY_IDENTITY.legalClassification}
          </p>
        </div>

        <div className="text-right text-xs font-mono text-[#27272A] space-y-1">
          <p className="font-semibold text-[#09090B]">{COMPANY_IDENTITY.contactEmail}</p>
          <p>https://etworkapp.github.io/mensch-inc/</p>
          <p>Google Play Publisher · {COMPANY_IDENTITY.playAccountType}</p>
          <p>Console Sync: {COMPANY_IDENTITY.latestConsoleSync}</p>
        </div>
      </div>

      {/* Studio Summary & Benchmarks */}
      <div className="py-5 border-b border-[#E4E4E7]">
        <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[#DC2626] mb-2">
          Executive Overview
        </h2>
        <p className="text-xs leading-relaxed text-[#27272A] mb-4">
          Mensch Inc is an independent software and Android engineering studio building compact,
          local-first utility applications on Google Play. We engineer privacy-preserving mobile
          software, on-device PDF and document intelligence tools, and high-contrast web platforms
          governed by staged Google Play Console release standards.
        </p>

        <div className="grid grid-cols-4 gap-3">
          {ENGINEERING_BENCHMARKS.map((item) => (
            <div key={item.label} className="p-2.5 border border-[#E4E4E7] rounded">
              <p className="font-mono text-base font-bold text-[#DC2626]">{item.metric}</p>
              <p className="text-[11px] font-semibold text-[#09090B] mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Engineering Divisions */}
      <div className="py-5 border-b border-[#E4E4E7]">
        <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[#DC2626] mb-3">
          Core Engineering Divisions
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {ENGINEERING_DIVISIONS.map((div) => (
            <div key={div.title} className="text-xs">
              <p className="font-display font-bold text-[#09090B]">
                {div.index} {div.title}
              </p>
              <p className="text-[#52525B] mt-0.5 leading-relaxed">{div.subtitle}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Flagship Product & Engagement Models */}
      <div className="py-5 grid grid-cols-2 gap-6 border-b border-[#E4E4E7]">
        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[#DC2626] mb-2">
            Flagship Google Play Release
          </h2>
          <p className="font-display text-sm font-bold text-[#09090B]">{activeApp.name}</p>
          <p className="font-mono text-[11px] text-[#52525B] mb-2">
            {activeApp.packageId} · {activeApp.stageLabel}
          </p>
          <p className="text-xs text-[#27272A] leading-relaxed">{activeApp.summary}</p>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[#DC2626] mb-2">
            Client Engagement Models
          </h2>
          <ul className="space-y-1.5 text-xs text-[#27272A]">
            {ENGAGEMENT_MODELS.map((model) => (
              <li key={model.title}>
                <span className="font-semibold text-[#09090B]">{model.title}</span>{' '}
                <span className="text-[#52525B]">({model.cadence})</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Print Footer */}
      <div className="pt-4 flex items-center justify-between text-[11px] font-mono text-[#52525B]">
        <span>© 2026 Mensch Inc · Zero-Tracking Local-First Software Studio</span>
        <span>Privacy Policy: https://etworkapp.github.io/mensch-inc/privacy.html</span>
      </div>
    </div>
  );
}
