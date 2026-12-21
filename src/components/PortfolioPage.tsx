import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import {
  Language,
  ProjectCategory,
  ProjectId,
  ProjectScreenshot,
} from '../types';
import { PROJECTS, ProjectDef, StudioTranslations } from '../data/studioData';
import { ProjectMockup } from './ProjectMockups';
import { ConversationBand } from './ConversationBand';

interface PortfolioPageProps {
  lang: Language;
  t: StudioTranslations;
  focusProjectId: ProjectId | null;
  onClearFocusProject: () => void;
  onBuildSimilar: (serviceOptionIndex: number, projectTitle: string) => void;
  onStartProject: () => void;
}

export function PortfolioPage({
  lang,
  t,
  focusProjectId,
  onClearFocusProject,
  onBuildSimilar,
  onStartProject,
}: PortfolioPageProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [inspectedProject, setInspectedProject] = useState<ProjectDef | null>(null);
  const [lightboxShot, setLightboxShot] = useState<ProjectScreenshot | null>(null);

  useEffect(() => {
    if (focusProjectId) {
      setFilter('all');
      const timer = window.setTimeout(() => {
        const el = document.getElementById(`case-${focusProjectId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        onClearFocusProject();
      }, 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [focusProjectId, onClearFocusProject]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightboxShot) {
          setLightboxShot(null);
        } else if (inspectedProject) {
          setInspectedProject(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectedProject, lightboxShot]);

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const filterButtons: {
    key: ProjectCategory;
    fullLabel: string;
    shortLabel: string;
  }[] = [
    {
      key: 'all',
      fullLabel: t.filterAll(PROJECTS.length),
      shortLabel: t.filterAllShort(PROJECTS.length),
    },
    { key: 'platform', fullLabel: t.filterPlatform, shortLabel: t.filterPlatformShort },
    { key: 'ai', fullLabel: t.filterAi, shortLabel: t.filterAiShort },
    { key: 'data', fullLabel: t.filterData, shortLabel: t.filterDataShort },
  ];

  return (
    <main id="projects">
      {/* Portfolio Hero */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl py-10 md:py-section-md flex flex-col gap-5 md:gap-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-gutter-xl items-end">
            <div className="lg:col-span-7 flex flex-col gap-2">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="hidden md:inline-block w-6 h-px bg-primary-rose shrink-0" />
                <span className="font-mono text-mono-sm text-deep-burgundy tracking-wide">
                  {t.portfolioEyebrow}
                </span>
              </div>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-burgundy text-balance">
                {t.portfolioTitle}
              </h1>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
                {t.portfolioDesc}
              </p>
              <p className="font-mono text-mono-sm text-deep-burgundy">
                {t.portfolioNote}
              </p>
            </div>
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-light-outline-variant">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter projects by category"
            >
              {filterButtons.map((btn) => {
                const active = filter === btn.key;
                return (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => setFilter(btn.key)}
                    aria-pressed={active}
                    className={`px-3 md:px-3.5 py-2 rounded-sm font-label text-label-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose ${
                      active
                        ? 'bg-deep-burgundy text-light-on-primary'
                        : 'bg-light-surface border border-light-outline-variant text-deep-burgundy hover:bg-soft-blush'
                    }`}
                  >
                    <span className="hidden sm:inline">{btn.fullLabel}</span>
                    <span className="sm:hidden">{btn.shortLabel}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {t.showingLabel(filteredProjects.length, PROJECTS.length)}
            </span>
          </div>
        </div>
      </section>

      {/* Case Studies List */}
      <section className="py-10 md:py-section-lg border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl flex flex-col gap-6 md:gap-section-md">
          {filteredProjects.map((project, idx) => {
            const mediaFirst = idx % 2 === 1;
            return (
              <article
                key={project.id}
                id={`case-${project.id}`}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-xl items-center p-gutter-md md:p-gutter-xl rounded-md bg-light-surface-container-low border border-light-outline-variant scroll-mt-24"
              >
                {/* Copy Column */}
                <div
                  className={`lg:col-span-6 flex flex-col gap-4 md:gap-gutter-md ${
                    mediaFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm text-deep-burgundy">
                      Case Study {project.index} · {project.categoryLabel[lang]}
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

                  <h2 className="font-display text-display-md-mobile md:text-display-md text-deep-burgundy">
                    {project.title[lang]}
                  </h2>

                  <p className="font-body text-body-md md:text-body-lg text-light-on-surface text-pretty">
                    {project.fullSummary[lang]}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-gutter-md pt-3 border-t border-light-outline-variant">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-sm text-deep-burgundy">
                        {t.caseChallenge}
                      </span>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {project.challenge[lang]}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-sm text-deep-burgundy">
                        {t.caseSolution}
                      </span>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {project.solution[lang]}
                      </p>
                    </div>
                  </div>

                  <p className="font-mono text-mono-sm text-deep-burgundy pt-1">
                    {project.stack.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 md:gap-gutter-md pt-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-gutter-md py-2.5 rounded-sm bg-deep-burgundy text-light-on-primary font-label text-label-md hover:bg-dark-charcoal transition-colors duration-150 whitespace-nowrap"
                      >
                        <span>
                          {project.liveLabel === 'app'
                            ? t.liveAppLabel
                            : t.liveSiteLabel}
                        </span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onBuildSimilar(project.inquiryServiceIndex, project.title[lang])
                        }
                        className="inline-flex items-center gap-2 px-gutter-md py-2.5 rounded-sm bg-deep-burgundy text-light-on-primary font-label text-label-md hover:bg-dark-charcoal transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose"
                      >
                        <span>{t.caseCta}</span>
                        <ArrowRight
                          className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setInspectedProject(project)}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-deep-burgundy font-label text-label-md hover:bg-soft-blush transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{t.caseInspect}</span>
                    </button>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-deep-burgundy hover:underline"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Screenshot / Gallery Column */}
                <div
                  className={`lg:col-span-6 ${
                    mediaFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ProjectMockup
                    projectId={project.id}
                    variant="detailed"
                    onZoomImage={setLightboxShot}
                  />
                  {project.demoVideoUrl && (
                    <figure className="mt-3">
                      <figcaption className="font-mono text-mono-sm text-deep-burgundy mb-2">
                        {t.demoVideoLabel}
                      </figcaption>
                      <video
                        src={project.demoVideoUrl}
                        controls
                        playsInline
                        preload="metadata"
                        poster={project.gallery?.[0]?.src}
                        aria-label={`${t.demoVideoLabel}: ${project.title[lang]}`}
                        className="w-full rounded-sm border border-light-outline-variant bg-dark-charcoal"
                      />
                    </figure>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ConversationBand
        lang={lang}
        title={t.bandTitlePortfolio}
        ctaLabel={t.ctaStart}
        onAction={onStartProject}
      />

      {/* Architecture Detail Modal */}
      {inspectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-charcoal/60 backdrop-blur-xs"
          onClick={() => setInspectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-md bg-light-surface border border-light-outline-variant p-6 md:p-gutter-xl flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm text-deep-burgundy">
                  Case Study {inspectedProject.index} ·{' '}
                  {inspectedProject.categoryLabel[lang]}
                </span>
                <h3
                  id="case-modal-title"
                  className="font-display text-headline-lg md:text-display-md text-deep-burgundy"
                >
                  {inspectedProject.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedProject(null)}
                aria-label={t.caseClose}
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant text-deep-burgundy hover:bg-soft-blush cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface">
              {inspectedProject.fullSummary[lang]}
            </p>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-deep-burgundy">
                {t.caseArchitecture}
              </span>
              <ul className="divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
                {inspectedProject.architectureNotes[lang].map((note, idx) => (
                  <li
                    key={note}
                    className="py-3 flex items-baseline gap-3 font-body text-body-md text-light-on-surface"
                  >
                    <span className="font-mono text-mono-sm text-deep-burgundy tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="font-mono text-mono-sm text-light-on-surface-variant">
              {inspectedProject.stack.join(' · ')}
            </p>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-light-outline-variant">
              {inspectedProject.liveUrl && (
                <a
                  href={inspectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-gutter-md py-2.5 rounded-sm border border-deep-burgundy text-deep-burgundy font-label text-label-md hover:bg-soft-blush transition-colors"
                >
                  <span>
                    {inspectedProject.liveLabel === 'app'
                      ? t.liveAppLabel
                      : t.liveSiteLabel}
                  </span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  const target = inspectedProject;
                  setInspectedProject(null);
                  onBuildSimilar(target.inquiryServiceIndex, target.title[lang]);
                }}
                className="inline-flex items-center gap-2 px-gutter-md py-2.5 rounded-sm bg-deep-burgundy text-light-on-primary font-label text-label-md hover:bg-dark-charcoal transition-colors cursor-pointer"
              >
                <span>{t.caseCta}</span>
                <ArrowRight
                  className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Screenshot Lightbox */}
      {lightboxShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxShot.label}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-dark-charcoal/85 backdrop-blur-xs"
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
    </main>
  );
}
