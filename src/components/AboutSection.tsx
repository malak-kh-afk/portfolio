import { useState } from 'react';
import { FOUNDER_PHOTO_URL, StudioTranslations } from '../data/studioData';
import { BrandMonogram } from './BrandMonogram';

interface AboutSectionProps {
  t: StudioTranslations;
}

export function AboutSection({ t }: AboutSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="py-12 md:py-section-lg border-b border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-gutter-xl items-center">
        <div className="md:col-span-5">
          <div className="rounded-md overflow-hidden border border-light-outline-variant bg-soft-blush aspect-square w-full flex items-center justify-center">
            {imageError ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-8 text-center bg-gradient-to-br from-soft-blush via-warm-ivory to-dusty-pink/40">
                <BrandMonogram variant="light" size={72} />
                <div className="flex flex-col gap-1">
                  <span className="font-display text-headline-lg text-deep-burgundy">
                    Malak Kharbech
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    Founder · MK Digital Studio
                  </span>
                </div>
              </div>
            ) : (
              <img
                src={FOUNDER_PHOTO_URL}
                alt="Malak Kharbech, Founder of MK Digital Studio"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-top"
              />
            )}
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col gap-4 md:gap-gutter-lg">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-deep-burgundy tracking-wide">
              {t.aboutEyebrow}
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-burgundy text-balance">
              {t.aboutTitle}
            </h2>
          </div>

          <div className="flex flex-col gap-3 md:gap-gutter-md font-body text-body-md md:text-body-lg text-light-on-surface max-w-prose">
            <p className="text-pretty">{t.aboutP1}</p>
            <p className="text-pretty">{t.aboutP2}</p>
            <p className="hidden md:block text-pretty">{t.aboutP3}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-gutter-md pt-4 md:pt-gutter-md border-t border-light-outline-variant">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-deep-burgundy">
                {t.aboutEduLabel}
              </span>
              <span className="font-body text-body-md text-deep-burgundy font-bold">
                {t.aboutEduVal}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-deep-burgundy">
                {t.aboutFocusLabel}
              </span>
              <span className="font-body text-body-md text-deep-burgundy font-bold">
                {t.aboutFocusVal}
              </span>
            </div>
            <div className="flex flex-col gap-1 sm:col-span-2 pt-2 border-t border-light-outline-variant/60">
              <span className="font-mono text-mono-sm text-deep-burgundy">
                {t.aboutCertsLabel}
              </span>
              <span className="font-body text-body-sm md:text-body-md text-light-on-surface">
                {t.aboutCertsVal}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
