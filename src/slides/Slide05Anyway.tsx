import { useRef } from 'react';
import { content } from '../content';
import { SlideShell } from '../components/SlideShell';
import { FloatingHearts } from '../components/FloatingHearts';
import { useReveal } from '../hooks/useReveal';

export function Slide05Anyway() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  useReveal(containerRef, { stagger: 0.18, start: 'top 70%' });

  return (
    <SlideShell
      id="slide-5"
      titleId="slide-5-title"
      className="bg-cream"
    >
      <FloatingHearts count={8} opacityClass="opacity-30" />

      <div
        ref={containerRef}
        className="relative z-10 text-center space-y-6"
      >
        <p
          id="slide-5-title"
          data-reveal
          className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft"
        >
          {content.anyway.eyebrow}
        </p>

        <div className="space-y-6">
          {content.anyway.lines.map((line, idx) => (
            <p
              key={idx}
              data-reveal
              className="font-body text-lg leading-relaxed text-ink text-pretty"
            >
              {line}
            </p>
          ))}
        </div>

        <div data-reveal className="pt-2 space-y-4">
          <div
            aria-hidden="true"
            className="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
          />
          <p className="font-display italic text-2xl text-gold text-balance animate-breathe">
            {content.anyway.emphasis}
          </p>
          <div
            aria-hidden="true"
            className="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
          />
        </div>
      </div>
    </SlideShell>
  );
}
