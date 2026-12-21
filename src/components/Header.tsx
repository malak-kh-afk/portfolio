import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, PageView } from '../types';
import { StudioTranslations } from '../data/studioData';
import { BrandMonogram } from './BrandMonogram';

interface HeaderProps {
  lang: Language;
  page: PageView;
  activeSection: string;
  t: StudioTranslations;
  onChangeLang: (lang: Language) => void;
  onNavigate: (target: PageView, sectionId?: string) => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'AR' },
];

export function Header({
  lang,
  page,
  activeSection,
  t,
  onChangeLang,
  onNavigate,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = (target: PageView, sectionId?: string) => {
    setDrawerOpen(false);
    onNavigate(target, sectionId);
  };

  const navItems: {
    id: string;
    label: string;
    target: PageView;
    section?: string;
    isActive: boolean;
  }[] = [
    {
      id: 'home',
      label: t.navHome,
      target: 'home',
      section: 'home',
      isActive: page === 'home' && activeSection === 'home',
    },
    {
      id: 'services',
      label: t.navServices,
      target: 'home',
      section: 'services',
      isActive: page === 'home' && activeSection === 'services',
    },
    {
      id: 'work',
      label: t.navWork,
      target: 'portfolio',
      isActive: page === 'portfolio' || (page === 'home' && activeSection === 'work'),
    },
    {
      id: 'about',
      label: t.navAbout,
      target: 'home',
      section: 'about',
      isActive: page === 'home' && activeSection === 'about',
    },
    {
      id: 'contact',
      label: t.navContact,
      target: 'home',
      section: 'contact',
      isActive: page === 'home' && activeSection === 'contact',
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-[1240px] mx-auto px-3 sm:px-5 md:px-gutter-xl h-16 md:h-20 flex items-center justify-between gap-2 sm:gap-4 md:gap-gutter-lg">
        {/* Brand Monogram & Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home', 'home')}
          className="inline-flex items-center gap-2.5 md:gap-3 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose rounded-sm shrink-0 cursor-pointer"
        >
          <span className="hidden md:inline-flex">
            <BrandMonogram variant="light" size={40} />
          </span>
          <span className="inline-flex md:hidden">
            <BrandMonogram variant="light" size={32} />
          </span>
          <span className="flex flex-col">
            <span className="font-headline text-headline-sm text-deep-burgundy tracking-tight leading-none whitespace-nowrap">
              <span className="hidden sm:inline">MK DIGITAL STUDIO</span>
              <span className="sm:hidden">MK STUDIO</span>
            </span>
            <span className="hidden md:block font-mono text-mono-sm text-light-on-surface-variant leading-none mt-1 whitespace-nowrap">
              {t.brandLocation}
            </span>
          </span>
        </button>

        {/* Desktop Primary Nav */}
        <nav
          aria-label={t.primaryNavLabel}
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.target, item.section)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`font-label text-label-lg whitespace-nowrap shrink-0 pb-0.5 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose rounded-xs ${
                item.isActive
                  ? 'text-deep-burgundy border-b-2 border-primary-rose'
                  : 'text-light-on-surface hover:text-deep-burgundy border-b-2 border-transparent hover:border-dusty-pink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Language Switcher + CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-1 sm:gap-2 md:gap-gutter-md shrink-0">
          <div
            className="inline-flex items-center border border-light-outline-variant rounded-sm bg-light-surface-container-low p-0.5"
            role="group"
            aria-label={t.languageSelectorLabel}
          >
            {LANGUAGES.map((l) => {
              const active = lang === l.code;
              return (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => onChangeLang(l.code)}
                  aria-pressed={active}
                  className={`px-2 md:px-2.5 py-1 rounded-sm font-mono text-mono-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose ${
                    active
                      ? 'bg-deep-burgundy text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-deep-burgundy'
                  }`}
                >
                  {l.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('home', 'contact')}
            className="hidden md:inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-sm bg-deep-burgundy text-light-on-primary font-label text-label-lg hover:bg-dark-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose focus-visible:ring-offset-2 focus-visible:ring-offset-warm-ivory transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.ctaStart}
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? t.closeMenuLabel : t.openMenuLabel}
            aria-expanded={drawerOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant bg-light-surface-container-low text-deep-burgundy hover:bg-soft-blush focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose transition-colors duration-150 cursor-pointer"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Drawer */}
      {drawerOpen && (
        <nav
          aria-label={t.primaryNavLabel}
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-5 py-4 flex flex-col gap-2"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.target, item.section)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`text-start font-label text-label-lg py-2 border-b border-light-outline-variant/50 last:border-b-0 transition-colors cursor-pointer ${
                item.isActive ? 'text-deep-burgundy' : 'text-light-on-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick('home', 'contact')}
            className="mt-2 w-full inline-flex items-center justify-center px-gutter-lg py-3 rounded-sm bg-deep-burgundy text-light-on-primary font-label text-label-lg hover:bg-dark-charcoal transition-colors cursor-pointer"
          >
            {t.ctaStart}
          </button>
        </nav>
      )}
    </header>
  );
}
