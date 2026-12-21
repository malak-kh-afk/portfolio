import { ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface ConversationBandProps {
  lang: Language;
  title: string;
  ctaLabel: string;
  onAction: () => void;
}

export function ConversationBand({
  lang,
  title,
  ctaLabel,
  onAction,
}: ConversationBandProps) {
  return (
    <section className="py-10 md:py-section-sm bg-deep-burgundy text-light-on-primary">
      <div className="max-w-[1240px] mx-auto px-5 md:px-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-5 md:gap-gutter-xl">
        <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
          {title}
        </h2>
        <button
          type="button"
          onClick={onAction}
          className="w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-warm-ivory text-deep-burgundy font-label text-label-lg hover:bg-soft-blush focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dusty-pink transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{ctaLabel}</span>
          <ArrowRight
            className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
}
