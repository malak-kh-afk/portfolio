import { Language } from '../types';
import { ADVANTAGE_ITEMS, PROCESS_STEPS, StudioTranslations } from '../data/studioData';

interface AdvantageAndProcessProps {
  lang: Language;
  t: StudioTranslations;
}

export function AdvantageAndProcess({ lang, t }: AdvantageAndProcessProps) {
  return (
    <>
      {/* Studio Advantage */}
      <section className="py-12 md:py-section-lg border-b border-light-outline-variant bg-soft-blush">
        <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-3 md:gap-gutter-md">
            <span className="font-mono text-mono-sm text-deep-burgundy tracking-wide">
              {t.advantageEyebrow}
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-burgundy text-balance">
              {t.advantageTitle}
            </h2>
            <p className="hidden md:block font-body text-body-lg text-light-on-surface-variant text-pretty">
              {t.advantageIntro}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
            {ADVANTAGE_ITEMS.map((item) => (
              <div
                key={item.num}
                className="py-4 md:py-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-gutter-md items-baseline"
              >
                <span className="hidden md:block md:col-span-2 font-mono text-mono-sm text-deep-burgundy tabular-nums">
                  {item.num}
                </span>
                <h3 className="md:col-span-4 font-headline text-headline-sm text-deep-burgundy">
                  {item.title[lang]}
                </h3>
                <p className="md:col-span-6 font-body text-body-sm md:text-body-md text-light-on-surface">
                  {item.body[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-12 md:py-section-lg border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl flex flex-col gap-6 md:gap-gutter-xl">
          <div className="flex flex-col gap-1 max-w-2xl">
            <span className="font-mono text-mono-sm text-deep-burgundy tracking-wide">
              {t.processEyebrow}
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-burgundy">
              {t.processTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-gutter-lg items-stretch">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className={`h-full p-4 md:p-gutter-lg rounded-md flex flex-col gap-2 md:gap-gutter-md ${
                  step.highlight
                    ? 'bg-deep-burgundy text-light-on-primary'
                    : 'bg-light-surface-container-low border border-light-outline-variant'
                }`}
              >
                <span
                  className={`font-mono text-mono-sm tabular-nums ${
                    step.highlight ? 'text-dusty-pink' : 'text-deep-burgundy'
                  }`}
                >
                  {step.eyebrow[lang]}
                </span>
                <h3
                  className={`font-headline text-headline-sm md:text-headline-md ${
                    step.highlight ? 'text-light-on-primary' : 'text-deep-burgundy'
                  }`}
                >
                  {step.title[lang]}
                </h3>
                <p
                  className={`hidden sm:block font-body text-body-sm md:text-body-md ${
                    step.highlight ? 'text-soft-blush' : 'text-light-on-surface-variant'
                  }`}
                >
                  {step.body[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
