import { useRef } from 'react';
import { ChevronDown, Sparkles as SparkleIcon } from 'lucide-react';
import { content } from '../content';
import { SlideShell } from '../components/SlideShell';
import { Sparkles } from '../components/Sparkles';
import { useReveal } from '../hooks/useReveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Slide01HeroProps {
  onStart: () => void;
  hasScrolled: boolean;
}

export function Slide01Hero({ onStart, hasScrolled }: Slide01HeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  useReveal(containerRef, { start: 'top 95%', stagger: 0.14 });

  return (
    <SlideShell
      id="slide-1"
      titleId="slide-1-title"
      className="bg-cream"
    >
      <Sparkles count={14} opacityClass="opacity-40" />

      <div
        ref={containerRef}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <p
          data-reveal
          className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft"
        >
          {content.hero.eyebrow}
        </p>

        <h1
          id="slide-1-title"
          data-reveal
          className="font-display text-6xl font-semibold italic tracking-tight text-ink mt-4 text-balance"
        >
          {content.hero.nickname}
        </h1>

        <div
          data-reveal
          aria-hidden="true"
          className="w-40 h-px bg-gradient-to-r from-gold/0 via-gold/60 to-gold/0 mt-4"
        />

        <p
          data-reveal
          className="font-body text-base leading-relaxed text-ink-soft mt-5 text-pretty"
        >
          {content.hero.sub}
        </p>

        <div data-reveal className="mt-10">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center gap-2 rounded-full bg-gold text-cream px-8 py-3 font-body font-medium whitespace-nowrap shrink-0 shadow-[0_8px_30px_rgba(201,162,39,0.35)] hover:bg-gold/90 active:scale-95 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            <SparkleIcon className="w-4 h-4" aria-hidden="true" />
            <span>{content.hero.cta}</span>
          </button>
        </div>
      </div>

      {!hasScrolled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-gold"
        >
          <ChevronDown
            className={`w-5 h-5 ${reducedMotion ? '' : 'animate-bounce'}`}
          />
        </div>
      )}
    </SlideShell>
  );
}
