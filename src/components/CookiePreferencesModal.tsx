import { useEffect, useState } from 'react';
import { Check, ShieldCheck, X } from 'lucide-react';
import { COMPANY_IDENTITY } from '../data/companyData';

interface CookiePreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface StoredPrivacyChoice {
  mode: 'required-only' | 'acknowledged';
  savedAt: string;
}

const STORAGE_KEY = 'mensch_inc_privacy_choice_v1';

export function CookiePreferencesModal({
  isOpen,
  onClose,
}: CookiePreferencesModalProps) {
  const [savedChoice, setSavedChoice] = useState<StoredPrivacyChoice | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSavedChoice(JSON.parse(raw) as StoredPrivacyChoice);
      }
    } catch {
      setSavedChoice(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const savePreference = (mode: StoredPrivacyChoice['mode']) => {
    const record: StoredPrivacyChoice = {
      mode,
      savedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors in restricted private contexts
    }
    setSavedChoice(record);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mensch Inc Privacy and Cookie Preferences"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#0F0F13] border border-white/15 rounded-lg overflow-hidden shadow-2xl surface-specular"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/[0.08] bg-[#0B0B0F] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#EF4444] shrink-0" aria-hidden="true" />
            <div>
              <h2 className="font-display text-base font-bold text-white">
                Privacy & Cookie Preferences
              </h2>
              <p className="text-xs text-white/50">
                {COMPANY_IDENTITY.name} · Zero-Tracker Studio Standard
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy preferences"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-white/60 hover:text-[#EF4444] hover:bg-white/[0.05] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          <p className="text-sm text-white/70 leading-[1.65]">
            Unlike ad-supported sites that deploy dozens of behavioral cookies,{' '}
            <span className="text-white font-medium">{COMPANY_IDENTITY.name}</span> operates
            this website with <span className="text-[#EF4444] font-semibold">0 third-party trackers</span>.
            No analytics pixels, advertising cookies, or cross-site profiles are loaded.
          </p>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            <div className="py-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  Essential Browser Storage
                </p>
                <p className="text-xs text-white/55 mt-1 leading-relaxed">
                  Used strictly for security, page rendering, and saving your privacy preference
                  locally on your device.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#EF4444] whitespace-nowrap shrink-0">
                Always Active
              </span>
            </div>

            <div className="py-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  Statistical & Analytics Cookies
                </p>
                <p className="text-xs text-white/55 mt-1 leading-relaxed">
                  No Google Analytics, Hotjar, or session-replay scripts are embedded on this domain.
                </p>
              </div>
              <span className="font-mono text-xs text-white/50 whitespace-nowrap shrink-0">
                0 Active
              </span>
            </div>

            <div className="py-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  Advertising & Cross-Site Targeting
                </p>
                <p className="text-xs text-white/55 mt-1 leading-relaxed">
                  Permanently prohibited across the Mensch Inc website and all Android applications.
                </p>
              </div>
              <span className="font-mono text-xs text-white/50 whitespace-nowrap shrink-0">
                0 Active
              </span>
            </div>
          </div>

          {savedChoice && (
            <div className="flex items-center justify-between text-xs font-mono text-white/60">
              <span>
                Current Preference:{' '}
                <span className="text-[#EF4444]">
                  {savedChoice.mode === 'required-only'
                    ? 'Required Only (0 Trackers)'
                    : 'Zero-Tracker Policy Confirmed'}
                </span>
              </span>
              <span className="tabular-nums">{savedChoice.savedAt}</span>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-white/[0.08] bg-[#0B0B0F] flex flex-wrap items-center justify-between gap-3">
          <a
            href="./privacy.html"
            className="text-xs font-medium text-white/60 hover:text-[#EF4444] transition-colors underline underline-offset-4"
          >
            Read Full Privacy Policy
          </a>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => savePreference('required-only')}
              className="px-3.5 py-2 text-xs font-semibold text-white/85 hover:text-white bg-[#17171E] hover:bg-[#22222B] border border-white/15 rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Required Only
            </button>
            <button
              type="button"
              onClick={() => savePreference('acknowledged')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              {justSaved ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Preference Saved
                </>
              ) : (
                'Confirm Zero-Tracker Policy'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
