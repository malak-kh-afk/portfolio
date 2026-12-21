import {
  ArrowRight,
  BarChart3,
  Globe,
  Package,
  Sparkles,
} from 'lucide-react';
import { Language, ServiceKey } from '../types';
import { SERVICES, StudioTranslations } from '../data/studioData';

interface ServicesSectionProps {
  lang: Language;
  t: StudioTranslations;
  onDiscussService: (serviceOptionIndex: number) => void;
}

function ServiceMockup({ serviceKey }: { serviceKey: ServiceKey }) {
  if (serviceKey === 'web-dev') {
    return (
      <div className="hidden md:flex rounded-sm bg-soft-blush border border-light-outline-variant p-gutter-md flex-col gap-2">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-1.5">
          <span className="font-mono text-mono-sm text-deep-burgundy">
            Responsive Storefront
          </span>
          <span className="font-mono text-mono-sm text-deep-burgundy">
            Desktop · Mobile
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2 bg-light-surface-container-low rounded-sm p-2.5 border border-light-outline-variant">
            <div className="w-12 h-1.5 bg-primary-rose rounded-full mb-2" />
            <div className="w-full h-2 bg-deep-burgundy/20 rounded-xs mb-1.5" />
            <div className="w-3/4 h-2 bg-deep-burgundy/10 rounded-xs" />
          </div>
          <div className="col-span-1 bg-deep-burgundy rounded-sm p-2.5 text-light-on-primary flex flex-col justify-between">
            <span className="font-mono text-mono-sm text-dusty-pink">CTA</span>
            <span className="font-label text-label-md">Book Now</span>
          </div>
        </div>
      </div>
    );
  }

  if (serviceKey === 'data-bi') {
    return (
      <div className="hidden md:flex rounded-sm bg-soft-blush border border-light-outline-variant p-gutter-md flex-col gap-2">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-1.5">
          <span className="font-mono text-mono-sm text-deep-burgundy">
            Executive KPI View
          </span>
          <span className="font-mono text-mono-sm text-success">Power BI · SQL</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-light-surface-container-low rounded-sm p-2 border border-light-outline-variant">
            <span className="font-mono text-mono-sm text-light-on-surface-variant block">
              Margin
            </span>
            <span className="font-headline text-headline-md text-deep-burgundy tabular-nums">
              31.4%
            </span>
          </div>
          <div className="bg-light-surface-container-low rounded-sm p-2 border border-light-outline-variant">
            <span className="font-mono text-mono-sm text-light-on-surface-variant block">
              Retention
            </span>
            <span className="font-headline text-headline-md text-deep-burgundy tabular-nums">
              84.2%
            </span>
          </div>
          <div className="bg-light-surface-container-low rounded-sm p-2 border border-light-outline-variant flex items-end gap-1 min-h-[58px]">
            <span className="flex-1 bg-dusty-pink h-4 rounded-xs" />
            <span className="flex-1 bg-primary-rose h-7 rounded-xs" />
            <span className="flex-1 bg-deep-burgundy h-10 rounded-xs" />
          </div>
        </div>
      </div>
    );
  }

  if (serviceKey === 'business-solutions') {
    return (
      <div className="hidden md:flex rounded-sm bg-soft-blush border border-light-outline-variant p-gutter-md flex-col gap-2">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-1.5">
          <span className="font-mono text-mono-sm text-deep-burgundy">
            Operations Console
          </span>
          <span className="font-mono text-mono-sm text-deep-burgundy">
            Orders &amp; Stock
          </span>
        </div>
        <div className="bg-light-surface-container-low rounded-sm border border-light-outline-variant divide-y divide-light-outline-variant font-mono text-mono-sm">
          <div className="px-2.5 py-1.5 flex items-center justify-between">
            <span className="text-deep-burgundy">#ORD-4082 · Tunis</span>
            <span className="text-success">Paid</span>
          </div>
          <div className="px-2.5 py-1.5 flex items-center justify-between">
            <span className="text-deep-burgundy">#ORD-4083 · Sfax</span>
            <span className="text-deep-burgundy">Processing</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hidden md:flex rounded-sm bg-soft-blush border border-light-outline-variant p-gutter-md flex-col gap-2">
      <div className="flex items-center justify-between border-b border-light-outline-variant pb-1.5">
        <span className="font-mono text-mono-sm text-deep-burgundy">
          Workflow Pipeline
        </span>
        <span className="font-mono text-mono-sm text-deep-burgundy">API · LLM</span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-2 text-center font-mono text-mono-sm text-deep-burgundy">
          Trigger
        </div>
        <ArrowRight className="w-4 h-4 text-deep-burgundy shrink-0" aria-hidden="true" />
        <div className="flex-1 bg-deep-burgundy text-light-on-primary rounded-sm p-2 text-center font-mono text-mono-sm">
          AI Parse
        </div>
        <ArrowRight className="w-4 h-4 text-deep-burgundy shrink-0" aria-hidden="true" />
        <div className="flex-1 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-2 text-center font-mono text-mono-sm text-deep-burgundy">
          Deliver
        </div>
      </div>
    </div>
  );
}

function ServiceIcon({ serviceKey }: { serviceKey: ServiceKey }) {
  const cls = 'w-5 h-5 text-deep-burgundy shrink-0';
  switch (serviceKey) {
    case 'web-dev':
      return <Globe className={cls} aria-hidden="true" />;
    case 'data-bi':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'business-solutions':
      return <Package className={cls} aria-hidden="true" />;
    case 'automation-ai':
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection({
  lang,
  t,
  onDiscussService,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-12 md:py-section-lg border-b border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl flex flex-col gap-6 md:gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-gutter-lg items-end">
          <div className="md:col-span-7 flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-deep-burgundy tracking-wide">
              {t.servicesEyebrow}
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-burgundy text-balance">
              {t.servicesTitle}
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              {t.servicesIntro}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-gutter-lg items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.key}
              className="h-full flex flex-col justify-between gap-4 md:gap-gutter-lg p-gutter-md md:p-gutter-lg rounded-md bg-light-surface border border-light-outline-variant hover:border-primary-rose transition-colors duration-150"
            >
              <div className="flex flex-col gap-3 md:gap-gutter-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-deep-burgundy">
                    {service.indexLabel}
                  </span>
                  <ServiceIcon serviceKey={service.key} />
                </div>

                <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-burgundy">
                  {service.title[lang]}
                </h3>

                <p className="font-body text-body-md text-light-on-surface-variant">
                  {service.description[lang]}
                </p>

                <ServiceMockup serviceKey={service.key} />

                {/* Mobile compact summary */}
                <p className="md:hidden font-mono text-mono-sm text-deep-burgundy">
                  {service.shortStack[lang]}
                </p>

                {/* Desktop deliverables list */}
                <ul className="hidden md:grid grid-cols-2 gap-x-gutter-md gap-y-1.5 pt-1 font-body text-body-sm text-light-on-surface">
                  {service.items[lang].map((item, idx) => (
                    <li
                      key={item}
                      className={`flex items-center gap-2 ${
                        service.items[lang].length % 2 === 1 &&
                        idx === service.items[lang].length - 1
                          ? 'col-span-2'
                          : ''
                      }`}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-primary-rose shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="pt-3 md:pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onDiscussService(service.inquiryServiceIndex)}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-deep-burgundy hover:text-primary-rose transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose rounded-xs"
                >
                  <span>{t.servicesDiscuss}</span>
                  <ArrowRight
                    className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0">
                  {service.timeline[lang]}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
