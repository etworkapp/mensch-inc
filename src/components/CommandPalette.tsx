import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Mail,
  Search,
  X,
} from 'lucide-react';
import { COMPANY_IDENTITY, type LegalDocKey } from '../data/companyData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenLegal: (doc: LegalDocKey) => void;
  onOpenCookies: () => void;
  onDownloadProfile: () => void;
}

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Quick Actions' | 'Governance';
  label: string;
  hint: string;
  keywords: string;
  action: () => void;
  icon: 'nav' | 'copy' | 'mail' | 'doc';
}

export function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onOpenLegal,
  onOpenCookies,
  onDownloadProfile,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(id);
      setTimeout(() => {
        setCopiedLabel(null);
        onClose();
      }, 900);
    } catch {
      onClose();
    }
  };

  const commands = useMemo<CommandItem[]>(
    () => [
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'Company Overview',
        hint: '#about',
        keywords: 'home hero mensch inc studio overview',
        icon: 'nav',
        action: () => {
          onClose();
          onNavigate('about');
        },
      },
      {
        id: 'nav-philosophy',
        group: 'Navigation',
        label: 'Executive Thesis & Engineering Benchmarks',
        hint: '#philosophy',
        keywords: 'mission vision benchmarks performance principles',
        icon: 'nav',
        action: () => {
          onClose();
          onNavigate('philosophy');
        },
      },
      {
        id: 'nav-divisions',
        group: 'Navigation',
        label: 'Engineering Divisions & Enterprise Sectors',
        hint: '#divisions',
        keywords: 'android mobile document intelligence legal sectors',
        icon: 'nav',
        action: () => {
          onClose();
          onNavigate('divisions');
        },
      },
      {
        id: 'nav-stack',
        group: 'Navigation',
        label: 'Technology Stack & Systems Matrix',
        hint: '#stack',
        keywords: 'kotlin android react typescript vite devsecops stack',
        icon: 'nav',
        action: () => {
          onClose();
          onNavigate('stack');
        },
      },
      {
        id: 'nav-portfolio',
        group: 'Navigation',
        label: 'Portfolio, Interactive Sandbox & Engineering Briefs',
        hint: '#portfolio',
        keywords: 'one document pdf analyzer sandbox preview play console apps briefs journal',
        icon: 'nav',
        action: () => {
          onClose();
          onNavigate('portfolio');
        },
      },
      {
        id: 'nav-roadmap',
        group: 'Navigation',
        label: 'Studio Manifesto, Changelog & 2027 Roadmap',
        hint: '#roadmap',
        keywords: 'founder manifesto culture changelog timeline 2027 roadmap',
        icon: 'nav',
        action: () => {
          onClose();
          onNavigate('roadmap');
        },
      },
      {
        id: 'nav-engagement',
        group: 'Navigation',
        label: 'Engagement Models & Scope Planner',
        hint: '#engagement',
        keywords: 'pricing retainer discovery audit scope blueprint',
        icon: 'nav',
        action: () => {
          onClose();
          onNavigate('engagement');
        },
      },
      {
        id: 'nav-governance',
        group: 'Navigation',
        label: 'Studio Methodology & Architecture Inspector',
        hint: '#governance',
        keywords: 'process security lifecycle manifest sdk',
        icon: 'nav',
        action: () => {
          onClose();
          onNavigate('governance');
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Contact Desk & Direct Inquiry Form',
        hint: '#contact',
        keywords: 'email message contact support partnership call',
        icon: 'nav',
        action: () => {
          onClose();
          onNavigate('contact');
        },
      },
      {
        id: 'act-download-pdf',
        group: 'Quick Actions',
        label: 'Download Company Profile (Print PDF)',
        hint: '1-page executive deck',
        keywords: 'download pdf brochure profile print deck',
        icon: 'doc',
        action: () => {
          onClose();
          setTimeout(() => onDownloadProfile(), 120);
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: 'Copy Official Contact Email',
        hint: COMPANY_IDENTITY.contactEmail,
        keywords: 'copy email gmail contact address',
        icon: 'copy',
        action: () => handleCopy('act-copy-email', COMPANY_IDENTITY.contactEmail),
      },
      {
        id: 'act-copy-pkg',
        group: 'Quick Actions',
        label: 'Copy One Document Package ID',
        hint: 'com.pdfanalyzer.pdf_viewer_analyzer',
        keywords: 'copy package android app id one document',
        icon: 'copy',
        action: () =>
          handleCopy('act-copy-pkg', 'com.pdfanalyzer.pdf_viewer_analyzer'),
      },
      {
        id: 'act-mailto',
        group: 'Quick Actions',
        label: 'Compose Email to Mensch Inc',
        hint: 'Opens default mail client',
        keywords: 'send mail email write message',
        icon: 'mail',
        action: () => {
          onClose();
          window.location.href = `mailto:${COMPANY_IDENTITY.contactEmail}`;
        },
      },
      {
        id: 'doc-cookies',
        group: 'Governance',
        label: 'Manage Cookie & Privacy Preferences',
        hint: '0 Trackers · Essential Only',
        keywords: 'cookies trackers privacy preferences consent',
        icon: 'doc',
        action: () => {
          onClose();
          onOpenCookies();
        },
      },
      {
        id: 'doc-privacy',
        group: 'Governance',
        label: 'Read Corporate Privacy Policy',
        hint: 'Google Play compliant',
        keywords: 'privacy policy data safety gdpr',
        icon: 'doc',
        action: () => {
          onClose();
          onOpenLegal('privacy');
        },
      },
      {
        id: 'doc-distribution',
        group: 'Governance',
        label: 'Read Developer Distribution Notice',
        hint: 'Play Console disclosure',
        keywords: 'distribution google play developer',
        icon: 'doc',
        action: () => {
          onClose();
          onOpenLegal('distribution');
        },
      },
      {
        id: 'doc-terms',
        group: 'Governance',
        label: 'Read Terms of Service',
        hint: 'Software usage terms',
        keywords: 'terms legal license',
        icon: 'doc',
        action: () => {
          onClose();
          onOpenLegal('terms');
        },
      },
    ],
    [onClose, onNavigate, onOpenLegal, onOpenCookies, onDownloadProfile]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const groups = ['Navigation', 'Quick Actions', 'Governance'] as const;

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mensch Inc Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#0F0F13] border border-[#2B2B35] rounded-lg overflow-hidden shadow-2xl surface-specular"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#22222A]">
          <Search className="w-4 h-4 text-[#EF4444] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, copy email, or open compliance docs..."
            className="w-full bg-transparent text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command menu"
            className="p-1.5 text-[#8F8F99] hover:text-[#EF4444] rounded transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[380px] overflow-y-auto p-2 space-y-3">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#8F8F99]">
              No matching sections or commands for "{query}".
            </p>
          ) : (
            groups.map((groupName) => {
              const items = filtered.filter((item) => item.group === groupName);
              if (items.length === 0) return null;
              return (
                <div key={groupName}>
                  <p className="px-3 py-1.5 text-[11px] font-semibold text-[#EF4444]">
                    {groupName}
                  </p>
                  <div className="space-y-0.5">
                    {items.map((item) => {
                      const isCopied = copiedLabel === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={item.action}
                          className="w-full px-3 py-2.5 rounded-md flex items-center justify-between gap-4 text-left hover:bg-[#191920] transition-colors duration-150 group cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {item.icon === 'nav' && (
                              <ArrowRight
                                className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#EF4444] shrink-0 transition-colors"
                                aria-hidden="true"
                              />
                            )}
                            {item.icon === 'copy' &&
                              (isCopied ? (
                                <Check
                                  className="w-3.5 h-3.5 text-[#EF4444] shrink-0"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Copy
                                  className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#EF4444] shrink-0 transition-colors"
                                  aria-hidden="true"
                                />
                              ))}
                            {item.icon === 'mail' && (
                              <Mail
                                className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#EF4444] shrink-0 transition-colors"
                                aria-hidden="true"
                              />
                            )}
                            {item.icon === 'doc' && (
                              <FileText
                                className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#EF4444] shrink-0 transition-colors"
                                aria-hidden="true"
                              />
                            )}
                            <span className="text-sm font-medium text-[#E4E4E7] group-hover:text-white truncate">
                              {isCopied ? 'Copied to clipboard' : item.label}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-[#71717A] group-hover:text-[#A1A1AA] truncate max-w-[45%] shrink-0">
                            {item.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Quiet Keyboard Footer */}
        <div className="px-4 py-2.5 border-t border-[#1E1E26] bg-[#0B0B0E] flex items-center justify-between text-[11px] font-mono text-[#71717A]">
          <span>Mensch Inc Command Directory</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
