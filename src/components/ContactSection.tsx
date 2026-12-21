import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { InquiryFormData } from '../types';
import { STUDIO_CONTACT, StudioTranslations } from '../data/studioData';

interface ContactSectionProps {
  t: StudioTranslations;
  presetServiceIndex: number | null;
  presetNote: string;
  onClearPreset: () => void;
}

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

const EMPTY_FORM: InquiryFormData = {
  fullName: '',
  email: '',
  company: '',
  country: '',
  service: '',
  budget: '',
  timeline: '',
  description: '',
};

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() ?? '';

function isFormspreeEndpoint(value: string) {
  return /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(value);
}

function buildMailtoHref(inquiry: InquiryFormData) {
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
}

function buildWhatsAppHref(inquiry: InquiryFormData) {
  const lines = [
    'Hello Malak — MK Digital Studio project inquiry:',
    `Name: ${inquiry.fullName}`,
    `Email: ${inquiry.email}`,
    inquiry.company ? `Company: ${inquiry.company}` : null,
    `Country: ${inquiry.country}`,
    `Service: ${inquiry.service}`,
    `Budget: ${inquiry.budget}`,
    inquiry.timeline ? `Timeline: ${inquiry.timeline}` : null,
    '',
    inquiry.description,
  ].filter((line): line is string => line !== null);

  return `${STUDIO_CONTACT.whatsappBase}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function ContactSection({
  t,
  presetServiceIndex,
  presetNote,
  onClearPreset,
}: ContactSectionProps) {
  const [form, setForm] = useState<InquiryFormData>(EMPTY_FORM);
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [copyStatus, setCopyStatus] = useState<'email' | 'phone' | 'failed' | null>(null);

  useEffect(() => {
    if (presetServiceIndex !== null) {
      const optionLabel = t.serviceOptions[presetServiceIndex] ?? '';
      setStatus('idle');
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
      setCopyStatus(key);
      window.setTimeout(() => {
        setCopyStatus((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      setCopyStatus('failed');
      window.setTimeout(() => setCopyStatus(null), 3000);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isFormspreeEndpoint(FORMSPREE_ENDPOINT)) {
      setStatus('unconfigured');
      return;
    }

    setStatus('submitting');
    const formValues = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formValues,
          _subject: `MK Digital Studio Inquiry — ${form.service}`,
        }),
      });

      if (!response.ok) {
        setStatus('error');
        return;
      }

      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setStatus('idle');
  };

  const updateForm = <K extends keyof InquiryFormData>(
    key: K,
    value: InquiryFormData[K]
  ) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <section
      id="contact"
      className="py-12 md:py-section-lg border-b border-light-outline-variant bg-light-surface"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-xl items-start">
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

          <div className="p-gutter-md md:p-gutter-lg rounded-md bg-soft-blush border border-light-outline-variant flex flex-col gap-3">
            <span className="font-mono text-mono-sm text-deep-burgundy">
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
                  className="inline-flex items-center gap-1 text-light-on-surface-variant hover:text-deep-burgundy cursor-pointer shrink-0"
                >
                  {copyStatus === 'email' ? (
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
                  dir="ltr"
                  className="flex items-center gap-2.5 text-deep-burgundy hover:text-primary-rose transition-colors"
                >
                  <Phone className="w-4 h-4 md:w-5 md:h-5 shrink-0" aria-hidden="true" />
                  <span>{STUDIO_CONTACT.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', STUDIO_CONTACT.phoneDisplay)}
                  aria-label={t.copyLabel}
                  className="inline-flex items-center gap-1 text-light-on-surface-variant hover:text-deep-burgundy cursor-pointer shrink-0"
                >
                  {copyStatus === 'phone' ? (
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
                <MessageSquare className="w-4 h-4 md:w-5 md:h-5 shrink-0" aria-hidden="true" />
                <span>WhatsApp · {STUDIO_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={STUDIO_CONTACT.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-deep-burgundy hover:text-primary-rose transition-colors w-fit"
              >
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
              {copyStatus === 'failed' && (
                <span role="status" className="text-error text-body-sm">
                  {t.copyFailed}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-gutter-md md:p-gutter-xl rounded-md bg-light-surface-container-low border border-light-outline-variant">
          {status === 'success' ? (
            <div className="flex flex-col gap-5 py-4" role="status" aria-live="polite">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-success text-on-success inline-flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-headline text-headline-md text-deep-burgundy">
                    {t.formSuccessTitle}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface">
                    {t.formNote}
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-sm border border-deep-burgundy text-deep-burgundy font-label text-label-lg hover:bg-soft-blush transition-colors cursor-pointer"
                >
                  {t.formSendAnother}
                </button>
                <a
                  href={STUDIO_CONTACT.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded-sm bg-success text-on-success font-label text-label-lg hover:opacity-90 transition-opacity"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{t.formSendWhatsApp}</span>
                </a>
              </div>
            </div>
          ) : (
            <>
              {status === 'idle' && !isFormspreeEndpoint(FORMSPREE_ENDPOINT) && (
                <p className="mb-4 p-3 rounded-sm border border-warning/40 bg-warning/5 text-light-on-surface font-body text-body-sm">
                  {t.formNotConfigured}
                </p>
              )}
              {(status === 'error' || status === 'unconfigured') && (
                <div
                  role="alert"
                  className="mb-4 p-3 rounded-sm border border-error/40 bg-error/5 text-error font-body text-body-sm"
                >
                  <p>
                    {status === 'unconfigured' ? t.formNotConfigured : t.formErrorMessage}
                  </p>
                  {status === 'unconfigured' && (
                    <div className="flex flex-wrap gap-4 mt-2">
                      <a
                        href={buildMailtoHref(form)}
                        className="inline-flex items-center gap-1 font-label text-label-md underline"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        {t.formSendEmail}
                      </a>
                      <a
                        href={buildWhatsAppHref(form)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-label text-label-md underline"
                      >
                        <MessageSquare className="w-4 h-4" aria-hidden="true" />
                        {t.formSendWhatsApp}
                      </a>
                    </div>
                  )}
                </div>
              )}
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-gutter-md"
              >
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.formName}
                  </span>
                  <input
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.fullName}
                    onChange={(event) => updateForm('fullName', event.target.value)}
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
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      inputMode="email"
                      value={form.email}
                      onChange={(event) => updateForm('email', event.target.value)}
                      placeholder={t.formEmailPlaceholder}
                      className="w-full ps-9 pe-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.formCompany}
                  </span>
                  <input
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={(event) => updateForm('company', event.target.value)}
                    placeholder={t.formCompanyPlaceholder}
                    className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.formCountry}
                  </span>
                  <input
                    name="country"
                    type="text"
                    autoComplete="country-name"
                    required
                    value={form.country}
                    onChange={(event) => updateForm('country', event.target.value)}
                    placeholder={t.formCountryPlaceholder}
                    className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.formService}
                  </span>
                  <select
                    name="service"
                    required
                    value={form.service}
                    onChange={(event) => updateForm('service', event.target.value)}
                    className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                  >
                    <option value="">{t.formServicePlaceholder}</option>
                    {t.serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.formBudget}
                  </span>
                  <select
                    name="budget"
                    required
                    value={form.budget}
                    onChange={(event) => updateForm('budget', event.target.value)}
                    className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                  >
                    <option value="">{t.formBudgetPlaceholder}</option>
                    {t.budgetOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="sm:col-span-2 flex flex-col gap-1">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.formTimeline}
                  </span>
                  <input
                    name="timeline"
                    type="text"
                    value={form.timeline}
                    onChange={(event) => updateForm('timeline', event.target.value)}
                    placeholder={t.formTimelinePlaceholder}
                    className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                  />
                </label>

                <label className="sm:col-span-2 flex flex-col gap-1">
                  <span className="font-label text-label-md text-deep-burgundy">
                    {t.formDesc}
                  </span>
                  <textarea
                    name="description"
                    rows={4}
                    required
                    value={form.description}
                    onChange={(event) => updateForm('description', event.target.value)}
                    placeholder={t.formDescPlaceholder}
                    className="w-full px-gutter-md py-2.5 rounded-sm bg-light-surface border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-deep-burgundy focus:ring-1 focus:ring-primary-rose focus:outline-none"
                  />
                </label>

                <label className="hidden" aria-hidden="true">
                  Leave this field empty
                  <input name="_gotcha" tabIndex={-1} autoComplete="off" />
                </label>

                <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {isFormspreeEndpoint(FORMSPREE_ENDPOINT)
                      ? t.formProviderNotice
                      : t.formReady}
                  </span>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-deep-burgundy text-light-on-primary font-label text-label-lg hover:bg-dark-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose focus-visible:ring-offset-2 focus-visible:ring-offset-warm-ivory transition-colors duration-150 whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {status === 'submitting' ? t.formSubmitting : t.formSubmit}
                    </span>
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
