import { useState } from 'react';
import { ExternalLink, Maximize2 } from 'lucide-react';
import { ProjectId, ProjectScreenshot } from '../types';
import { assetUrl, BI_STUDIES, CLOUDFORGE_GALLERY, SHOPNA_GALLERY } from '../data/studioData';

interface ProjectMockupProps {
  projectId: ProjectId;
  variant?: 'compact' | 'detailed';
  onZoomImage?: (shot: ProjectScreenshot) => void;
}

function FramedScreenshot({
  shot,
  aspectClass = 'aspect-[16/10]',
  onZoomImage,
}: {
  shot: ProjectScreenshot;
  aspectClass?: string;
  onZoomImage?: (shot: ProjectScreenshot) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onZoomImage?.(shot)}
      aria-label={`Enlarge ${shot.label}`}
      className={`group relative w-full ${aspectClass} rounded-sm overflow-hidden border border-light-outline-variant bg-dark-charcoal/5 block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-rose`}
    >
      <img
        src={shot.src}
        alt={shot.caption}
        loading="lazy"
        className={`w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02] ${
          shot.trimTopBar ? 'object-bottom scale-[1.08] origin-bottom' : 'object-center'
        }`}
      />
      <span className="absolute bottom-2 end-2 inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-dark-charcoal/80 text-warm-ivory font-mono text-[11px] opacity-90 group-hover:opacity-100 transition-opacity">
        <Maximize2 className="w-3 h-3" aria-hidden="true" />
        <span>{shot.label}</span>
      </span>
    </button>
  );
}

