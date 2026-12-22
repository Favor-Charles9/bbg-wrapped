import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronDown, Sparkles as SparkleIcon } from 'lucide-react';
import { content } from '../content';
import { SlideShell } from '../components/SlideShell';
import { Sparkles } from '../components/Sparkles';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Slide01HeroProps {
  onStart: () => void;
  hasScrolled: boolean;
}

export function Slide01Hero({ onStart, hasScrolled }: Slide01HeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-hero]'));
    const divider = el.querySelector<HTMLElement>('[data-draw]');
    const cta = el.querySelector<HTMLElement>('[data-cta]');
    if (items.length === 0) return;

    if (reducedMotion) {
      gsap.set(items, { opacity: 1, y: 0, clearProps: 'transform' });
      gsap.set([divider, cta], { scaleX: 1, scale: 1, clearProps: 'transform' });
      return;
    }

    gsap.set(items, { opacity: 0, y: 16 });
    gsap.set(divider, { scaleX: 0, transformOrigin: 'center' });
    gsap.set(cta, { scale: 0.85, transformOrigin: 'center' });

    const tl = gsap.timeline({ delay: 0.1, defaults: { ease: 'power2.out' } });
    tl.to(items[0], { opacity: 1, y: 0, duration: 0.5 })
      .to(items[1], { opacity: 1, y: 0, duration: 0.65 }, '-=0.25')
      .to(divider, { scaleX: 1, duration: 0.55, ease: 'power1.inOut' }, '-=0.35')
      .to(items[2], { opacity: 1, y: 0, duration: 0.5 }, '-=0.3')
      .to(cta, { scale: 1, duration: 0.55, ease: 'back.out(1.6)' }, '-=0.2');

    return () => {
      tl.kill();
    };
  }, [reducedMotion]);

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
          data-hero
          className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft opacity-0"
        >
          {content.hero.eyebrow}
        </p>

        <h1
          id="slide-1-title"
          data-hero
          className="font-display text-6xl font-semibold italic tracking-tight text-ink mt-4 text-balance opacity-0"
        >
          {content.hero.nickname}
        </h1>

        <div
          data-draw
          aria-hidden="true"
          className="w-40 h-px bg-gradient-to-r from-gold/0 via-gold/60 to-gold/0 mt-4"
        />

        <p
          data-hero
          className="font-body text-base leading-relaxed text-ink-soft mt-5 text-pretty opacity-0"
        >
          {content.hero.sub}
        </p>

        <div data-cta className="mt-10">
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
