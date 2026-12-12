import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Mail,
  MessageSquare,
  Send,
  X,
} from 'lucide-react';
import { COMPANY_IDENTITY } from '../data/companyData';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  actionLabel?: string;
  actionType?: 'switch-direct' | 'scroll-portfolio' | 'scroll-engagement';
}

interface ChatAssistantWidgetProps {
  onNavigate: (sectionId: string) => void;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    sender: 'assistant',
    text: 'Welcome to Mensch Inc. Ask about our Android engineering services, One Document app, engagement models, or switch to Direct Message to email our team immediately.',
  },
];

const QUICK_PROMPTS = [
  'What does Mensch Inc build?',
  'One Document testing access',
  'Engagement & timelines',
  'Privacy & security',
];

function generateAssistantReply(rawInput: string): Omit<ChatMessage, 'id' | 'sender'> {
  const q = rawInput.toLowerCase();

  if (
    q.includes('email') ||
    q.includes('contact') ||
    q.includes('talk') ||
    q.includes('call') ||
    q.includes('reach') ||
    q.includes('sampark') ||
    q.includes('message')
  ) {
    return {
      text: `You can reach Mensch Inc directly at ${COMPANY_IDENTITY.contactEmail}, or use the "Direct Message" tab right here to send an instant inquiry straight to our inbox.`,
      actionLabel: 'Open Direct Message',
      actionType: 'switch-direct',
    };
  }

  if (
    q.includes('one document') ||
    q.includes('pdf') ||
    q.includes('app') ||
    q.includes('testing') ||
    q.includes('play')
  ) {
    return {
      text: 'One Document (com.pdfanalyzer.pdf_viewer_analyzer) is our native, local-first Android PDF viewer and document analyzer currently on the Google Play Internal testing track (updated 11 Dec 2026). Send us your Google Play email via Direct Message to request testing access.',
      actionLabel: 'Request Testing Access',
      actionType: 'switch-direct',
    };
  }

  if (
    q.includes('price') ||
    q.includes('cost') ||
    q.includes('model') ||
    q.includes('engagement') ||
    q.includes('timeline') ||
    q.includes('hire') ||
    q.includes('project') ||
    q.includes('quote')
  ) {
    return {
      text: 'We offer four clear models: Technical Discovery (2–4 weeks), Full-Cycle Product Engineering (milestone-based), Dedicated Engineering Retainers, and 1–2 week Play Store Privacy Audits. You can configure your scope or message us directly for an estimate.',
      actionLabel: 'View Engagement Models',
      actionType: 'scroll-engagement',
    };
  }

  if (
    q.includes('privacy') ||
    q.includes('security') ||
    q.includes('safe') ||
    q.includes('data') ||
    q.includes('offline') ||
    q.includes('nda')
  ) {
    return {
      text: 'Mensch Inc builds local-first software: zero silent document uploads, zero third-party ad SDKs, Android Storage Access Framework scoping, and full client IP/NDA protection on custom engagements.',
      actionLabel: 'Send Security Inquiry',
      actionType: 'switch-direct',
    };
  }

  if (
    q.includes('service') ||
    q.includes('build') ||
    q.includes('stack') ||
    q.includes('tech') ||
    q.includes('android') ||
    q.includes('web') ||
    q.includes('company') ||
    q.includes('what')
  ) {
    return {
      text: 'Mensch Inc is an independent software and Android engineering studio specializing in native Android utilities (Kotlin, API 26–35), on-device PDF/document systems, executive React/TypeScript web platforms, and Google Play release governance.',
      actionLabel: 'Explore Portfolio',
      actionType: 'scroll-portfolio',
    };
  }

  return {
    text: `Thanks for reaching out to Mensch Inc. For a tailored response from our engineering desk, send your question via Direct Message here or email ${COMPANY_IDENTITY.contactEmail} directly.`,
    actionLabel: 'Send Direct Message Now',
    actionType: 'switch-direct',
  };
}

