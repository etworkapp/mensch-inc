import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import {
  COMPANY_IDENTITY,
  PROCESS_STAGES,
  SECURITY_COMMITMENTS,
  type ProcessStage,
} from '../data/companyData';

type ManifestView = 'runtime' | 'safety' | 'play';

const MANIFEST_VIEWS: Record<
  ManifestView,
  {
    label: string;
    filename: string;
    entries: { key: string; value: string; highlight?: boolean }[];
  }
> = {
  runtime: {
    label: 'Android Runtime',
    filename: 'mensch.android.manifest.json',
    entries: [
      { key: 'publisher', value: '"Mensch Inc"', highlight: true },
      { key: 'activePackage', value: '"com.pdfanalyzer.pdf_viewer_analyzer"' },
      { key: 'minSdkVersion', value: '26  // Android 8.0+' },
      { key: 'targetSdkVersion', value: '35  // Android 15 compliant' },
      { key: 'distributionFormat', value: '"Android App Bundle (AAB)"' },
      { key: 'coldStartBudgetMs', value: '< 600', highlight: true },
      { key: 'offlineExecution', value: 'true' },
    ],
  },
  safety: {
    label: 'Data Safety Audit',
    filename: 'mensch.datasafety.policy.json',
    entries: [
      { key: 'documentUploads', value: '"0 KB (On-Device Only)"', highlight: true },
      { key: 'storageAccess', value: '"Android Storage Access Framework"' },
      { key: 'thirdPartyAdSDKs', value: '0', highlight: true },
      { key: 'backgroundTracking', value: 'false' },
      { key: 'privacyPolicyUrl', value: '"./privacy.html"' },
      { key: 'securityDesk', value: `"${COMPANY_IDENTITY.contactEmail}"` },
    ],
  },
  play: {
    label: 'Play Readiness',
    filename: 'playconsole.governance.json',
    entries: [
      { key: 'activeTrack', value: '"Internal testing"', highlight: true },
      { key: 'lastBundleSync', value: '"11 Dec 2026"' },
      { key: 'policyTasksPending', value: '0', highlight: true },
      { key: 'deviceFirstOpens28d', value: '4' },
      { key: 'appSigning', value: '"Google Play App Signing"' },
      { key: 'nextPromotionGate', value: '"Closed Testing Cohort"' },
    ],
  },
};

