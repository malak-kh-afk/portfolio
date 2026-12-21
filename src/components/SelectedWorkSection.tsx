import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { Language, ProjectId, ProjectScreenshot } from '../types';
import { PROJECTS, StudioTranslations } from '../data/studioData';
import { ProjectMockup } from './ProjectMockups';

interface SelectedWorkSectionProps {
  lang: Language;
  t: StudioTranslations;
  onViewCaseStudy: (id: ProjectId) => void;
  onViewAllPortfolio: () => void;
}

export function SelectedWorkSection({
  lang,
  t,
  onViewCaseStudy,
  onViewAllPortfolio,
}: SelectedWorkSectionProps) {
  const [lightboxShot, setLightboxShot] = useState<ProjectScreenshot | null>(null);

  useEffect(() => {
    if (!lightboxShot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxShot(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxShot]);

  return (
    <section
      id="work"
      className="py-12 md:py-section-lg border-b border-light-outline-variant bg-light-surface"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl flex flex-col gap-6 md:gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-gutter-lg items-end">
          <div className="md:col-span-7 flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-deep-burgundy tracking-wide">
              {t.workEyebrow}
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-burgundy text-balance">
              {t.workTitle}
            </h2>
          </div>
          <div className="md:col-span-5 flex flex-col gap-2">
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              {t.workDesc}
            </p>
            <p className="hidden md:block font-mono text-mono-sm text-deep-burgundy">
              {t.workNote}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-gutter-lg items-stretch">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="h-full flex flex-col justify-between gap-4 md:gap-gutter-lg p-gutter-md md:p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant hover:border-deep-burgundy transition-colors duration-150"
            >
              <div className="flex flex-col gap-3 md:gap-gutter-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    Project {project.index} · {project.categoryLabel[lang]}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant text-end leading-tight max-w-[45%]">
                    {project.origin === 'client'
                      ? t.originClient
                      : project.origin === 'founder'
                      ? t.originFounder
                      : project.origin === 'academic'
                      ? t.originAcademic
                      : t.originCollaborative}
                  </span>
                </div>

                <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-burgundy">
                  {project.title[lang]}
                </h3>

                <span
                  className={`font-mono text-mono-sm font-medium ${
                    project.status === 'live'
                      ? 'text-success'
                      : project.status === 'in-development'
                      ? 'text-warning'
                      : 'text-deep-burgundy'
                  }`}
                >
                  {project.status === 'live'
                    ? t.statusLive
                    : project.status === 'in-development'
                    ? t.statusInDevelopment
                    : t.statusCompleted}
                </span>

                <ProjectMockup
                  projectId={project.id}
                  variant="compact"
                  onZoomImage={setLightboxShot}
                />

                <p className="font-body text-body-md text-light-on-surface">
                  {project.shortSummary[lang]}
                </p>

                <p className="font-mono text-mono-sm text-deep-burgundy">
                  {project.stack.join(' · ')}
                </p>
              </div>

              <footer className="pt-3 md:pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onViewCaseStudy(project.id)}
                  className="font-label text-label-lg text-deep-burgundy hover:text-primary-rose inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose rounded-xs"
                >
                  <span>{t.workViewCase}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-mono-sm text-success hover:underline inline-flex items-center gap-1 font-medium"
                    >
                      <span>
                        {project.liveLabel === 'app' ? t.liveAppLabel : t.liveSiteLabel}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-mono-sm text-light-on-surface-variant hover:text-deep-burgundy inline-flex items-center gap-1 transition-colors duration-150"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </footer>
            </article>
          ))}
        </div>

        <div className="flex justify-center md:justify-start pt-2">
          <button
            type="button"
            onClick={onViewAllPortfolio}
            className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-sm bg-transparent border border-deep-burgundy text-deep-burgundy font-label text-label-lg hover:bg-soft-blush transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose"
          >
            <span>{t.workViewAll}</span>
            <ArrowRight
              className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Screenshot Lightbox */}
      {lightboxShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxShot.label}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-charcoal/85 backdrop-blur-xs"
          onClick={() => setLightboxShot(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 text-warm-ivory">
              <div className="flex flex-col">
                <span className="font-headline text-headline-md">{lightboxShot.label}</span>
                <span className="font-body text-body-sm text-soft-blush">
                  {lightboxShot.caption}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxShot(null)}
                aria-label={t.caseClose}
                className="w-10 h-10 rounded-sm border border-warm-ivory/30 text-warm-ivory hover:bg-warm-ivory/10 inline-flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="rounded-md overflow-hidden border border-warm-ivory/20 bg-dark-charcoal">
              <img
                src={lightboxShot.src}
                alt={lightboxShot.caption}
                className="w-full max-h-[80vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
