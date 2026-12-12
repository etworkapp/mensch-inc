import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCUMENTS, type LegalDocKey } from '../data/companyData';

interface LegalModalProps {
  docKey: LegalDocKey | null;
  onClose: () => void;
}

export function LegalModal({ docKey, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docKey) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [docKey, onClose]);

  if (!docKey) return null;

  const doc = LEGAL_DOCUMENTS[docKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] bg-[#111114] border border-[#2B2B33] rounded-lg flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#222228] flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-mono font-semibold text-[#EF4444] mb-1">
              {doc.effectiveDate}
            </p>
            <h2
              id="legal-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#F4F4F5]"
            >
              {doc.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close document dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#A1A1AA] hover:text-[#EF4444] hover:bg-[#1B1B21] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm leading-[1.7] text-[#C4C4CC]">
          <p className="text-[#E4E4E7]">{doc.intro}</p>

          {doc.sections.map((section) => (
            <div key={section.heading} className="pt-4 border-t border-[#1E1E24]">
              <h3 className="font-display text-base font-semibold text-[#EF4444] mb-2">
                {section.heading}
              </h3>
              <p>{section.body}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#222228] bg-[#0C0C0F] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-md transition-colors cursor-pointer"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
}
