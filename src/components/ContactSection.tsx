import { FormEvent, useEffect, useState } from 'react';
import {
  Briefcase,
  Check,
  Code2,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  Send,
  Trash2,
} from 'lucide-react';
import { InquiryFormData, Language, SubmittedInquiry } from '../types';
import { STUDIO_CONTACT, StudioTranslations } from '../data/studioData';

const STORAGE_KEY = 'mk_studio_inquiries_v1';

interface ContactSectionProps {
  lang: Language;
  t: StudioTranslations;
  presetServiceIndex: number | null;
  presetNote: string;
  onClearPreset: () => void;
}

function loadSavedInquiries(): SubmittedInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ContactSection({
  lang,
  t,
  presetServiceIndex,
  presetNote,
  onClearPreset,
}: ContactSectionProps) {
  const [form, setForm] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    company: '',
    country: '',
    service: '',
    budget: '',
    timeline: '',
    description: '',
  });
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SubmittedInquiry[]>(() =>
    loadSavedInquiries()
  );
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (presetServiceIndex !== null) {
      const optionLabel = t.serviceOptions[presetServiceIndex] ?? '';
      setSubmitted(null);
      setForm((prev) => ({
        ...prev,
        service: optionLabel,
        description: presetNote || prev.description,
      }));
      onClearPreset();
    }
  }, [presetServiceIndex, presetNote, t.serviceOptions, onClearPreset]);

  const handleCopy = async (key: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const record: SubmittedInquiry = {
      ...form,
      id: `INQ-${Date.now().toString().slice(-5)}`,
      submittedAt: new Date().toLocaleDateString(
        lang === 'ar' ? 'ar-TN' : lang === 'fr' ? 'fr-FR' : 'en-US',
        { year: 'numeric', month: 'short', day: 'numeric' }
      ),
    };
    const next = [record, ...savedInquiries].slice(0, 5);
    setSavedInquiries(next);
    setSubmitted(record);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues.
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setForm({
      fullName: '',
      email: '',
      company: '',
      country: '',
      service: '',
      budget: '',
      timeline: '',
      description: '',
    });
  };

  const handleClearRecent = () => {
    setSavedInquiries([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage issues.
    }
  };

  const buildMailtoHref = (inquiry: SubmittedInquiry) => {
    const subject = `MK Digital Studio Inquiry — ${inquiry.service || 'New Project'} (${inquiry.fullName})`;
    const bodyLines = [
      `Name: ${inquiry.fullName}`,
      `Email: ${inquiry.email}`,
      inquiry.company ? `Company: ${inquiry.company}` : null,
      `Country: ${inquiry.country}`,
      `Service: ${inquiry.service}`,
      `Budget: ${inquiry.budget}`,
      inquiry.timeline ? `Timeline: ${inquiry.timeline}` : null,
      '',
      'Project Description:',
      inquiry.description,
    ].filter((line): line is string => line !== null);

    return `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const buildWhatsAppHref = (inquiry: SubmittedInquiry) => {
    const lines = [
      `Hello Malak — MK Digital Studio inquiry (${inquiry.id}):`,
      `Name: ${inquiry.fullName}`,
      inquiry.company ? `Company: ${inquiry.company}` : null,
      `Country: ${inquiry.country}`,
      `Service: ${inquiry.service}`,
      `Budget: ${inquiry.budget}`,
      inquiry.timeline ? `Timeline: ${inquiry.timeline}` : null,
      '',
      inquiry.description,
    ].filter((line): line is string => line !== null);

    return `${STUDIO_CONTACT.whatsappBase}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <section
      id="contact"
      className="py-12 md:py-section-lg border-b border-light-outline-variant bg-light-surface"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-xl items-start">
        {/* Left Context & Direct Channels */}
        <div className="lg:col-span-5 flex flex-col gap-5 md:gap-gutter-lg">
          <div className="flex flex-col gap-2 md:gap-gutter-sm">
            <span className="font-mono text-mono-sm text-deep-burgundy tracking-wide">
              {t.contactEyebrow}
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-burgundy text-balance">
              {t.contactTitle}
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              {t.contactDesc}
            </p>
          </div>

          <div className="p-gutter-md md:p-gutter-lg rounded-md bg-soft-blush border border-light-outline-variant flex flex-col gap-3 md:gap-gutter-md">
            <span className="font-mono text-mono-sm text-deep-burgundy tracking-wide">
              {t.contactChannels}
            </span>
            <div className="flex flex-col gap-3 font-body text-body-sm md:text-body-md">
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="flex items-center gap-2.5 text-deep-burgundy hover:text-primary-rose transition-colors min-w-0"
                >
                  <Mail className="w-4 h-4 md:w-5 md:h-5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{STUDIO_CONTACT.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('email', STUDIO_CONTACT.email)}
                  aria-label={t.copyLabel}
                  className="inline-flex items-center gap-1 font-mono text-mono-sm text-light-on-surface-variant hover:text-deep-burgundy shrink-0 cursor-pointer"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                      <span className="text-success">{t.copiedLabel}</span>
                    </>
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="flex items-center gap-2.5 text-deep-burgundy hover:text-primary-rose transition-colors"
                >
                  <Phone className="w-4 h-4 md:w-5 md:h-5 shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    {STUDIO_CONTACT.phoneDisplay}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', STUDIO_CONTACT.phoneDisplay)}
                  aria-label={t.copyLabel}
                  className="inline-flex items-center gap-1 font-mono text-mono-sm text-light-on-surface-variant hover:text-deep-burgundy shrink-0 cursor-pointer"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                      <span className="text-success">{t.copiedLabel}</span>
                    </>
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <a
                href={STUDIO_CONTACT.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-deep-burgundy hover:text-primary-rose transition-colors w-fit"
              >
                <MessageSquare
                  className="w-4 h-4 md:w-5 md:h-5 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  WhatsApp —{' '}
                  <span dir="ltr" className="tabular-nums">
                    {STUDIO_CONTACT.phoneDisplay}
                  </span>
                </span>
              </a>

              <a
                href={STUDIO_CONTACT.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-deep-burgundy hover:text-primary-rose transition-colors w-fit"
              >
                <Briefcase
                  className="w-4 h-4 md:w-5 md:h-5 shrink-0"
                  aria-hidden="true"
                />
                <span>{STUDIO_CONTACT.linkedinLabel}</span>
              </a>

              <a
                href={STUDIO_CONTACT.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-deep-burgundy hover:text-primary-rose transition-colors w-fit"
              >
                <Code2 className="w-4 h-4 md:w-5 md:h-5 shrink-0" aria-hidden="true" />
                <span>{STUDIO_CONTACT.githubLabel}</span>
              </a>
            </div>
          </div>

          {savedInquiries.length > 0 && (
            <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-deep-burgundy">
                  {t.formRecentTitle} ({savedInquiries.length})
                </span>
                <button
                  type="button"
                  onClick={handleClearRecent}
                  className="inline-flex items-center gap-1 font-mono text-mono-sm text-light-on-surface-variant hover:text-error transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.formClearRecent}</span>
                </button>
              </div>
              <ul className="divide-y divide-light-outline-variant text-body-sm">
                {savedInquiries.map((item) => (
                  <li
                    key={item.id}
                    className="py-2 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <span className="font-bold text-deep-burgundy block truncate">
                        {item.service}
                      </span>
                      <span className="text-light-on-surface-variant text-xs">
                        {item.fullName} · {item.submittedAt}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <a
                        href={buildWhatsAppHref(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-mono-sm text-success hover:underline"
                      >
                        WhatsApp
                      </a>
                      <a
                        href={buildMailtoHref(item)}
                        className="font-mono text-mono-sm text-deep-burgundy hover:text-primary-rose"
                      >
                        Email
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Project Inquiry Form */}
        <div className="lg:col-span-7 p-gutter-md md:p-gutter-xl rounded-md bg-light-surface-container-low border border-light-outline-variant">
          {submitted ? (
            <div className="flex flex-col gap-5 py-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-success text-on-success inline-flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-headline text-headline-md text-deep-burgundy">
                    {t.formSavedTitle}
                  </h3>
                  <p className="font-mono text-mono-sm text-light-on-surface-variant">
                    {submitted.id} · {submitted.submittedAt}
                  </p>
                </div>
              </div>

              <p className="font-body text-body-md text-light-on-surface">
                {t.formNote}
              </p>

              <div className="rounded-sm bg-soft-blush border border-light-outline-variant p-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-3 text-body-sm">
                <div>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant block">
                    {t.formName.replace(' *', '')}
                  </span>
                  <span className="font-bold text-deep-burgundy">
                    {submitted.fullName}
                  </span>
                </div>
                <div>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant block">
                    {t.formEmail.replace(' *', '')}
                  </span>
                  <span className="font-bold text-deep-burgundy">{submitted.email}</span>
                </div>
                <div>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant block">
                    {t.formService.replace(' *', '')}
                  </span>
                  <span className="font-bold text-deep-burgundy">
                    {submitted.service}
                  </span>
                </div>
                <div>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant block">
                    {t.formBudget.replace(' *', '')}
                  </span>
                  <span className="font-bold text-deep-burgundy">
                    {submitted.budget}
                  </span>
                </div>
                <div className="sm:col-span-2">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant block">
                    {t.formDesc.replace(' *', '')}
                  </span>
                  <p className="text-light-on-surface whitespace-pre-wrap">
                    {submitted.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppHref(submitted)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded-sm bg-success text-on-success font-label text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{t.formSendWhatsApp}</span>
                </a>
                <a
                  href={buildMailtoHref(submitted)}
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded-sm bg-deep-burgundy text-light-on-primary font-label text-label-lg hover:bg-dark-charcoal transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{t.formSendEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-sm border border-deep-burgundy text-deep-burgundy font-label text-label-lg hover:bg-soft-blush transition-colors whitespace-nowrap cursor-pointer"
                >
                  {t.formSendAnother}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-gutter-md"
            >
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-burgundy">
                  {t.formName}
                </span>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder={t.formNamePlaceholder}
                  className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-burgundy">
                  {t.formEmail}
                </span>
                <div className="relative flex items-center">
                  <Mail
                    aria-hidden="true"
                    className="w-4 h-4 text-light-on-surface-variant absolute start-3 pointer-events-none"
                  />
                  <input
                    type="email"
                    required
                    inputMode="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={t.formEmailPlaceholder}
                    className="w-full ps-9 pe-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                  />
                </div>
              </label>

              <label className="hidden sm:flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-burgundy">
                  {t.formCompany}
                </span>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder={t.formCompanyPlaceholder}
                  className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-burgundy">
                  {t.formCountry}
                </span>
                <input
                  type="text"
                  required
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  placeholder={t.formCountryPlaceholder}
                  className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-burgundy">
                  {t.formService}
                </span>
                <select
                  required
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                >
                  <option value="">{t.formServicePlaceholder}</option>
                  {t.serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-burgundy">
                  {t.formBudget}
                </span>
                <select
                  required
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                >
                  <option value="">{t.formBudgetPlaceholder}</option>
                  {t.budgetOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="hidden sm:flex sm:col-span-2 flex-col gap-1">
                <span className="font-label text-label-md text-deep-burgundy">
                  {t.formTimeline}
                </span>
                <input
                  type="text"
                  value={form.timeline}
                  onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                  placeholder={t.formTimelinePlaceholder}
                  className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                />
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-burgundy">
                  {t.formDesc}
                </span>
                <textarea
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder={t.formDescPlaceholder}
                  className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                />
              </label>

              <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {t.formReady}
                </span>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-deep-burgundy text-light-on-primary font-label text-label-lg hover:bg-dark-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose focus-visible:ring-offset-2 focus-visible:ring-offset-warm-ivory transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{t.formSubmit}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
