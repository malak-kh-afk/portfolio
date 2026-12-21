import { useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { Language } from '../types';
import { StudioTranslations } from '../data/studioData';

interface HeroSectionProps {
  lang: Language;
  t: StudioTranslations;
  onStartProject: () => void;
  onExploreWork: () => void;
}

const CHART_BARS = [
  { month: 'Jan', value: 42, label: '42k', colorClass: 'bg-soft-blush' },
  { month: 'Feb', value: 64, label: '64k', colorClass: 'bg-dusty-pink' },
  { month: 'Mar', value: 52, label: '52k', colorClass: 'bg-primary-rose' },
  { month: 'Apr', value: 88, label: '88k', colorClass: 'bg-deep-burgundy' },
  { month: 'May', value: 74, label: '74k', colorClass: 'bg-primary-rose' },
  { month: 'Jun', value: 96, label: '96k', colorClass: 'bg-deep-burgundy' },
];

export function HeroSection({
  lang,
  t,
  onStartProject,
  onExploreWork,
}: HeroSectionProps) {
  const [activeBarIndex, setActiveBarIndex] = useState<number>(5);
  const activeBar = CHART_BARS[activeBarIndex];

  return (
    <section id="home" className="border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl py-12 md:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-center">
        {/* Left Editorial Copy */}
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

        {/* Right Visual Composition (Desktop Layered Interfaces) */}
        <div className="hidden sm:block lg:col-span-6 relative">
          <div className="p-gutter-lg rounded-md bg-soft-blush border border-light-outline-variant">
            <div className="grid grid-cols-12 gap-gutter-md">
              {/* Layer 1: Website Mockup */}
              <div className="col-span-12 rounded-sm bg-light-surface-container-low border border-light-outline-variant p-gutter-md shadow-[0_8px_24px_rgba(72,27,55,0.06)]">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-2 mb-3 gap-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-deep-burgundy" />
                    <span className="w-2 h-2 rounded-full bg-primary-rose" />
                    <span className="w-2 h-2 rounded-full bg-dusty-pink" />
                  </div>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    Web Platform · Live Architecture
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-gutter-md items-center">
                  <div className="col-span-7 flex flex-col gap-2">
                    <span className="font-mono text-mono-sm text-deep-burgundy">
                      01. Web &amp; Commerce
                    </span>
                    <p className="font-headline text-headline-md text-deep-burgundy leading-tight">
                      Conversion-focused digital storefront
                    </p>
                    <p className="font-mono text-mono-sm text-light-on-surface-variant pt-1">
                      React · TypeScript
                    </p>
                  </div>
                  <div className="col-span-5 rounded-sm bg-deep-burgundy p-3.5 text-light-on-primary flex flex-col justify-between min-h-[108px]">
                    <span className="font-mono text-mono-sm text-dusty-pink">Uptime</span>
                    <span className="font-headline text-headline-lg tabular-nums">99.9%</span>
                    <span className="font-body text-body-sm text-soft-blush">
                      Responsive Web
                    </span>
                  </div>
                </div>
              </div>

              {/* Layer 2: Interactive Analytics Dashboard */}
              <div className="col-span-7 rounded-sm bg-light-surface-container-low border border-light-outline-variant p-gutter-md shadow-[0_8px_24px_rgba(72,27,55,0.06)] flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-deep-burgundy">
                    BI &amp; Analytics
                  </span>
                  <span className="font-mono text-mono-sm text-success">
                    SQL · Power BI
                  </span>
                </div>

                <div
                  className="flex items-end gap-2 h-24 pt-2"
                  role="img"
                  aria-label="Sample BI growth bar chart"
                >
                  {CHART_BARS.map((bar, idx) => {
                    const isSelected = idx === activeBarIndex;
                    return (
                      <button
                        key={bar.month}
                        type="button"
                        onMouseEnter={() => setActiveBarIndex(idx)}
                        onFocus={() => setActiveBarIndex(idx)}
                        onClick={() => setActiveBarIndex(idx)}
                        aria-label={`${bar.month}: ${bar.label}`}
                        className="flex-1 h-full flex flex-col justify-end items-center gap-1 cursor-pointer group focus-visible:outline-none"
                      >
                        <span
                          style={{ height: `${bar.value}%` }}
                          className={`w-full rounded-xs transition-all duration-150 ${bar.colorClass} ${
                            isSelected
                              ? 'ring-2 ring-primary-rose ring-offset-1 ring-offset-light-surface-container-low'
                              : 'opacity-85 group-hover:opacity-100'
                          }`}
                        />
                        <span className="font-mono text-[10px] leading-none text-light-on-surface-variant">
                          {bar.month}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between border-t border-light-outline-variant pt-2">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {activeBar.month} Index ({activeBar.label})
                  </span>
                  <span className="font-mono text-mono-sm text-deep-burgundy tabular-nums">
                    +24.6% QoQ
                  </span>
                </div>
              </div>

              {/* Layer 3: Software Application Interface */}
              <div className="col-span-5 rounded-sm bg-deep-burgundy text-light-on-primary p-gutter-md flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-mono-sm text-dusty-pink">Automation</span>
                  <Zap className="w-4 h-4 text-dusty-pink" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-body-sm border-b border-primary-rose/30 pb-1.5">
                    <span className="text-soft-blush">API Sync</span>
                    <span className="font-mono text-mono-sm text-dusty-pink">Active</span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm border-b border-primary-rose/30 pb-1.5">
                    <span className="text-soft-blush">Inventory</span>
                    <span className="font-mono text-mono-sm text-dusty-pink tabular-nums">
                      1,240 SKU
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm">
                    <span className="text-soft-blush">AI Workflow</span>
                    <span className="font-mono text-mono-sm text-dusty-pink">Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Mobile Visual Composition */}
        <div className="sm:hidden p-gutter-md rounded-md bg-soft-blush border border-light-outline-variant flex flex-col gap-3">
          <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3 flex items-center justify-between gap-2">
            <div>
              <span className="font-mono text-mono-sm text-deep-burgundy block">
                Web &amp; BI Systems
              </span>
              <span className="font-headline text-headline-sm text-deep-burgundy">
                Digital Platforms &amp; KPIs
              </span>
            </div>
            <span className="font-mono text-mono-sm text-deep-burgundy tabular-nums">
              +24.6%
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-sm bg-deep-burgundy text-light-on-primary p-3">
              <span className="font-mono text-mono-sm text-dusty-pink block">Uptime</span>
              <span className="font-headline text-headline-md tabular-nums">99.9%</span>
            </div>
            <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3">
              <span className="font-mono text-mono-sm text-light-on-surface-variant block">
                Workflows
              </span>
              <span className="font-headline text-headline-md text-deep-burgundy">
                AI Ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