export function ChatAssistantWidget({ onNavigate }: ChatAssistantWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'assistant' | 'direct'>('assistant');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Instant Direct Message state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [directMessage, setDirectMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [directError, setDirectError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && activeTab === 'assistant') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, activeTab]);

  const sendChatMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const reply = generateAssistantReply(trimmed);
    const botMsg: ChatMessage = {
      id: `bot-${Date.now() + 1}`,
      sender: 'assistant',
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleChatSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendChatMessage(input);
  };

  const handleMessageAction = (actionType?: ChatMessage['actionType']) => {
    if (actionType === 'switch-direct') {
      setActiveTab('direct');
    } else if (actionType === 'scroll-portfolio') {
      setIsOpen(false);
      onNavigate('portfolio');
    } else if (actionType === 'scroll-engagement') {
      setIsOpen(false);
      onNavigate('engagement');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_IDENTITY.contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleDirectSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDirectError(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (name.trim().length < 2) {
      setDirectError('Please enter your name.');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setDirectError('Please enter a valid email address.');
      return;
    }
    if (directMessage.trim().length < 6) {
      setDirectError('Please write a short message.');
      return;
    }

    setSending(true);
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(COMPANY_IDENTITY.contactEmail)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            category: 'Instant Chat Desk Inquiry',
            message: directMessage.trim(),
            _subject: `[Mensch Inc Instant Desk] Message from ${name.trim()}`,
            _replyto: email.trim(),
            _template: 'table',
            _captcha: 'false',
            _honey: '',
          }),
        }
      );

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && data.success === 'false')) {
        setDirectError(
          data?.message ||
            'Could not send right now. Please click Email Us below to send directly.'
        );
        return;
      }

      setSentSuccess(true);
      setName('');
      setEmail('');
      setDirectMessage('');
    } catch {
      setDirectError('Network error. Please use the direct email link below.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Open Assistant & Instant Contact Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Mensch Inc Instant Contact Assistant"
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[390px] bg-[#0F0F13] border border-white/15 rounded-lg overflow-hidden shadow-2xl surface-specular flex flex-col max-h-[74vh]"
        >
          {/* Header */}
          <div className="px-4 py-3.5 border-b border-white/[0.08] bg-[#0B0B0F] flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-sm font-bold text-white">
                Mensch <span className="text-[#EF4444]">Inc</span> Assistant
              </p>
              <p className="text-[11px] text-white/50">
                Instant answers · Direct inbox dispatch
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="w-9 h-9 inline-flex items-center justify-center rounded-md text-white/60 hover:text-[#EF4444] hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Segmented Switcher */}
          <div className="px-3 py-2 border-b border-white/[0.08] bg-[#0D0D11] grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('assistant')}
              className={`py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                activeTab === 'assistant'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Instant Chat
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('direct');
                setSentSuccess(false);
                setDirectError(null);
              }}
              className={`py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                activeTab === 'direct'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Direct Message
            </button>
          </div>

          {/* TAB 1: INSTANT CHAT */}
          {activeTab === 'assistant' && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[240px] max-h-[340px]">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-md px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed break-words ${
                        msg.sender === 'user'
                          ? 'bg-[#DC2626] text-white'
                          : 'bg-[#17171D] border border-white/[0.07] text-white/85'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {msg.actionLabel && msg.actionType && (
                      <button
                        type="button"
                        onClick={() => handleMessageAction(msg.actionType)}
                        className="mt-1.5 text-xs font-semibold text-[#EF4444] hover:text-[#F87171] transition-colors cursor-pointer"
                      >
                        {msg.actionLabel} →
                      </button>
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Topic Buttons */}
              <div className="px-3 py-2 border-t border-white/[0.06] bg-[#0B0B0E] flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendChatMessage(prompt)}
                    className="px-2.5 py-1 text-[11px] font-medium text-white/75 hover:text-white bg-[#16161C] hover:bg-[#DC2626] border border-white/10 hover:border-[#DC2626] rounded transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Chat Input */}
              <form
                onSubmit={handleChatSubmit}
                className="p-3 border-t border-white/[0.08] bg-[#09090D] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about services, apps, or contact..."
                  className="flex-1 bg-[#14141A] border border-white/10 focus:border-[#EF4444] rounded-md px-3 py-2 text-xs text-white placeholder:text-white/40"
                />
                <button
                  type="submit"
                  aria-label="Send chat question"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white transition-colors shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </form>
            </>
          )}

          {/* TAB 2: DIRECT EMAIL DISPATCH */}
          {activeTab === 'direct' && (
            <div className="p-4 overflow-y-auto space-y-4">
              {/* One-Click Direct Email Strip */}
              <div className="p-3 bg-[#09090D] border border-white/10 rounded-md flex items-center justify-between gap-2">
                <a
                  href={`mailto:${COMPANY_IDENTITY.contactEmail}`}
                  className="font-mono text-[11px] text-[#EF4444] hover:text-[#F87171] truncate"
                  title={COMPANY_IDENTITY.contactEmail}
                >
                  {COMPANY_IDENTITY.contactEmail}
                </a>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy official email"
                    className="p-1.5 text-white/60 hover:text-white rounded cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-[#EF4444]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <a
                    href={`mailto:${COMPANY_IDENTITY.contactEmail}`}
                    aria-label="Open mail client"
                    className="p-1.5 text-white/60 hover:text-[#EF4444] rounded"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {sentSuccess ? (
                <div className="py-4 space-y-3">
                  <p className="font-mono text-xs font-semibold text-[#EF4444]">
                    Message Delivered
                  </p>
                  <p className="text-sm text-white/85 leading-relaxed">
                    Your inquiry has been sent directly to{' '}
                    <span className="font-mono text-xs text-white break-all">
                      {COMPANY_IDENTITY.contactEmail}
                    </span>
                    . We will reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSentSuccess(false)}
                    className="px-3.5 py-2 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-md transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDirectSubmit} noValidate className="space-y-3">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name *"
                    className="w-full bg-[#09090D] border border-white/10 focus:border-[#EF4444] rounded-md px-3 py-2 text-xs text-white placeholder:text-white/40"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email *"
                    className="w-full bg-[#09090D] border border-white/10 focus:border-[#EF4444] rounded-md px-3 py-2 text-xs text-white placeholder:text-white/40"
                  />
                  <textarea
                    rows={3}
                    required
                    value={directMessage}
                    onChange={(e) => setDirectMessage(e.target.value)}
                    placeholder="How can Mensch Inc help you? *"
                    className="w-full bg-[#09090D] border border-white/10 focus:border-[#EF4444] rounded-md px-3 py-2 text-xs text-white placeholder:text-white/40 resize-none"
                  />

                  {directError && (
                    <p role="alert" className="text-[11px] text-[#F87171]">
                      Error: {directError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full py-2.5 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                  >
                    {sending ? 'Sending...' : 'Send Directly to Mensch Inc'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      )}

      {/* Compact Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Mensch Inc Assistant' : 'Open Mensch Inc Instant Contact Assistant'}
        className="ml-auto h-11 px-4 inline-flex items-center gap-2 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-semibold shadow-lg border border-white/15 transition-colors duration-150 whitespace-nowrap cursor-pointer"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4" aria-hidden="true" />
            Close
          </>
        ) : (
          <>
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            Ask Mensch Inc
          </>
        )}
      </button>
    </div>
  );
}
