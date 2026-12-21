import { ArrowRight } from 'lucide-react';
import { Language, PageView, ProjectId } from '../types';
import { PROJECTS, SERVICES, STUDIO_CONTACT, StudioTranslations } from '../data/studioData';
import { BrandMonogram } from './BrandMonogram';

interface FooterProps {
  lang: Language;
  t: StudioTranslations;
  onNavigate: (target: PageView, sectionId?: string) => void;
  onOpenProject: (id: ProjectId) => void;
}

export function Footer({ lang, t, onNavigate, onOpenProject }: FooterProps) {
  return (
    <footer className="bg-dark-charcoal text-warm-ivory py-10 md:py-section-sm">
      <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl flex flex-col gap-8 md:gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-gutter-xl">
          {/* Brand Summary */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <button
              type="button"
              onClick={() => onNavigate('home', 'home')}
              className="inline-flex items-center gap-3 w-fit cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dusty-pink rounded-sm"
            >
              <BrandMonogram variant="dark" size={36} />
              <span className="font-headline text-headline-sm text-warm-ivory tracking-tight">
                MK DIGITAL STUDIO
              </span>
            </button>
            <p className="font-body text-body-md text-dusty-pink max-w-sm">
              {t.footerDesc}
            </p>
            <p className="font-headline italic text-headline-sm text-soft-blush">
              {t.footerQuote}
            </p>
          </div>

          {/* Services Links */}
          <div className="hidden md:flex md:col-span-2 flex-col gap-2">
            <span className="font-mono text-mono-sm text-dusty-pink mb-1">
              {t.footerServices}
            </span>
            {SERVICES.map((service) => (
              <button
                key={service.key}
                type="button"
                onClick={() => onNavigate('home', 'services')}
                className="text-start font-body text-body-sm text-soft-blush hover:text-dusty-pink transition-colors cursor-pointer"
              >
                {service.title[lang]}
              </button>
            ))}
          </div>

          {/* Projects Links */}
          <div className="hidden md:flex md:col-span-2 flex-col gap-2">
            <span className="font-mono text-mono-sm text-dusty-pink mb-1">
              {t.footerProjects}
            </span>
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project.id)}
                className="text-start font-body text-body-sm text-soft-blush hover:text-dusty-pink transition-colors cursor-pointer"
              >
                {project.id === 'bi-suite' ? 'Analytics & BI' : project.title[lang]}
              </button>
            ))}
          </div>

          {/* Connect */}
          <div className="md:col-span-3 flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-dusty-pink mb-1">
              {t.footerConnect}
            </span>
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="font-body text-body-sm text-soft-blush hover:text-warm-ivory transition-colors w-fit"
            >
              {STUDIO_CONTACT.email}
            </a>
            <a
              href={STUDIO_CONTACT.phoneHref}
              dir="ltr"
              className="font-body text-body-sm text-soft-blush hover:text-warm-ivory transition-colors w-fit"
            >
              {STUDIO_CONTACT.phoneDisplay}
            </a>
            <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-2 pt-1 md:pt-0">
              <a
                href={STUDIO_CONTACT.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-sm text-soft-blush hover:text-warm-ivory transition-colors w-fit"
              >
                LinkedIn
              </a>
              <a
                href={STUDIO_CONTACT.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-sm text-soft-blush hover:text-warm-ivory transition-colors w-fit"
              >
                GitHub
              </a>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('home', 'contact')}
              className="hidden md:inline-flex items-center gap-1.5 font-label text-label-lg text-dusty-pink hover:text-warm-ivory mt-2 w-fit transition-colors cursor-pointer"
            >
              <span>{t.ctaStart}</span>
              <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        <div className="border-t border-light-outline/40 pt-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-mono-sm text-dusty-pink">
          <span>{t.footerCopy}</span>
          <span>{t.brandLocation}</span>
        </div>
      </div>
    </footer>
  );
}
