import { useCallback, useEffect, useState } from 'react';
import { Language, PageView, ProjectId } from './types';
import { TRANSLATIONS } from './data/studioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { AdvantageAndProcess } from './components/AdvantageAndProcess';
import { AboutSection } from './components/AboutSection';
import { ConversationBand } from './components/ConversationBand';
import { ContactSection } from './components/ContactSection';
import { PortfolioPage } from './components/PortfolioPage';
import { Footer } from './components/Footer';

const LANG_STORAGE_KEY = 'mk_studio_lang';

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'fr' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Ignore storage read issues.
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => readInitialLanguage());
  const [page, setPage] = useState<PageView>(() =>
    window.location.hash === '#portfolio' ? 'portfolio' : 'home'
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const [focusProjectId, setFocusProjectId] = useState<ProjectId | null>(null);
  const [presetServiceIndex, setPresetServiceIndex] = useState<number | null>(null);
  const [presetNote, setPresetNote] = useState<string>('');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.seoTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.seoDescription);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', t.seoTitle);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', t.seoDescription);
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute('content', t.seoLocale);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write issues.
    }
  }, [lang, t]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#portfolio') {
        setPage('portfolio');
      } else {
        setPage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (page !== 'home') return undefined;
    const sectionIds = ['home', 'services', 'work', 'about', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          return;
        }
      }
      setActiveSection('home');
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [page]);

  const navigate = useCallback((target: PageView, sectionId?: string) => {
    if (target === 'portfolio') {
      setPage('portfolio');
      setActiveSection('work');
      window.history.replaceState(null, '', '#portfolio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setPage('home');
    const hashTarget = sectionId ? `#${sectionId}` : '#home';
    window.history.replaceState(null, '', hashTarget);

    if (sectionId) {
      setActiveSection(sectionId);
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openProjectCaseStudy = useCallback((id: ProjectId) => {
    setFocusProjectId(id);
    setPage('portfolio');
    setActiveSection('work');
    window.history.replaceState(null, '', '#portfolio');
  }, []);

  const handleDiscussService = useCallback(
    (serviceOptionIndex: number) => {
      setPresetServiceIndex(serviceOptionIndex);
      setPresetNote('');
      navigate('home', 'contact');
    },
    [navigate]
  );

  const handleBuildSimilar = useCallback(
    (serviceOptionIndex: number, projectTitle: string) => {
      setPresetServiceIndex(serviceOptionIndex);
      setPresetNote(
        lang === 'fr'
          ? `Intéressé par un projet similaire à ${projectTitle}.`
          : lang === 'ar'
          ? `مهتم ببناء مشروع مشابه لـ ${projectTitle}.`
          : `Interested in building something similar to ${projectTitle}.`
      );
      navigate('home', 'contact');
    },
    [lang, navigate]
  );

  const clearFocusProject = useCallback(() => setFocusProjectId(null), []);
  const clearPreset = useCallback(() => {
    setPresetServiceIndex(null);
    setPresetNote('');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        lang={lang}
        page={page}
        activeSection={activeSection}
        t={t}
        onChangeLang={setLang}
        onNavigate={navigate}
      />

      {page === 'home' ? (
        <main className="flex-1">
          <HeroSection
            lang={lang}
            t={t}
            onStartProject={() => navigate('home', 'contact')}
            onExploreWork={() => navigate('portfolio')}
          />
          <ServicesSection
            lang={lang}
            t={t}
            onDiscussService={handleDiscussService}
          />
          <SelectedWorkSection
            lang={lang}
            t={t}
            onViewCaseStudy={openProjectCaseStudy}
            onViewAllPortfolio={() => navigate('portfolio')}
          />
          <AdvantageAndProcess lang={lang} t={t} />
          <AboutSection t={t} />
          <ConversationBand
            lang={lang}
            title={t.bandTitleHome}
            ctaLabel={t.ctaStart}
            onAction={() => navigate('home', 'contact')}
          />
          <ContactSection
            t={t}
            presetServiceIndex={presetServiceIndex}
            presetNote={presetNote}
            onClearPreset={clearPreset}
          />
        </main>
      ) : (
        <div className="flex-1">
          <PortfolioPage
            lang={lang}
            t={t}
            focusProjectId={focusProjectId}
            onClearFocusProject={clearFocusProject}
            onBuildSimilar={handleBuildSimilar}
            onStartProject={() => navigate('home', 'contact')}
          />
        </div>
      )}

      <Footer
        lang={lang}
        t={t}
        onNavigate={navigate}
        onOpenProject={openProjectCaseStudy}
      />
    </div>
  );
}
