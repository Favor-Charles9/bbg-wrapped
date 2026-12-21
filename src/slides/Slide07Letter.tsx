import { useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { content } from '../content';
import { SlideShell } from '../components/SlideShell';
import { useReveal } from '../hooks/useReveal';

export function Slide07Letter() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [showPhoto, setShowPhoto] = useState(Boolean(content.letter.photo));

  useReveal(containerRef, { stagger: 0.2, duration: 0.7, start: 'top 70%' });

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

        <p
          data-reveal
          className="font-body text-sm text-ink-soft text-right mt-6"
        >
          {content.letter.signature}
        </p>
      </div>
    </SlideShell>
  );
}
