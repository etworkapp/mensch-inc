import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { FileText, Search, ShieldCheck, Upload } from 'lucide-react';
import {
  PREVIEW_SAMPLE_DOCUMENTS,
  type PreviewSampleDocument,
} from '../data/companyData';

type InspectorTab = 'reader' | 'outline' | 'privacy';

export function InteractiveProductPreview() {
  const [selectedDocId, setSelectedDocId] = useState<string>(PREVIEW_SAMPLE_DOCUMENTS[0].id);
  const [customDoc, setCustomDoc] = useState<PreviewSampleDocument | null>(null);
  const [activeTab, setActiveTab] = useState<InspectorTab>('reader');
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadNote, setUploadNote] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeDoc = useMemo<PreviewSampleDocument>(() => {
    if (selectedDocId === 'custom' && customDoc) return customDoc;
    return (
      PREVIEW_SAMPLE_DOCUMENTS.find((d) => d.id === selectedDocId) ??
      PREVIEW_SAMPLE_DOCUMENTS[0]
    );
  }, [selectedDocId, customDoc]);

  const matchedExcerpts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeDoc.excerpts;
    return activeDoc.excerpts.filter(
      (item) =>
        item.heading.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q)
    );
  }, [activeDoc, searchQuery]);

  const handleLocalFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const formattedSize =
      sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(2)} MB` : `${sizeKb} KB`;

    const isPlainText =
      file.type.startsWith('text/') ||
      /\.(txt|md|json|csv|log)$/i.test(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : '';
      let parsedVersion = 'Local Document';
      let estimatedPages = Math.max(1, Math.round(file.size / 22000));
      let excerpts: PreviewSampleDocument['excerpts'];
      let wordCount = 0;

      if (isPlainText && raw.trim().length > 0) {
        const words = raw.trim().split(/\s+/);
        wordCount = words.length;
        estimatedPages = Math.max(1, Math.ceil(wordCount / 320));
        const chunks = raw
          .split(/\n{2,}/)
          .map((c) => c.trim())
          .filter(Boolean)
          .slice(0, 3);
        excerpts = chunks.map((chunk, idx) => ({
          page: idx + 1,
          heading: `Local Segment ${idx + 1}`,
          text: chunk.slice(0, 340) + (chunk.length > 340 ? '…' : ''),
        }));
      } else {
        const headerMatch = raw.match(/%PDF-(\d\.\d)/);
        parsedVersion = headerMatch ? `PDF ${headerMatch[1]}` : 'Binary Document';
        const pageMatches = raw.match(/\/Type\s*\/Page\b/g);
        if (pageMatches && pageMatches.length > 0) {
          estimatedPages = pageMatches.length;
        }
        wordCount = estimatedPages * 260;
        excerpts = [
          {
            page: 1,
            heading: 'Header & Binary Structure Verified Locally',
            text: `File "${file.name}" (${formattedSize}) was inspected exclusively inside your browser’s local memory. Header signature detected: ${parsedVersion}. Zero bytes were transmitted to any remote server.`,
          },
          {
            page: Math.min(2, estimatedPages),
            heading: 'Scoped Read-Only Processing',
            text: `On Android inside One Document (com.pdfanalyzer.pdf_viewer_analyzer), this file renders via hardware tile caching and Android Storage Access Framework without requesting broad device storage permissions.`,
          },
        ];
      }

      const nextDoc: PreviewSampleDocument = {
        id: 'custom',
        fileName: file.name,
        fileSize: formattedSize,
        pdfVersion: parsedVersion,
        pageCount: estimatedPages,
        wordCount,
        readTime: `${Math.max(1, Math.ceil(wordCount / 240))} min`,
        author: 'Local Device File',
        encrypted: 'Read-Only Local Sandbox',
        outline: excerpts.map((ex, idx) => ({
          section: `${idx + 1}. ${ex.heading}`,
          page: ex.page,
        })),
        excerpts,
      };

      setCustomDoc(nextDoc);
      setSelectedDocId('custom');
      setSearchQuery('');
      setActiveTab('reader');
      setUploadNote(`Inspected "${file.name}" locally in browser memory · 0 KB uploaded`);
    };

    if (isPlainText) {
      reader.readAsText(file.slice(0, 65536));
    } else {
      reader.readAsBinaryString(file.slice(0, 262144));
    }
    event.target.value = '';
  };

  return (
    <div className="mb-16 bg-[#0F0F13] border border-white/[0.08] rounded-lg overflow-hidden surface-specular">
      {/* Header Row */}
      <div className="px-6 sm:px-8 py-5 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#EF4444] mb-1">
            Interactive Product Sandbox · One Document
          </p>
          <h3 className="font-display text-lg sm:text-xl font-bold text-white">
            Test local-first document inspection right in your browser.
          </h3>
          <p className="text-xs text-white/55 mt-1">
            Switch sample enterprise PDFs or load a local file from your device—100% client-side, 0 KB uploaded.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt,.md,.csv,.json"
            onChange={handleLocalFileSelect}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-[#1A1A22] hover:bg-[#DC2626] border border-white/15 hover:border-[#DC2626] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            Inspect Local File
          </button>
        </div>
      </div>

      {/* Interactive Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
        {/* Left: Document Selector & Telemetry Verification */}
        <div className="lg:col-span-4 p-6 flex flex-col justify-between gap-6 bg-[#0B0B0F]">
          <div>
            <p className="text-xs font-semibold text-white/55 mb-3">
              Select Sample Document
            </p>
            <div className="space-y-2">
              {PREVIEW_SAMPLE_DOCUMENTS.map((doc) => {
                const isSelected = selectedDocId === doc.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => {
                      setSelectedDocId(doc.id);
                      setSearchQuery('');
                      setUploadNote(null);
                    }}
                    className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#171012] border-[#991B1B] text-white'
                        : 'bg-[#101015] border-white/[0.07] text-white/70 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-xs font-semibold truncate">
                        {doc.fileName}
                      </span>
                      <span className="font-mono text-[11px] text-[#EF4444] shrink-0 tabular-nums">
                        {doc.fileSize}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/45 font-mono tabular-nums">
                      {doc.pdfVersion} · {doc.pageCount} pages · {doc.readTime}
                    </p>
                  </button>
                );
              })}

              {customDoc && (
                <button
                  type="button"
                  onClick={() => setSelectedDocId('custom')}
                  className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer ${
                    selectedDocId === 'custom'
                      ? 'bg-[#171012] border-[#991B1B] text-white'
                      : 'bg-[#101015] border-white/[0.07] text-white/70 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-semibold truncate">
                      {customDoc.fileName}
                    </span>
                    <span className="font-mono text-[11px] text-[#EF4444] shrink-0 tabular-nums">
                      {customDoc.fileSize}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/45 font-mono tabular-nums">
                    Your Local File · {customDoc.pageCount} pages
                  </p>
                </button>
              )}
            </div>
          </div>

          {/* Local Execution Proof Summary */}
          <div className="pt-5 border-t border-white/[0.08] space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-white/50">Network Egress</span>
              <span className="font-mono font-semibold text-[#EF4444] tabular-nums">
                0 KB (Offline Local)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/50">Parsed Words</span>
              <span className="font-mono text-white tabular-nums">
                {activeDoc.wordCount.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/50">Document Spec</span>
              <span className="font-mono text-white">{activeDoc.pdfVersion}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/50">Access Scope</span>
              <span className="font-mono text-white/80">Read-Only URI</span>
            </div>
          </div>
        </div>

        {/* Right: Simulated One Document Dark Viewport */}
        <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-between bg-[#08080B]">
          <div>
            {/* Device Viewport Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-white/[0.08]">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-4 h-4 text-[#EF4444] shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs sm:text-sm font-semibold text-white truncate">
                  {activeDoc.fileName}
                </span>
              </div>

              <div
                role="tablist"
                aria-label="One Document preview modes"
                className="inline-flex items-center gap-1 p-1 bg-[#121217] border border-white/10 rounded-md self-start sm:self-auto shrink-0"
              >
                {(
                  [
                    { id: 'reader', label: 'Reader' },
                    { id: 'outline', label: 'Outline' },
                    { id: 'privacy', label: 'Privacy Audit' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#DC2626] text-white'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {uploadNote && (
              <p className="mb-4 text-xs font-mono text-[#EF4444]">{uploadNote}</p>
            )}

            {/* TAB: READER + INSTANT PHRASE SEARCH */}
            {activeTab === 'reader' && (
              <div>
                <div className="relative mb-5">
                  <Search
                    className="w-3.5 h-3.5 text-white/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search phrases locally (e.g. Android, offline, telemetry, LRU)..."
                    className="w-full bg-[#111116] border border-white/10 focus:border-[#EF4444] rounded-md pl-9 pr-24 py-2 text-xs text-white placeholder:text-white/40"
                  />
                  <span className="font-mono text-[11px] text-white/45 absolute right-3 top-1/2 -translate-y-1/2 tabular-nums">
                    {matchedExcerpts.length} match{matchedExcerpts.length === 1 ? '' : 'es'}
                  </span>
                </div>

                {matchedExcerpts.length === 0 ? (
                  <div className="py-10 text-center border border-white/[0.06] rounded-md bg-[#0E0E12]">
                    <p className="text-sm text-white/65">
                      No clauses match "{searchQuery}" in {activeDoc.fileName}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="mt-2 text-xs font-semibold text-[#EF4444] hover:text-white cursor-pointer"
                    >
                      Clear Search
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {matchedExcerpts.map((item) => (
                      <div
                        key={item.heading}
                        className="p-4 sm:p-5 bg-[#0F0F14] border border-white/[0.07] rounded-md"
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h4 className="font-display text-sm font-bold text-white">
                            {item.heading}
                          </h4>
                          <span className="font-mono text-[11px] text-[#EF4444] shrink-0 tabular-nums">
                            Page {item.page} / {activeDoc.pageCount}
                          </span>
                        </div>
                        <p className="text-xs sm:text-[13px] text-white/70 leading-[1.68]">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: STRUCTURAL OUTLINE */}
            {activeTab === 'outline' && (
              <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
                {activeDoc.outline.map((entry) => (
                  <div
                    key={entry.section}
                    className="py-3.5 flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="text-white/85 font-medium">{entry.section}</span>
                    <span className="font-mono text-xs text-[#EF4444] tabular-nums shrink-0">
                      p. {entry.page}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* TAB: LOCAL PRIVACY AUDIT */}
            {activeTab === 'privacy' && (
              <div className="space-y-4">
                <div className="p-5 bg-[#0F0F14] border border-white/[0.08] rounded-md space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <ShieldCheck className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
                    <span>Verified Zero-Upload Local Inspection</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-white/65 leading-relaxed">
                    Every parsing operation in One Document runs strictly on the Android handset.
                    No external OCR relay, analytics SDK, or cloud cache touches your document.
                  </p>
                  <div className="pt-3 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div>
                      <p className="text-white/45 mb-0.5">Encryption</p>
                      <p className="font-mono text-white">{activeDoc.encrypted}</p>
                    </div>
                    <div>
                      <p className="text-white/45 mb-0.5">Author Field</p>
                      <p className="font-mono text-white">{activeDoc.author}</p>
                    </div>
                    <div>
                      <p className="text-white/45 mb-0.5">Ad SDKs</p>
                      <p className="font-mono text-[#EF4444] font-semibold">0 Bundled</p>
                    </div>
                    <div>
                      <p className="text-white/45 mb-0.5">Cloud Upload</p>
                      <p className="font-mono text-[#EF4444] font-semibold">0 KB</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-white/45">
            <span>Package · com.pdfanalyzer.pdf_viewer_analyzer</span>
            <span>Simulated from One Document local architecture</span>
          </div>
        </div>
      </div>
    </div>
  );
}
