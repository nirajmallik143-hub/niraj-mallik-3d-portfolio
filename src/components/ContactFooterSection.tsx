import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { VERIFIED_LINKS } from '../data/portfolioData';
import {
  formatInquiryDraftText,
  validateInquiry,
  type InquiryFormValues,
  type SavedInquiry,
} from '../utils/portfolioLogic';
import { PWAInstallButton } from './PWAInstallButton';

const STORAGE_KEY = 'niraj-mallik-inquiry-drafts';

const INITIAL_VALUES: InquiryFormValues = {
  name: '',
  organization: '',
  topic: 'Open-Source Collaboration',
  message: '',
};

export const ContactFooterSection: React.FC = () => {
  const [values, setValues] = useState<InquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormValues, string>>>({});
  const [submittedDraft, setSubmittedDraft] = useState<SavedInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  const [savedCount, setSavedCount] = useState<number>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return 0;
      const parsed = JSON.parse(raw) as unknown;
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      return 0;
    }
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateInquiry(values);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmittedDraft(null);
      return;
    }

    setErrors({});
    const entry: SavedInquiry = {
      ...values,
      id: `inq-${Date.now()}`,
      submittedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const existing = raw ? (JSON.parse(raw) as SavedInquiry[]) : [];
      const next = [entry, ...existing].slice(0, 10);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSavedCount(next.length);
    } catch {
      // Safe fallback when storage is restricted
    }

    setSubmittedDraft(entry);
    setValues(INITIAL_VALUES);
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) return;
    const text = formatInquiryDraftText(submittedDraft);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[#07070A] px-5 pb-14 pt-20 text-[#F4F4F6] md:px-8 md:pt-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Verified Links & Statement */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#60A5FA]">
                Contact &amp; Collaboration
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-white">
                Build open, useful ideas together.
              </h2>
              <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#A4A4B2]">
                No unverified email address is listed here. Connect through the verified public links below, or prepare a collaboration brief to save locally and share via GitHub.
              </p>

              <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {[
                  { label: 'GitHub Profile', sub: 'nirajmallik143-hub', href: VERIFIED_LINKS.githubProfile },
                  { label: 'Mallik Group Website', sub: 'mallik-group-humanity.vercel.app', href: VERIFIED_LINKS.mallikGroupSite },
                  { label: 'Mallik Group GitHub', sub: 'Mallikgroup-for-Humanity', href: VERIFIED_LINKS.mallikGroupGithub },
                  { label: 'Portfolio Archive', sub: 'mallik-portfolio-2026', href: VERIFIED_LINKS.portfolio2026 },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[54px] items-center justify-between gap-4 py-3 transition-colors hover:text-[#60A5FA]"
                    >
                      <span>
                        <span className="block text-sm font-medium text-[#F4F4F6]">{link.label}</span>
                        <span className="block font-mono-data text-xs text-[#8E8E9E]">{link.sub}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9A9AA8]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <PWAInstallButton />
            </div>
          </div>

          {/* Collaboration Inquiry Form */}
          <div className="rounded-3xl border border-white/12 bg-[#0E0E15] p-6 md:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-white">
                Collaboration Inquiry
              </h3>
              {savedCount > 0 && (
                <span className="font-mono-data text-xs text-[#8E8E9E]">
                  {savedCount} brief{savedCount === 1 ? '' : 's'} saved locally
                </span>
              )}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#9A9AA8]">
              Drafts are validated and stored privately in your browser so you can copy and share them via GitHub without exposing personal data to an external server.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-name" className="block text-xs font-medium text-[#D4D4DF]">
                    Your name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Full name"
                    className="mt-2 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#090A0F] px-3.5 text-sm text-white placeholder-[#6D6D7B] focus:border-[#3B82F6]"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-org" className="block text-xs font-medium text-[#D4D4DF]">
                    Organization or team
                  </label>
                  <input
                    id="inq-org"
                    type="text"
                    value={values.organization}
                    onChange={(e) => setValues((v) => ({ ...v, organization: e.target.value }))}
                    placeholder="Optional"
                    className="mt-2 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#090A0F] px-3.5 text-sm text-white placeholder-[#6D6D7B] focus:border-[#3B82F6]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-topic" className="block text-xs font-medium text-[#D4D4DF]">
                  Collaboration topic *
                </label>
                <select
                  id="inq-topic"
                  value={values.topic}
                  onChange={(e) => setValues((v) => ({ ...v, topic: e.target.value }))}
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#090A0F] px-3.5 text-sm text-white focus:border-[#3B82F6]"
                >
                  <option value="Open-Source Collaboration">Open-Source Collaboration</option>
                  <option value="AI & Education Initiative">AI &amp; Education Initiative</option>
                  <option value="3D Web / Mobile-First Project">3D Web / Mobile-First Project</option>
                  <option value="Research Discussion">Research Discussion</option>
                </select>
                {errors.topic && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.topic}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="inq-message" className="block text-xs font-medium text-[#D4D4DF]">
                  Project or inquiry message *
                </label>
                <textarea
                  id="inq-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Describe the problem you want to solve and how we might collaborate…"
                  className="mt-2 w-full rounded-xl border border-white/12 bg-[#090A0F] p-3.5 text-sm text-white placeholder-[#6D6D7B] focus:border-[#3B82F6]"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#3B82F6] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
              >
                Save Collaboration Brief
              </button>
            </form>

            {submittedDraft && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-2xl border border-[#3B82F6]/40 bg-[#0A1020] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Brief saved locally on {submittedDraft.submittedAt}
                    </p>
                    <p className="mt-1 text-xs text-[#B4B4C2]">
                      {submittedDraft.name} · {submittedDraft.topic}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      void handleCopyDraft();
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/20 px-3.5 text-xs font-medium text-white transition-colors hover:bg-white/10"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy brief
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Final Design Statement */}
        <div className="mt-24 border-t border-white/12 pt-14">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="font-display text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
                A developer. A smartphone. A world of ideas. A technology ecosystem. A mission for humanity.
              </p>
              <p className="mt-4 text-sm text-[#9A9AA8]">
                From Redmi 12 to the digital universe. · Problem → Solve → Success · Think = Do.
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <p className="text-xs text-[#8E8E9E]">
                © 2026–2027 Niraj Mallik | Mallik Group
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