export function GovernanceSection() {
  const [selectedStageId, setSelectedStageId] = useState<ProcessStage['id']>('testing');
  const [manifestTab, setManifestTab] = useState<ManifestView>('runtime');
  const [copiedManifest, setCopiedManifest] = useState(false);

  const activeStage =
    PROCESS_STAGES.find((stage) => stage.id === selectedStageId) ?? PROCESS_STAGES[0];
  const activeManifest = MANIFEST_VIEWS[manifestTab];

  const handleCopyManifest = async () => {
    const jsonString = JSON.stringify(
      Object.fromEntries(
        activeManifest.entries.map((entry) => [
          entry.key,
          entry.value.replace(/^"|"$/g, ''),
        ])
      ),
      null,
      2
    );
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopiedManifest(true);
      setTimeout(() => setCopiedManifest(false), 1800);
    } catch {
      setCopiedManifest(false);
    }
  };

  return (
    <section id="governance" className="py-20 sm:py-24 border-b border-white/[0.08]">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#EF4444] mb-3">
            Studio Engineering Methodology & Architecture Inspector
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.1] mb-4">
            How Mensch Inc takes ideas from{' '}
            <span className="text-[#EF4444]">blueprint to Google Play.</span>
          </h2>
          <p className="text-base text-white/60 leading-[1.65]">
            Every application released by our studio passes through four disciplined lifecycle
            stages designed to uphold deterministic performance, strict privacy boundaries, and
            Google Play policy integrity.
          </p>
        </div>

        {/* Interactive Stage Selector + Detail Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left Vertical Step Buttons */}
          <div
            role="tablist"
            aria-label="Mensch Inc engineering stages"
            className="lg:col-span-4 flex flex-col gap-2"
          >
            {PROCESS_STAGES.map((stage) => {
              const isSelected = stage.id === selectedStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedStageId(stage.id)}
                  className={`w-full text-left px-5 py-4 rounded-lg border transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#170D10] border-[#DC2626] text-white'
                      : 'bg-[#0F0F13] border-white/[0.08] text-white/65 hover:text-white hover:border-white/20'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-base font-bold">{stage.label}</span>
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#EF4444]' : 'text-white/35'
                      }`}
                    >
                      {stage.index}
                    </span>
                  </div>
                  <p className="text-xs text-white/45 mt-1 line-clamp-1">{stage.headline}</p>
                </button>
              );
            })}
          </div>

          {/* Right Active Stage Breakdown */}
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 bg-[#0F0F13] border border-white/[0.08] rounded-lg p-6 sm:p-8 surface-specular"
          >
            <div className="flex items-baseline gap-3 mb-3">
              <span className="font-mono text-sm font-semibold text-[#EF4444] tabular-nums">
                {activeStage.index}
              </span>
              <span className="text-xs font-medium text-white/45">{activeStage.label}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
              {activeStage.headline}
            </h3>

            <p className="text-sm sm:text-[15px] text-white/65 leading-[1.7] mb-8">
              {activeStage.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-white/[0.08]">
              <div>
                <p className="text-xs font-semibold text-[#EF4444] mb-3">
                  Key Engineering Deliverables
                </p>
                <ul className="space-y-2.5 text-sm text-white/80">
                  {activeStage.outputs.map((output) => (
                    <li key={output} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-[#EF4444] mt-0.5 select-none"
                      >
                        —
                      </span>
                      <span>{output}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold text-white/55 mb-3">
                  Mandatory Quality Gates
                </p>
                <ul className="space-y-2.5 text-sm text-white/70">
                  {activeStage.qualityGates.map((gate) => (
                    <li key={gate} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-[#EF4444] mt-0.5 select-none"
                      >
                        —
                      </span>
                      <span>{gate}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Systems Architecture Manifest Inspector (Vercel / Linear Pattern) */}
        <div className="mb-16 bg-[#0C0C10] border border-white/10 rounded-lg overflow-hidden surface-specular">
          <div className="px-5 sm:px-6 py-4 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(Object.keys(MANIFEST_VIEWS) as ManifestView[]).map((key) => {
                const isSelected = manifestTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setManifestTab(key)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-[#DC2626] text-white'
                        : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {MANIFEST_VIEWS[key].label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-white/45 hidden sm:inline">
                {activeManifest.filename}
              </span>
              <button
                type="button"
                onClick={handleCopyManifest}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-white/70 hover:text-[#EF4444] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedManifest ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#EF4444]" aria-hidden="true" />
                    Copied JSON
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Spec
                  </>
                )}
              </button>
            </div>
          </div>

          <motion.div
            key={manifestTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18 }}
            className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-7 overflow-x-auto"
          >
            <div className="text-white/35">{'{'}</div>
            {activeManifest.entries.map((entry, idx) => (
              <div key={entry.key} className="pl-4 sm:pl-6 flex flex-wrap gap-x-2">
                <span className="text-white/55">"{entry.key}":</span>
                <span
                  className={
                    entry.highlight
                      ? 'text-[#EF4444] font-semibold'
                      : 'text-white/90'
                  }
                >
                  {entry.value}
                  {idx < activeManifest.entries.length - 1 ? ',' : ''}
                </span>
              </div>
            ))}
            <div className="text-white/35">{'}'}</div>
          </motion.div>
        </div>

        {/* Enterprise Security & Accountability Standards */}
        <div className="pt-12 border-t border-white/[0.08]">
          <p className="text-sm font-semibold text-[#EF4444] mb-6">
            Security, Privacy & Accountability Commitments
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SECURITY_COMMITMENTS.map((item) => (
              <div
                key={item.title}
                className="bg-[#0F0F13] border border-white/[0.08] hover:border-[#7F1D1D] transition-colors duration-200 rounded-lg p-5"
              >
                <h4 className="font-display text-sm font-bold text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-white/55 leading-[1.65] break-words">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
