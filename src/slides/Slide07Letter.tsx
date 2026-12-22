import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart } from 'lucide-react';
import { content } from '../content';
import { SlideShell } from '../components/SlideShell';
import { useReveal } from '../hooks/useReveal';
import { useScrollContainer } from '../context/ScrollContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function Slide07Letter() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const drawRef = useRef<HTMLDivElement | null>(null);
  const scrollEl = useScrollContainer();
  const reducedMotion = useReducedMotion();
  const [showPhoto, setShowPhoto] = useState(Boolean(content.letter.photo));

  useReveal(containerRef, { stagger: 0.25, duration: 0.9, y: 10, start: 'top 75%' });

  useEffect(() => {
    const el = drawRef.current;
    if (!el || !scrollEl) return;

    if (reducedMotion) {
      gsap.set(el, { scaleX: 1 });
      return;
    }

    gsap.set(el, { scaleX: 0, transformOrigin: 'right center' });
    const draw = () =>
      gsap.to(el, { scaleX: 1, duration: 0.9, ease: 'power1.inOut' });

    const trigger = ScrollTrigger.create({
      trigger: el,
      scroller: scrollEl,
      start: 'top 85%',
      once: true,
      onEnter: draw,
    });

    if (trigger.progress > 0 || trigger.isActive) {
      draw();
    }

    return () => {
      trigger.kill();
    };
  }, [scrollEl, reducedMotion]);

  return (
    <SlideShell
      id="slide-7"
      titleId="slide-7-title"
      className="bg-cream"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <Heart className="w-72 h-72 text-gold opacity-[0.04] fill-gold" />
      </div>

      <div ref={containerRef} className="relative z-10 max-w-prose">
        <div data-reveal className="flex items-start justify-between gap-4">
          <p
            id="slide-7-title"
            className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft"
          >
            {content.letter.eyebrow}
          </p>

          {showPhoto && content.letter.photo && (
            <img
              src={content.letter.photo}
              alt={content.letter.photoAlt ?? ''}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setShowPhoto(false)}
              className="w-24 h-24 rounded-2xl object-cover border border-gold/20 shadow-[0_4px_20px_rgba(58,46,42,0.06)] shrink-0"
            />
          )}
        </div>

        <div className="space-y-5 mt-6 font-display italic text-lg leading-relaxed text-ink text-pretty">
          {content.letter.stanzas.map((stanza, idx) => (
            <p key={idx} data-reveal>
              {stanza}
            </p>
          ))}
        </div>

        <div className="mt-6">
          <p
            data-reveal
            className="font-body text-sm text-ink-soft text-right"
          >
            {content.letter.signature}
          </p>
          <div
            ref={drawRef}
            aria-hidden="true"
            className="h-px w-full max-w-[220px] ml-auto mt-2 bg-gradient-to-r from-gold/0 via-gold/60 to-gold/0"
          />
        </div>
      </div>
    </SlideShell>
  );
}
