import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { EngineeringBrief } from '../data/companyData';

interface EngineeringBriefModalProps {
  brief: EngineeringBrief | null;
  onClose: () => void;
}

export function EngineeringBriefModal({
  brief,
  onClose,
}: EngineeringBriefModalProps) {
  useEffect(() => {
    if (!brief) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [brief, onClose]);

  if (!brief) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/82 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[86vh] bg-[#0F0F13] border border-white/15 rounded-lg flex flex-col overflow-hidden surface-specular"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/[0.08] flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#EF4444] mb-1.5">
              <span>{brief.index}</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span className="text-white/60">{brief.category}</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span className="text-white/60">{brief.readTime}</span>
            </div>
            <h2
              id="brief-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-white leading-snug"
            >
              {brief.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close technical brief"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-white/60 hover:text-[#EF4444] hover:bg-white/[0.05] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm leading-[1.75] text-white/75">
          <p className="text-white/90 text-[15px]">{brief.abstract}</p>

          {brief.sections.map((section) => (
            <div key={section.heading} className="pt-5 border-t border-white/[0.08]">
              <h3 className="font-display text-base font-bold text-[#EF4444] mb-2">
                {section.heading}
              </h3>
              <p>{section.body}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/[0.08] bg-[#09090D] flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-white/45">
            Mensch Inc Engineering Journal · {brief.publishedDate}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-md transition-colors cursor-pointer"
          >
            Close Brief
          </button>
        </div>
      </div>
    </div>
  );
}
