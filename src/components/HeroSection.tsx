import { ArrowRight, ExternalLink } from 'lucide-react';
import { Language } from '../types';
import { assetUrl, StudioTranslations } from '../data/studioData';

interface HeroSectionProps {
  lang: Language;
  t: StudioTranslations;
  onStartProject: () => void;
  onExploreWork: () => void;
}

export function HeroSection({
  lang,
  t,
  onStartProject,
  onExploreWork,
}: HeroSectionProps) {
  return (
    <section id="home" className="border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl py-12 md:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-5 md:gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm">
            <span className="hidden md:inline-block w-6 h-px bg-primary-rose shrink-0" />
            <span className="font-mono text-mono-sm text-deep-burgundy tracking-wide">
              {t.heroLabel}
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-burgundy text-balance">
            {t.heroTitle}
          </h1>

          <p className="font-body text-headline-sm text-dark-charcoal text-pretty">
            {t.heroSubtitle}
          </p>

          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {t.heroDesc}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 md:gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-sm bg-deep-burgundy text-light-on-primary font-label text-label-lg hover:bg-dark-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose focus-visible:ring-offset-2 focus-visible:ring-offset-warm-ivory transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <span>{t.ctaStart}</span>
              <ArrowRight
                className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-sm bg-transparent border border-deep-burgundy text-deep-burgundy font-label text-label-lg hover:bg-soft-blush focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose focus-visible:ring-offset-2 focus-visible:ring-offset-warm-ivory transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <span>{t.ctaExplore}</span>
            </button>
          </div>

          <p className="hidden md:block font-body text-body-sm text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">
            <strong className="text-deep-burgundy">{t.heroTagline}</strong>{' '}
            <span>{t.heroSupport}</span>
          </p>
        </div>

        <div className="lg:col-span-6">
          <a
            href="https://meek-youtiao-6c5cb5.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-gutter-md md:p-gutter-lg rounded-md bg-soft-blush border border-light-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose"
          >
            <div className="relative overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface">
              <img
                src={assetUrl('github/moon_cover.jpg')}
                alt="Contemporary residential architecture featured in the Moon Architecte portfolio"
                fetchPriority="high"
                className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex items-center justify-between gap-3 pt-3">
              <div className="min-w-0">
                <span className="block font-mono text-mono-sm text-deep-burgundy">
                  {t.heroFeaturedWork}
                </span>
                <span className="block font-headline text-headline-sm text-deep-burgundy truncate">
                  Moon Architecte
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-deep-burgundy shrink-0">
                <span>{t.liveSiteLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