export function ProjectMockup({
  projectId,
  variant = 'compact',
  onZoomImage,
}: ProjectMockupProps) {
  const [selectedCfIndex, setSelectedCfIndex] = useState<number>(0);
  const [selectedShopnaIndex, setSelectedShopnaIndex] = useState<number>(0);
  const [selectedStudyId, setSelectedStudyId] = useState<string>(BI_STUDIES[0].id);
  const detailed = variant === 'detailed';

  if (projectId === 'moon-architecte') {
    const cover: ProjectScreenshot = {
      src: assetUrl('github/moon_cover.jpg'),
      label: 'Moon Architecte',
      caption: "Cabinet d'architecture Nour Kharbech — Bizerte (Live website)",
    };

    return (
      <div
        className={
          detailed
            ? 'p-gutter-md md:p-gutter-lg rounded-md bg-soft-blush border border-light-outline-variant flex flex-col gap-3'
            : 'flex flex-col gap-2'
        }
      >
        <FramedScreenshot
          shot={cover}
          aspectClass={detailed ? 'aspect-[16/10]' : 'aspect-[16/9]'}
          onZoomImage={onZoomImage}
        />
        <div className="flex items-center justify-between gap-2 font-mono text-mono-sm text-deep-burgundy">
          <span>Bizerte · Residential &amp; Interiors</span>
          <a
            href="https://meek-youtiao-6c5cb5.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-primary-rose hover:underline"
          >
            <span>meek-youtiao-6c5cb5.netlify.app</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  if (projectId === 'souqi') {
    return (
      <div
        className={
          detailed
            ? 'p-gutter-md md:p-gutter-lg rounded-md bg-soft-blush border border-light-outline-variant'
            : ''
        }
      >
        <div className="rounded-sm bg-light-surface border border-light-outline-variant p-gutter-md flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-2">
            <span className="font-mono text-mono-sm text-deep-burgundy">
              Souqi · Feature overview
            </span>
            <span className="font-mono text-mono-sm text-success">Live app</span>
          </div>

          <div className="rounded-sm bg-[#702d43] text-warm-ivory p-4 md:p-5 flex flex-col gap-2">
            <span className="font-mono text-[11px] text-dusty-pink">
              Souqi · Retail Management
            </span>
            <p className="font-display text-headline-md md:text-headline-lg leading-tight text-warm-ivory">
              Run your shop. Know your numbers.
            </p>
            <p className="font-body text-body-sm text-soft-blush/90">
              Bring your shop orders, products, customers and expenses together.
              Understand your stock, sales and real profit.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-mono-sm">
            <div className="p-2 md:p-2.5 rounded-sm bg-soft-blush text-deep-burgundy">
              <span className="block text-light-on-surface-variant text-[11px]">
                Core
              </span>
              <span className="font-bold">Orders</span>
            </div>
            <div className="p-2 md:p-2.5 rounded-sm bg-soft-blush text-deep-burgundy">
              <span className="block text-light-on-surface-variant text-[11px]">
                Tracking
              </span>
              <span className="font-bold">Stock</span>
            </div>
            <div className="p-2 md:p-2.5 rounded-sm bg-soft-blush text-deep-burgundy">
              <span className="block text-light-on-surface-variant text-[11px]">
                Clarity
              </span>
              <span className="font-bold">Profit</span>
            </div>
          </div>

          <div className="border-t border-light-outline-variant pt-2 flex items-center justify-between gap-2 font-mono text-mono-sm">
            <span className="text-light-on-surface-variant">
              Orders · Customers · Expenses
            </span>
            <a
              href="https://souqi-red.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-deep-burgundy hover:text-primary-rose hover:underline"
            >
              <span>Open App</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'cloudforge') {
    const activeShot = CLOUDFORGE_GALLERY[selectedCfIndex] ?? CLOUDFORGE_GALLERY[0];

    return (
      <div
        className={`rounded-md bg-deep-burgundy text-light-on-primary border border-deep-burgundy ${
          detailed ? 'p-gutter-md md:p-gutter-lg' : 'p-2.5'
        } flex flex-col gap-3`}
      >
        <FramedScreenshot
          shot={activeShot}
          aspectClass={detailed ? 'aspect-[16/10]' : 'aspect-[16/9]'}
          onZoomImage={onZoomImage}
        />

        {detailed ? (
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-1.5">
              {CLOUDFORGE_GALLERY.map((shot, idx) => {
                const active = idx === selectedCfIndex;
                return (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setSelectedCfIndex(idx)}
                    aria-pressed={active}
                    className={`px-2.5 py-1 rounded-sm font-mono text-mono-sm transition-colors cursor-pointer ${
                      active
                        ? 'bg-warm-ivory text-deep-burgundy'
                        : 'bg-dark-charcoal/50 text-soft-blush hover:bg-dark-charcoal'
                    }`}
                  >
                    {shot.label}
                  </button>
                );
              })}
            </div>
            <p className="font-body text-body-sm text-soft-blush">
              {activeShot.caption}
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 px-1 font-mono text-mono-sm text-dusty-pink">
            <span>Plan → Approve → Execute</span>
            <span>{CLOUDFORGE_GALLERY.length} Real UI Screens</span>
          </div>
        )}
      </div>
    );
  }

  if (projectId === 'bi-suite') {
    const activeStudy =
      BI_STUDIES.find((s) => s.id === selectedStudyId) ?? BI_STUDIES[0];
    const defaultShot = BI_STUDIES[0].image!;
    const activeShot = activeStudy.image ?? defaultShot;

    if (!detailed) {
      return (
        <div className="flex flex-col gap-2">
          <FramedScreenshot
            shot={defaultShot}
            aspectClass="aspect-[16/9]"
            onZoomImage={onZoomImage}
          />
          <div className="flex items-center justify-between gap-2 font-mono text-mono-sm text-deep-burgundy">
            <span>Power BI · Baby Screen Survey</span>
            <span className="text-light-on-surface-variant">
              {BI_STUDIES.length} Analytics Studies
            </span>
          </div>
        </div>
      );
    }

    return (
      <div className="p-gutter-md md:p-gutter-lg rounded-md bg-soft-blush border border-light-outline-variant flex flex-col gap-3">
        <div className="rounded-sm bg-light-surface border border-light-outline-variant p-gutter-md flex flex-col gap-3">
          {activeStudy.image && (
            <FramedScreenshot
              shot={activeShot}
              aspectClass="aspect-[16/10]"
              onZoomImage={onZoomImage}
            />
          )}

          <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-2">
            <span className="font-mono text-mono-sm text-deep-burgundy">
              Select Study Preview
            </span>
            <span className="font-mono text-mono-sm text-success tabular-nums">
              {BI_STUDIES.length} Items
            </span>
          </div>

          <ul className="divide-y divide-light-outline-variant font-body text-body-sm text-deep-burgundy">
            {BI_STUDIES.map((study) => {
              const isSelected = study.id === selectedStudyId;
              return (
                <li key={study.id} className="py-1">
                  <button
                    type="button"
                    onClick={() => setSelectedStudyId(study.id)}
                    className={`w-full text-start flex items-center justify-between gap-3 px-2 py-1.5 rounded-sm transition-colors cursor-pointer ${
                      isSelected ? 'bg-soft-blush' : 'hover:bg-soft-blush/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-bold block text-deep-burgundy">
                        {study.title}
                      </span>
                      <span className="font-body text-xs text-light-on-surface-variant">
                        {study.subtitle}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-deep-burgundy shrink-0">
                      {study.image ? 'Screenshot' : study.tag}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="pt-2 border-t border-light-outline-variant flex flex-col gap-2">
            <p className="font-body text-body-sm text-light-on-surface">
              {activeStudy.detail}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-mono-sm text-deep-burgundy">
                {activeStudy.tools.join(' · ')}
              </p>
              {activeStudy.repoUrl ? (
                <a
                  href={activeStudy.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-mono-sm text-deep-burgundy hover:text-primary-rose hover:underline"
                >
                  <span>GitHub README</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  Profile README
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'shopna') {
    const activeShot = SHOPNA_GALLERY[selectedShopnaIndex] ?? SHOPNA_GALLERY[0];

    return (
      <div
        className={
          detailed
            ? 'p-gutter-md md:p-gutter-lg rounded-md bg-soft-blush border border-light-outline-variant flex flex-col gap-3'
            : 'flex flex-col gap-2'
        }
      >
        <FramedScreenshot
          shot={activeShot}
          aspectClass={detailed ? 'aspect-[16/9]' : 'aspect-[16/9]'}
          onZoomImage={onZoomImage}
        />

        {detailed ? (
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-1.5">
              {SHOPNA_GALLERY.map((shot, idx) => {
                const active = idx === selectedShopnaIndex;
                return (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setSelectedShopnaIndex(idx)}
                    aria-pressed={active}
                    className={`px-2.5 py-1 rounded-sm font-mono text-mono-sm transition-colors cursor-pointer ${
                      active
                        ? 'bg-deep-burgundy text-warm-ivory'
                        : 'bg-light-surface border border-light-outline-variant text-deep-burgundy hover:border-primary-rose'
                    }`}
                  >
                    {shot.label}
                  </button>
                );
              })}
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {activeShot.caption}
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 font-mono text-mono-sm text-deep-burgundy">
            <span>PHP · MySQL · Bootstrap 5</span>
            <span className="text-light-on-surface-variant">
              {SHOPNA_GALLERY.length} Real UI Screens
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={
        detailed
          ? 'p-gutter-md md:p-gutter-lg rounded-md bg-soft-blush border border-light-outline-variant'
          : ''
      }
    >
      <div className="rounded-sm bg-light-surface border border-light-outline-variant p-gutter-md flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-2">
          <span className="font-mono text-mono-sm text-deep-burgundy">
            Smart Library · System overview
          </span>
          <span className="font-mono text-mono-sm text-success">
            6 Tables · unittest
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 md:gap-3 font-mono text-mono-sm">
          <div className="p-2.5 md:p-3 rounded-sm bg-soft-blush text-deep-burgundy">
            <span className="block text-light-on-surface-variant text-[11px]">
              Students
            </span>
            <span className="font-bold font-headline text-headline-sm md:text-headline-md tabular-nums">
              3 Loans · 14d
            </span>
          </div>
          <div className="p-2.5 md:p-3 rounded-sm bg-soft-blush text-deep-burgundy">
            <span className="block text-light-on-surface-variant text-[11px]">
              Instructors
            </span>
            <span className="font-bold font-headline text-headline-sm md:text-headline-md tabular-nums">
              5 Loans · 21d
            </span>
          </div>
        </div>

        {detailed && (
          <div className="rounded-sm border border-light-outline-variant divide-y divide-light-outline-variant font-mono text-mono-sm">
            <div className="px-3 py-2 flex items-center justify-between gap-2">
              <span className="text-light-on-surface">Reservation Queue</span>
              <span className="text-success">Oldest Eligible</span>
            </div>
            <div className="px-3 py-2 flex items-center justify-between gap-2">
              <span className="text-light-on-surface">Late Penalty</span>
              <span className="text-warning tabular-nums">1 DT / day</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
