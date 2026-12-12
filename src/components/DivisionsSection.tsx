import { ENGINEERING_DIVISIONS, SECTOR_SOLUTIONS } from '../data/companyData';
import { ResilientImage } from './ResilientImage';

export function DivisionsSection() {
  return (
    <section id="divisions" className="py-20 sm:py-24 border-b border-[#1E1E24]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-[#EF4444] mb-3">
            Core Engineering Divisions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F5] leading-[1.12] mb-4">
            Four technical disciplines powering{' '}
            <span className="text-[#EF4444]">every Mensch Inc release.</span>
          </h2>
          <p className="text-base text-[#A1A1AA] leading-[1.65]">
            Rather than scattering effort across trend-chasing prototypes, Mensch Inc concentrates
            on durable mobile architecture, structured document intelligence, local-first privacy,
            and rigorous Google Play release operations.
          </p>
        </div>

        {/* Asymmetric Bento Grid (7/5 + 5/7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          {ENGINEERING_DIVISIONS.map((division) => (
            <article
              key={division.index}
              className={`${division.spanClass} bg-[#111114] border border-[#222228] hover:border-[#7F1D1D] rounded-lg overflow-hidden transition-colors duration-200 flex flex-col justify-between`}
            >
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="font-mono text-sm font-semibold text-[#EF4444] tabular-nums">
                      {division.index}
                    </span>
                    <span className="text-xs text-[#8F8F99]">{division.subtitle}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F4F5] tracking-tight mb-3">
                    {division.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#B4B4BC] leading-[1.68] mb-6">
                    {division.description}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-5 border-t border-[#1F1F26] text-sm text-[#D4D4D8]">
                  {division.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-[#EF4444] mt-0.5 select-none"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {division.image && (
                <div className="relative h-56 sm:h-64 border-t border-[#222228] overflow-hidden bg-[#0D0D10]">
                  <ResilientImage
                    src={division.image}
                    alt={division.imageAlt ?? division.title}
                    fallbackTitle={division.title}
                    fallbackSubtitle={division.subtitle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111114]/70 via-transparent to-transparent pointer-events-none" />
                </div>
              )}
            </article>
          ))}
        </div>

        {/* High-Impact Industry & Enterprise Use Cases */}
        <div className="pt-14 border-t border-[#1F1F26]">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#EF4444] mb-2">
              Operational Impact & Target Sectors
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F4F5]">
              Where local-first engineering delivers{' '}
              <span className="text-[#EF4444]">decisive operational advantage.</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SECTOR_SOLUTIONS.map((item) => (
              <div
                key={item.index}
                className="bg-[#111114] border border-[#222228] rounded-lg p-6 flex flex-col justify-between space-y-5"
              >
                <div>
                  <div className="flex items-baseline gap-2.5 mb-3">
                    <span className="font-mono text-xs font-semibold text-[#EF4444] tabular-nums">
                      {item.index}
                    </span>
                    <h4 className="font-display text-lg font-bold text-[#F4F4F5]">
                      {item.sector}
                    </h4>
                  </div>

                  <p className="text-sm text-[#A1A1AA] leading-[1.65] mb-4">
                    {item.challenge}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#1F1F26] text-xs leading-relaxed">
                  <div>
                    <span className="font-semibold text-[#EF4444]">Architecture: </span>
                    <span className="text-[#D4D4D8]">{item.architecture}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#F4F4F5]">Outcome: </span>
                    <span className="text-[#B4B4BC]">{item.outcome}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
