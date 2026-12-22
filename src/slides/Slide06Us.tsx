import { useEffect, useRef, useState } from 'react';
import { content } from '../content';
import { PolygonalBackground } from '../components/PolygonalBackground';
import { SlideShell } from '../components/SlideShell';
import { useReveal } from '../hooks/useReveal';

export function Slide06Us() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [flipped, setFlipped] = useState(false);
  const flipTimerRef = useRef<number | null>(null);

  useReveal(containerRef, { stagger: 0.14, start: 'top 70%' });

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
    };
  }, []);

  const handleFlip = () => {
    setFlipped(true);
    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
    }
    flipTimerRef.current = window.setTimeout(() => {
      setFlipped(false);
    }, 1500);
  };

  const renderFirstLine = (line: string) => {
    const target = content.us.tease.flipFrom;
    const index = line.indexOf(target);
    if (index === -1) return line;

    const before = line.slice(0, index);
    const after = line.slice(index + target.length);

    return (
      <>
        {before}
        <button
          type="button"
          onClick={handleFlip}
          aria-label={`${target} — tap for a surprise`}
          className="inline font-display text-xl italic underline decoration-dotted decoration-gold/70 underline-offset-4 text-ink transition-opacity duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream-deep"
        >
          {flipped ? content.us.tease.flipTo : target}
        </button>
        {after}
      </>
    );
  };

  return (
    <SlideShell
      id="slide-6"
      titleId="slide-6-title"
      className="bg-cream-deep"
      overlay={
        <PolygonalBackground
          photos={{
            p1: '/images/us-p1.jpg',
            p2: '/images/us-2.jpg',
            p3: '/images/us-p3.jpg',
            p4: '/images/us-p4.jpg',
            p5: '/images/us-p5.jpg',
            p6: '/images/us-p6.jpg',
            p7: '/images/us-p7.jpg',
            p8: '/images/us-p8.jpg',
            p9: '/images/us-p9.jpg',
            p10: '/images/us-p10.jpg',
            p11: '/images/us-p11.jpg',
            p12: '/images/us-p12.jpg',
          }}
        />
      }
    >
      <div ref={containerRef}>
        <p
          id="slide-6-title"
          data-reveal
          className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft bg-cream/60 px-2 py-1 rounded inline-block"
        >
          {content.us.eyebrow}
        </p>

        <div className="space-y-4 mt-6">
          <p
            data-reveal
            className="font-display text-xl leading-relaxed text-ink bg-cream/60 px-2.5 py-1.5 rounded-lg text-pretty"
          >
            {renderFirstLine(content.us.lines[0])}
          </p>

          <p
            data-reveal
            className="font-display text-xl leading-relaxed text-ink bg-cream/60 px-2.5 py-1.5 rounded-lg text-pretty"
          >
            {content.us.lines[1]}
          </p>

          <div
            data-reveal
            className="font-display text-xl leading-relaxed text-ink bg-cream/60 px-2.5 py-1.5 rounded-lg text-pretty"
          >
            <span
              aria-hidden="true"
              className="inline-flex items-center gap-1.5 mr-2.5 align-middle"
            >
              {content.us.colors.map((hex) => (
                <span
                  key={hex}
                  style={{ backgroundColor: hex }}
                  className="w-3 h-3 rounded-full border border-ink/10 inline-block"
                />
              ))}
            </span>
            <span>{content.us.lines[2]}</span>
          </div>
        </div>

        <blockquote
          data-reveal
          className="mt-8 border-l-2 border-gold pl-4 font-display italic text-lg leading-relaxed text-ink-soft bg-cream/60 p-3 rounded-r-lg text-pretty"
        >
          {content.us.tease.quote}
        </blockquote>
      </div>
    </SlideShell>
  );
}
