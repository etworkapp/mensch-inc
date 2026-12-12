import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  CONSOLE_REGISTRY_ROWS,
  ENGINEERING_BRIEFS,
  PORTFOLIO_PRODUCTS,
  type EngineeringBrief,
  type PortfolioProduct,
} from '../data/companyData';
import { ResilientImage } from './ResilientImage';
import { InteractiveProductPreview } from './InteractiveProductPreview';

type PortfolioFilter = 'all' | 'active' | 'pipeline';

interface PortfolioSectionProps {
  onOpenBrief: (brief: EngineeringBrief) => void;
}

export function PortfolioSection({ onOpenBrief }: PortfolioSectionProps) {
  const [filter, setFilter] = useState<PortfolioFilter>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const visibleProducts: PortfolioProduct[] =
    filter === 'all'
      ? PORTFOLIO_PRODUCTS
      : PORTFOLIO_PRODUCTS.filter((item) => item.category === filter);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section id="portfolio" className="py-20 sm:py-24 border-b border-white/[0.08]">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Header & Interactive Filter Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#EF4444] mb-3">
              Product Portfolio, Case Study & Play Console Registry
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.1] mb-3">
              Applications under{' '}
              <span className="text-[#EF4444]">Mensch Inc stewardship.</span>
            </h2>
            <p className="text-base text-white/60 leading-[1.65]">
              Our software catalog grows deliberately. Below is our active Google Play Console
              release with its full architectural breakdown, alongside upcoming utility concepts in
              studio research.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter company products"
            className="inline-flex items-center gap-1 p-1 bg-[#0F0F13] border border-white/10 rounded-md self-start lg:self-auto shrink-0"
          >
            {(
              [
                { id: 'all', label: 'All Products' },
                { id: 'active', label: 'Active on Play' },
                { id: 'pipeline', label: 'Studio Pipeline' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#DC2626] text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Catalog Cards */}
        <div className="space-y-6 mb-16">
          {visibleProducts.map((product) => {
            const isActiveRelease = product.category === 'active';
            return (
              <article
                key={product.id}
                className={`bg-[#0F0F13] border rounded-lg overflow-hidden transition-colors duration-200 ${
                  isActiveRelease
                    ? 'border-[#7F1D1D] hover:border-[#DC2626] surface-specular'
                    : 'border-white/[0.08] hover:border-white/20'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div
                    className={`p-6 sm:p-8 flex flex-col justify-between ${
                      product.image ? 'lg:col-span-7' : 'lg:col-span-12'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-3">
                        <span
                          className={`font-semibold ${
                            isActiveRelease ? 'text-[#EF4444]' : 'text-white/60'
                          }`}
                        >
                          {product.stageLabel}
                        </span>
                        <span aria-hidden="true" className="text-white/25">·</span>
                        <span className="text-white/50">{product.platform}</span>
                        <span aria-hidden="true" className="text-white/25">·</span>
                        <span className="text-white/50">{product.lastUpdated}</span>
                      </div>

                      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
                        <h3 className="font-display text-2xl sm:text-[26px] font-bold text-white tracking-tight">
                          {product.name}
                        </h3>

                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-white/60 break-all">
                            {product.packageId}
                          </span>
                          {isActiveRelease && (
                            <button
                              type="button"
                              onClick={() => handleCopy(product.id, product.packageId)}
                              aria-label={`Copy package ID for ${product.name}`}
                              className="p-1 text-white/55 hover:text-[#EF4444] transition-colors cursor-pointer"
                            >
                              {copiedKey === product.id ? (
                                <Check className="w-3.5 h-3.5 text-[#EF4444]" aria-hidden="true" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="text-sm sm:text-[15px] text-white/65 leading-[1.68] mb-6 max-w-3xl">
                        {product.summary}
                      </p>

                      {product.caseStudy && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 mb-6 bg-[#09090D] border border-white/[0.07] rounded-md text-xs leading-relaxed">
                          <div>
                            <p className="font-semibold text-[#EF4444] mb-1">Challenge</p>
                            <p className="text-white/70">{product.caseStudy.challenge}</p>
                          </div>
                          <div>
                            <p className="font-semibold text-white mb-1">Architecture</p>
                            <p className="text-white/70">{product.caseStudy.architecture}</p>
                          </div>
                          <div>
                            <p className="font-semibold text-white mb-1">Verified Outcome</p>
                            <p className="text-white/70">{product.caseStudy.outcome}</p>
                          </div>
                        </div>
                      )}

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-white/80 mb-6">
                        {product.details.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="font-mono text-xs text-[#EF4444] mt-0.5 select-none"
                            >
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {product.metrics && (
                      <div className="pt-5 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-5 gap-4">
                        {product.metrics.map((metric) => (
                          <div key={metric.label} className="min-w-0">
                            <p className="text-[11px] text-white/45 mb-1 truncate">
                              {metric.label}
                            </p>
                            <p
                              className={`font-mono text-sm font-semibold tabular-nums ${
                                metric.label === 'Release Track' ||
                                metric.label === 'Device First Opens (28d)'
                                  ? 'text-[#EF4444]'
                                  : 'text-white'
                              }`}
                            >
                              {metric.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {product.image && (
                    <div className="lg:col-span-5 relative min-h-[240px] border-t lg:border-t-0 lg:border-l border-white/[0.08] bg-[#0A0A0D] overflow-hidden group">
                      <ResilientImage
                        src={product.image}
                        alt={product.imageAlt ?? product.name}
                        fallbackTitle={product.name}
                        fallbackSubtitle={product.packageId}
                        className="w-full h-full object-cover lg:h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F13]/75 via-transparent to-transparent pointer-events-none" />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Local-First One Document Sandbox */}
        <InteractiveProductPreview />

        {/* Verified Google Play Console Corporate Registry */}
        <div className="mb-16 bg-[#0F0F13] border border-white/[0.08] rounded-lg overflow-hidden surface-specular">
          <div className="px-6 sm:px-8 py-5 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Verified Google Play Console Developer Record
              </h3>
              <p className="text-xs text-white/50 mt-0.5">
                Mensch Inc · Official account status & 28-day Console snapshot
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#EF4444] tabular-nums whitespace-nowrap">
              Last Synced 11 Dec 2026
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
            {[CONSOLE_REGISTRY_ROWS.slice(0, 6), CONSOLE_REGISTRY_ROWS.slice(6)].map(
              (group, groupIndex) => (
                <div key={groupIndex} className="divide-y divide-white/[0.06]">
                  {group.map((row) => (
                    <div
                      key={row.field}
                      className="px-6 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white/85">{row.field}</p>
                        <p className="text-xs text-white/45">{row.note}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`font-mono text-xs sm:text-sm tabular-nums break-all ${
                            row.field === 'Developer / Company Name' ||
                            row.field === 'Active Testing Application' ||
                            row.field === 'Device First Opens (28d)'
                              ? 'text-[#EF4444] font-semibold'
                              : 'text-white'
                          }`}
                        >
                          {row.value}
                        </span>

                        {row.copyable && (
                          <button
                            type="button"
                            onClick={() => handleCopy(row.field, row.value)}
                            aria-label={`Copy ${row.field}`}
                            className="p-1.5 text-white/50 hover:text-[#EF4444] rounded transition-colors cursor-pointer"
                          >
                            {copiedKey === row.field ? (
                              <Check className="w-3.5 h-3.5 text-[#EF4444]" aria-hidden="true" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        </div>

        {/* Principal Engineering Technical Briefs */}
        <div className="pt-14 border-t border-white/[0.08]">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#EF4444] mb-2">
              Engineering Journal & Architectural Notes
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Deep-dive technical briefs from{' '}
              <span className="text-[#EF4444]">Mensch Inc engineering.</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ENGINEERING_BRIEFS.map((brief) => (
              <button
                key={brief.id}
                type="button"
                onClick={() => onOpenBrief(brief)}
                className="text-left bg-[#0F0F13] border border-white/[0.08] hover:border-[#991B1B] rounded-lg p-6 transition-colors duration-200 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-white/45 mb-3">
                    <span className="text-[#EF4444] font-semibold">{brief.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{brief.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{brief.readTime}</span>
                  </div>

                  <h4 className="font-display text-lg font-bold text-white group-hover:text-[#EF4444] transition-colors leading-snug mb-3">
                    {brief.title}
                  </h4>

                  <p className="text-sm text-white/60 leading-[1.65] mb-6">
                    {brief.abstract}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-semibold text-[#EF4444]">
                  <span>Read Technical Brief</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
