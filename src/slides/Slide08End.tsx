import { useRef } from 'react';
import { content } from '../content';
import { SlideShell } from '../components/SlideShell';
import { useReveal } from '../hooks/useReveal';

export function Slide08End() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const message = content.anniversary_message;

  useReveal(containerRef, { stagger: 0.14, start: 'top 75%' });

  return (
    <SlideShell
      id="slide-8"
      titleId="slide-8-title"
      className="bg-cream"
    >
      <div ref={containerRef} className="flex flex-col items-center text-center">
        <h2
          id="slide-8-title"
          data-reveal
          className="font-display text-3xl font-semibold leading-tight text-ink text-balance"
        >
          {message.headline}
        </h2>

        <div data-reveal className="space-y-3 mt-6 max-w-md">
          {message.message.map((line, idx) => (
            <p
              key={idx}
              className="font-body text-base leading-relaxed text-ink-soft text-pretty"
            >
              {line.trim()}
            </p>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}
