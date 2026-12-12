import { useState } from 'react';
import { motion } from 'motion/react';
import { TECH_STACK_DOMAINS, type TechStackDomain } from '../data/companyData';

export function TechStackSection() {
  const [activeDomainId, setActiveDomainId] = useState<TechStackDomain['id']>('mobile');

  const activeDomain =
    TECH_STACK_DOMAINS.find((d) => d.id === activeDomainId) ?? TECH_STACK_DOMAINS[0];

  return (
    <section id="stack" className="py-20 sm:py-24 border-b border-white/[0.08]">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Header & Domain Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#EF4444] mb-3">
              Verified Technology Stack & Systems Architecture
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.1] mb-3">
              Production technologies chosen for{' '}
              <span className="text-[#EF4444]">longevity and speed.</span>
            </h2>
            <p className="text-base text-white/60 leading-[1.65]">
              Enterprise buyers evaluate studios by the discipline of their stack. Select any
              engineering layer below to inspect the core technologies Mensch Inc standardizes on.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Technology stack categories"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#0F0F13] border border-white/10 rounded-md self-start lg:self-auto"
          >
            {TECH_STACK_DOMAINS.map((domain) => {
              const isSelected = domain.id === activeDomainId;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDomainId(domain.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#DC2626] text-white'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {domain.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stack Panel */}
        <motion.div
          key={activeDomain.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#0F0F13] border border-white/[0.08] rounded-lg p-6 sm:p-8 surface-specular"
        >
          <div className="max-w-3xl pb-8 mb-8 border-b border-white/[0.08]">
            <p className="font-mono text-xs font-semibold text-[#EF4444] mb-2">
              {activeDomain.label}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
              {activeDomain.headline}
            </h3>
            <p className="text-sm sm:text-[15px] text-white/65 leading-[1.68]">
              {activeDomain.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeDomain.layers.map((layer, idx) => (
              <div
                key={layer.name}
                className="bg-[#09090D] border border-white/[0.07] hover:border-[#7F1D1D] transition-colors duration-200 rounded-md p-5"
              >
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h4 className="font-display text-base font-bold text-white">
                    {layer.name}
                  </h4>
                  <span className="font-mono text-[11px] text-[#EF4444] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-xs font-mono text-white/45 mb-2.5">{layer.role}</p>
                <p className="text-sm text-white/70 leading-relaxed">{layer.rationale}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
