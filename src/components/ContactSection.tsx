import { useEffect, useState, type FormEvent } from 'react';
import { Check, ChevronDown, Copy, FileText, Mail } from 'lucide-react';
import {
  COMPANY_FAQ,
  COMPANY_IDENTITY,
  type LegalDocKey,
} from '../data/companyData';
import type { PrefilledScope } from './EngagementSection';

interface ContactSectionProps {
  onOpenLegal: (doc: LegalDocKey) => void;
  onOpenCookies: () => void;
  prefilledScope?: PrefilledScope | null;
}

interface InquiryFormState {
  fullName: string;
  email: string;
  organization: string;
  inquiryType: string;
  message: string;
}

interface InquiryErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

const INITIAL_FORM: InquiryFormState = {
  fullName: '',
  email: '',
  organization: '',
  inquiryType: 'General Company Inquiry',
  message: '',
};

const INQUIRY_TYPES = [
  'General Company Inquiry',
  'Enterprise & Software Partnership',
  'Android Testing Program Access',
  'Compliance, Security & Press',
];

export function ContactSection({
  onOpenLegal,
  onOpenCookies,
  prefilledScope,
}: ContactSectionProps) {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitted, setSubmitted] = useState<InquiryFormState | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!prefilledScope) return;
    setSubmitted(null);
    setSubmitError(null);
    setForm((prev) => ({
      ...prev,
      inquiryType: prefilledScope.inquiryType,
      message: prefilledScope.message,
    }));
  }, [prefilledScope]);

  const validate = (values: InquiryFormState): InquiryErrors => {
    const next: InquiryErrors = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please include a brief summary of your inquiry (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${COMPANY_IDENTITY.contactEmail}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.fullName.trim(),
            email: form.email.trim(),
            organization: form.organization.trim() || 'Not specified',
            category: form.inquiryType,
            message: form.message.trim(),
            _subject: `[Mensch Inc] ${form.inquiryType} — ${form.fullName.trim()}`,
            _replyto: form.email.trim(),
            _url: 'https://etworkapp.github.io/mensch-inc/',
            _template: 'table',
            _captcha: 'false',
            _honey: '',
          }),
        }
      );

      const data = await response.json().catch(() => null);
      const isSuccess =
        response.ok &&
        data &&
        (data.success === 'true' || data.success === true);

      if (!isSuccess) {
        const rawMsg = typeof data?.message === 'string' ? data.message : '';
        const reason = rawMsg.toLowerCase().includes('activation')
          ? `One-time FormSubmit activation required: open ${COMPANY_IDENTITY.contactEmail} (check Spam too) and click "Activate Form", then retry—or use the Email App link below.`
          : rawMsg ||
            'Direct email dispatch could not complete right now. Please try again or use the Email App link below.';
        setSubmitError(reason);
        return;
      }

      setSubmitted({ ...form });
    } catch {
      setSubmitError(
        'Network error while delivering your message. Please check your connection or use the Email App link below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitError(null);
    setSubmitted(null);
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

  const buildMailtoHref = (record: InquiryFormState) => {
    const subject = encodeURIComponent(`[Mensch Inc] ${record.inquiryType} — ${record.fullName}`);
    const body = encodeURIComponent(
      `Name: ${record.fullName}\nEmail: ${record.email}${
        record.organization.trim() ? `\nOrganization: ${record.organization}` : ''
      }\nInquiry Category: ${record.inquiryType}\n\nMessage:\n${record.message}`
    );
    return `mailto:${COMPANY_IDENTITY.contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Official Direct Email + Corporate Inquiry Form */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#EF4444] mb-3">
              Connect With Mensch Inc
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F5] leading-[1.12] mb-4">
              Inquiries, partnerships, and{' '}
              <span className="text-[#EF4444]">studio correspondence.</span>
            </h2>
            <p className="text-base text-[#A1A1AA] leading-[1.65] mb-6">
              Reach out to Mensch Inc directly by email or submit a structured inquiry below for
              software collaborations, Google Play testing invitations, or compliance verification.
            </p>

            {/* Direct Official Email Bar */}
            <div className="mb-6 bg-[#111114] border border-[#5B1818] rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#EF4444] mb-1">
                  Official Contact Email
                </p>
                <a
                  href={`mailto:${COMPANY_IDENTITY.contactEmail}`}
                  className="font-mono text-sm font-semibold text-[#F4F4F5] hover:text-[#EF4444] transition-colors break-all"
                >
                  {COMPANY_IDENTITY.contactEmail}
                </a>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#E4E4E7] hover:text-white bg-[#1A1A20] hover:bg-[#DC2626] border border-[#2C2C34] hover:border-[#DC2626] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${COMPANY_IDENTITY.contactEmail}`}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-md transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Email Us
                </a>
              </div>
            </div>

            <div className="bg-[#111114] border border-[#222228] rounded-lg p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-mono font-semibold text-[#EF4444] mb-2">
                      Message Sent
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#F4F4F5] mb-2">
                      Thank you, {submitted.fullName}.
                    </h3>
                    <p className="text-sm text-[#B4B4BC] leading-relaxed">
                      Your inquiry regarding{' '}
                      <span className="text-[#EF4444] font-medium">{submitted.inquiryType}</span>{' '}
                      has been emailed directly to{' '}
                      <span className="font-mono text-xs text-[#F4F4F5] break-all">
                        {COMPANY_IDENTITY.contactEmail}
                      </span>
                      . Mensch Inc will reply to{' '}
                      <span className="text-[#F4F4F5] font-medium">{submitted.email}</span>.
                    </p>
                  </div>

                  <div className="py-4 border-y border-[#1F1F26] space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#8F8F99]">Delivered To</span>
                      <span className="font-mono text-xs text-[#EF4444] break-all text-right">
                        {COMPANY_IDENTITY.contactEmail}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#8F8F99]">Reply-To</span>
                      <span className="font-mono text-xs text-[#F4F4F5] break-all text-right">
                        {submitted.email}
                      </span>
                    </div>
                    {submitted.organization.trim() && (
                      <div className="flex justify-between gap-4">
                        <span className="text-[#8F8F99]">Organization</span>
                        <span className="text-[#F4F4F5] text-right">
                          {submitted.organization}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Send Another Message
                    </button>

                    <a
                      href={buildMailtoHref(submitted)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#D4D4D8] hover:text-[#EF4444] border border-[#2C2C34] hover:border-[#7F1D1D] rounded-md transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Open Copy in Email App
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#E4E4E7] mb-1.5"
                    >
                      Full Name <span className="text-[#EF4444]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g. Rohan Kulkarni"
                      className="w-full bg-[#09090B] border border-[#27272F] focus:border-[#EF4444] rounded-md px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#63636E]"
                    />
                    {errors.fullName && (
                      <p role="alert" className="text-xs text-[#F87171] mt-1.5">
                        Error: {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#E4E4E7] mb-1.5"
                      >
                        Email Address <span className="text-[#EF4444]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="name@company.com"
                        className="w-full bg-[#09090B] border border-[#27272F] focus:border-[#EF4444] rounded-md px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#63636E]"
                      />
                      {errors.email && (
                        <p role="alert" className="text-xs text-[#F87171] mt-1.5">
                          Error: {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-sm font-medium text-[#E4E4E7] mb-1.5"
                      >
                        Organization / Role (Optional)
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={form.organization}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, organization: e.target.value }))
                        }
                        placeholder="Company or Independent"
                        className="w-full bg-[#09090B] border border-[#27272F] focus:border-[#EF4444] rounded-md px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#63636E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-sm font-medium text-[#E4E4E7] mb-1.5"
                    >
                      Inquiry Category
                    </label>
                    <select
                      id="contact-type"
                      value={form.inquiryType}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, inquiryType: e.target.value }))
                      }
                      className="w-full bg-[#09090B] border border-[#27272F] focus:border-[#EF4444] rounded-md px-3.5 py-2.5 text-sm text-[#F4F4F5]"
                    >
                      {INQUIRY_TYPES.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#09090B] text-[#F4F4F5]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#E4E4E7] mb-1.5"
                    >
                      Message <span className="text-[#EF4444]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share details about your collaboration, testing request, or inquiry..."
                      className="w-full bg-[#09090B] border border-[#27272F] focus:border-[#EF4444] rounded-md px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#63636E] resize-y"
                    />
                    {errors.message && (
                      <p role="alert" className="text-xs text-[#F87171] mt-1.5">
                        Error: {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 bg-[#170E10] border border-[#7F1D1D] rounded-md text-xs text-[#FCA5A5] space-y-2"
                    >
                      <p>Delivery Error: {submitError}</p>
                      <a
                        href={buildMailtoHref(form)}
                        className="inline-flex items-center gap-1.5 text-[#EF4444] hover:text-white font-semibold underline"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        Send via your Email App instead
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 disabled:cursor-not-allowed rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    {isSubmitting ? 'Sending Message...' : 'Send Message to Mensch Inc'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Company FAQ & Legal / Compliance Documentation */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-sm font-semibold text-[#EF4444] mb-3">
                Company Profile Questions
              </p>
              <h3 className="font-display text-2xl font-bold text-[#F4F4F5] mb-6">
                Key details for enterprises, partners, and reviewers.
              </h3>

              <div className="divide-y divide-[#222228] border-y border-[#222228]">
                {COMPANY_FAQ.map((item, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                        aria-expanded={isOpen}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span className="font-display text-[15px] sm:text-base font-semibold text-[#F4F4F5] group-hover:text-[#EF4444] transition-colors">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#EF4444] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-5 text-sm text-[#A1A1AA] leading-[1.68] pr-6 break-words">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Official Corporate Governance & Legal Documents */}
            <div className="bg-[#111114] border border-[#222228] rounded-lg p-6">
              <div className="flex items-center gap-2.5 mb-2">
                <FileText className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
                <h4 className="font-display text-base font-bold text-[#F4F4F5]">
                  Corporate Policies & Google Play Disclosures
                </h4>
              </div>
              <p className="text-sm text-[#A1A1AA] leading-relaxed mb-5">
                Official governance documents for{' '}
                <span className="text-[#F4F4F5] font-medium">{COMPANY_IDENTITY.name}</span>{' '}
                and all software published under our Google Play developer account. Formal
                compliance notices may be directed to{' '}
                <a
                  href={`mailto:${COMPANY_IDENTITY.contactEmail}`}
                  className="font-mono text-xs text-[#EF4444] hover:text-[#F87171] break-all"
                >
                  {COMPANY_IDENTITY.contactEmail}
                </a>
                .
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="px-3.5 py-2 text-xs font-semibold text-[#EF4444] hover:text-white bg-[#171012] hover:bg-[#DC2626] border border-[#5B1818] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Corporate Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('distribution')}
                  className="px-3.5 py-2 text-xs font-semibold text-[#D4D4D8] hover:text-[#EF4444] bg-[#18181D] border border-[#2B2B33] hover:border-[#7F1D1D] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Distribution Notice
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="px-3.5 py-2 text-xs font-semibold text-[#D4D4D8] hover:text-[#EF4444] bg-[#18181D] border border-[#2B2B33] hover:border-[#7F1D1D] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Terms of Service
                </button>
                <button
                  type="button"
                  onClick={onOpenCookies}
                  className="px-3.5 py-2 text-xs font-semibold text-[#D4D4D8] hover:text-[#EF4444] bg-[#18181D] border border-[#2B2B33] hover:border-[#7F1D1D] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Cookie Preferences (0 Trackers)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
