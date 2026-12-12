import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ENGAGEMENT_MODELS } from '../data/companyData';

export interface PrefilledScope {
  inquiryType: string;
  message: string;
}

interface EngagementSectionProps {
  onSelectScope: (scope: PrefilledScope) => void;
}

type ProjectType = 'android' | 'document' | 'web' | 'audit';
type ComplexityTier = 'mvp' | 'production' | 'enterprise';
type PrivacyTier = 'local' | 'hybrid';

const PROJECT_TYPES: { id: ProjectType; label: string }[] = [
  { id: 'android', label: 'Android Utility / App' },
  { id: 'document', label: 'Document & PDF Workflow' },
  { id: 'web', label: 'Executive Web Platform' },
  { id: 'audit', label: 'Play Policy & Privacy Audit' },
];

const COMPLEXITY_TIERS: { id: ComplexityTier; label: string }[] = [
  { id: 'mvp', label: 'Focused MVP' },
  { id: 'production', label: 'Production System' },
  { id: 'enterprise', label: 'Enterprise Suite' },
];

const PRIVACY_TIERS: { id: PrivacyTier; label: string }[] = [
  { id: 'local', label: '100% Local / Offline-First' },
  { id: 'hybrid', label: 'Scoped Hybrid Sync' },
];

export function EngagementSection({ onSelectScope }: EngagementSectionProps) {
  const [projectType, setProjectType] = useState<ProjectType>('android');
  const [complexity, setComplexity] = useState<ComplexityTier>('production');
  const [privacy, setPrivacy] = useState<PrivacyTier>('local');

  const recommendation = useMemo(() => {
    const typeLabel =
      PROJECT_TYPES.find((p) => p.id === projectType)?.label ?? 'Android Software';
    const complexityLabel =
      COMPLEXITY_TIERS.find((c) => c.id === complexity)?.label ?? 'Production System';
    const privacyLabel =
      PRIVACY_TIERS.find((p) => p.id === privacy)?.label ?? '100% Local / Offline-First';

    let recommendedModel = 'Full-Cycle Product Engineering';
    let timeline = '6 – 10 Weeks';
    let deliverables = [
      'System architecture & privacy specification',
      'Signed production build + QA matrix verification',
      'Google Play Store & Data Safety readiness',
    ];

    if (projectType === 'audit') {
      recommendedModel = 'Privacy, Security & Play Readiness Audit';
      timeline = '1 – 2 Weeks';
      deliverables = [
        'Permission & third-party SDK minimization audit',
        'Google Play Console Policy & Data Safety checklist',
        'HTTPS Privacy Policy & verified Search Console setup',
      ];
    } else if (complexity === 'mvp') {
      recommendedModel = 'Architecture & Technical Discovery';
      timeline = '3 – 5 Weeks';
      deliverables = [
        'Lean technical blueprint & data-flow architecture',
        'Working internal testing build for real-device validation',
        'Clear roadmap for Closed testing & Production launch',
      ];
    } else if (complexity === 'enterprise') {
      recommendedModel = 'Dedicated Engineering Partnership';
      timeline = '10 – 16 Weeks + Ongoing Stewardship';
      deliverables = [
        'Multi-module architecture with NDA & full IP assignment',
        'Rigorous performance profiling (< 600ms startup budgets)',
        'Staged rollout governance & quarterly SDK maintenance',
      ];
    }

    return {
      typeLabel,
      complexityLabel,
      privacyLabel,
      recommendedModel,
      timeline,
      deliverables,
    };
  }, [projectType, complexity, privacy]);

  const handlePrefillContact = () => {
    const inquiryType =
      projectType === 'audit'
        ? 'Compliance, Security & Press'
        : 'Enterprise & Software Partnership';
    const message = [
      `Engagement Scope Blueprint:`,
      `- Initiative: ${recommendation.typeLabel}`,
      `- Scale: ${recommendation.complexityLabel}`,
      `- Data Architecture: ${recommendation.privacyLabel}`,
      `- Suggested Model: ${recommendation.recommendedModel} (${recommendation.timeline})`,
      ``,
      `Please share availability for a technical discovery discussion.`,
    ].join('\n');

    onSelectScope({ inquiryType, message });
  };

  return (
    <section id="engagement" className="py-20 sm:py-24 border-b border-white/[0.08]">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-[#EF4444] mb-3">
            Engagement Models & Delivery Structures
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.1] mb-4">
            Clear collaboration structures built for{' '}
            <span className="text-[#EF4444]">technical accountability.</span>
          </h2>
          <p className="text-base text-white/60 leading-[1.65]">
            Whether engaging Mensch Inc for a focused Play Store compliance sprint or full-cycle
            mobile product engineering, every engagement operates with transparent milestones and
            direct engineer-to-stakeholder communication.
          </p>
        </div>

        {/* 4 Engagement Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {ENGAGEMENT_MODELS.map((model) => (
            <article
              key={model.index}
              className="bg-[#0F0F13] border border-white/[0.08] hover:border-[#7F1D1D] transition-colors duration-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <span className="font-mono text-sm font-semibold text-[#EF4444] tabular-nums">
                    {model.index}
                  </span>
                  <span className="font-mono text-xs text-white/50">{model.cadence}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-white tracking-tight mb-2">
                  {model.title}
                </h3>

                <p className="text-xs text-white/50 mb-4">{model.bestFor}</p>

                <p className="text-sm text-white/70 leading-[1.68] mb-6">{model.summary}</p>
              </div>

              <ul className="space-y-2 pt-5 border-t border-white/[0.08] text-sm text-white/80">
                {model.deliverables.map((item) => (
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
            </article>
          ))}
        </div>

        {/* Interactive Engagement Scope Blueprint Planner */}
        <div className="bg-[#0F0F13] border border-[#5B1818] rounded-lg p-6 sm:p-8 surface-specular">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Selector Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-mono font-semibold text-[#EF4444] mb-1.5">
                  Interactive Engagement Planner
                </p>
                <h3 className="font-display text-2xl font-bold text-white">
                  Configure your software scope in seconds.
                </h3>
              </div>

              {/* Project Type */}
              <div>
                <p className="text-xs font-semibold text-white/70 mb-2.5">
                  1. Primary Initiative
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setProjectType(item.id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        projectType === item.id
                          ? 'bg-[#DC2626] border-[#DC2626] text-white'
                          : 'bg-[#09090D] border-white/10 text-white/65 hover:text-white hover:border-white/25'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scale */}
              <div>
                <p className="text-xs font-semibold text-white/70 mb-2.5">
                  2. Target Complexity
                </p>
                <div className="flex flex-wrap gap-2">
                  {COMPLEXITY_TIERS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setComplexity(item.id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        complexity === item.id
                          ? 'bg-[#DC2626] border-[#DC2626] text-white'
                          : 'bg-[#09090D] border-white/10 text-white/65 hover:text-white hover:border-white/25'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Privacy Model */}
              <div>
                <p className="text-xs font-semibold text-white/70 mb-2.5">
                  3. Data & Privacy Architecture
                </p>
                <div className="flex flex-wrap gap-2">
                  {PRIVACY_TIERS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPrivacy(item.id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        privacy === item.id
                          ? 'bg-[#DC2626] border-[#DC2626] text-white'
                          : 'bg-[#09090D] border-white/10 text-white/65 hover:text-white hover:border-white/25'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Computed Blueprint Summary */}
            <div className="lg:col-span-5 bg-[#09090D] border border-white/10 rounded-lg p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="pb-4 border-b border-white/[0.08]">
                  <p className="text-xs text-white/45 mb-1">Recommended Engagement Model</p>
                  <p className="font-display text-lg font-bold text-[#EF4444]">
                    {recommendation.recommendedModel}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-white/[0.08]">
                  <div>
                    <p className="text-[11px] text-white/45 mb-1">Typical Cadence</p>
                    <p className="font-mono text-xs font-semibold text-white tabular-nums">
                      {recommendation.timeline}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-white/45 mb-1">Data Posture</p>
                    <p className="font-mono text-xs font-semibold text-white">
                      {privacy === 'local' ? 'Zero-Upload' : 'Scoped Sync'}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-white/70 mb-2.5">
                    Expected Blueprint Outputs
                  </p>
                  <ul className="space-y-2 text-xs text-white/75 leading-relaxed">
                    {recommendation.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="font-mono text-[#EF4444]">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={handlePrefillContact}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Prefill Inquiry With This Blueprint
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
