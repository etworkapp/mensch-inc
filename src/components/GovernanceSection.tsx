import { useState } from 'react';
import {
  PROCESS_STAGES,
  SECURITY_COMMITMENTS,
  type ProcessStage,
} from '../data/companyData';

export function GovernanceSection() {
  const [selectedStageId, setSelectedStageId] = useState<ProcessStage['id']>('testing');

  const activeStage =
    PROCESS_STAGES.find((stage) => stage.id === selectedStageId) ?? PROCESS_STAGES[0];

  return (
    <section id="governance" className="py-20 sm:py-24 border-b border-[#1E1E24]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#EF4444] mb-3">
            Studio Engineering Methodology & Security Governance
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F5] leading-[1.12] mb-4">
            How Mensch Inc takes ideas from{' '}
            <span className="text-[#EF4444]">blueprint to Google Play.</span>
          </h2>
          <p className="text-base text-[#A1A1AA] leading-[1.65]">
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
                      ? 'bg-[#170E10] border-[#DC2626] text-[#F4F4F5]'
                      : 'bg-[#111114] border-[#222228] text-[#A1A1AA] hover:text-[#F4F4F5] hover:border-[#3A3A44]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-base font-bold">{stage.label}</span>
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#EF4444]' : 'text-[#6E6E78]'
                      }`}
                    >
                      {stage.index}
                    </span>
                  </div>
                  <p className="text-xs text-[#8F8F99] mt-1 line-clamp-1">{stage.headline}</p>
                </button>
              );
            })}
          </div>

          {/* Right Active Stage Breakdown */}
          <div className="lg:col-span-8 bg-[#111114] border border-[#222228] rounded-lg p-6 sm:p-8">
            <div className="flex items-baseline gap-3 mb-3">
              <span className="font-mono text-sm font-semibold text-[#EF4444] tabular-nums">
                {activeStage.index}
              </span>
              <span className="text-xs font-medium text-[#8F8F99]">{activeStage.label}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F4F5] tracking-tight mb-4">
              {activeStage.headline}
            </h3>

            <p className="text-sm sm:text-[15px] text-[#B4B4BC] leading-[1.7] mb-8">
              {activeStage.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#1F1F26]">
              <div>
                <p className="text-xs font-semibold text-[#EF4444] mb-3">
                  Key Engineering Deliverables
                </p>
                <ul className="space-y-2.5 text-sm text-[#D4D4D8]">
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
                <p className="text-xs font-semibold text-[#A1A1AA] mb-3">
                  Mandatory Quality Gates
                </p>
                <ul className="space-y-2.5 text-sm text-[#B4B4BC]">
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
          </div>
        </div>

        {/* Enterprise Security & Accountability Standards */}
        <div className="pt-12 border-t border-[#1F1F26]">
          <p className="text-sm font-semibold text-[#EF4444] mb-6">
            Security, Privacy & Accountability Commitments
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SECURITY_COMMITMENTS.map((item) => (
              <div
                key={item.title}
                className="bg-[#111114] border border-[#222228] rounded-lg p-5"
              >
                <h4 className="font-display text-sm font-bold text-[#F4F4F5] mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-[#A1A1AA] leading-[1.65] break-words">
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
