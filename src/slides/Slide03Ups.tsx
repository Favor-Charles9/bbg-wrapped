import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { content } from '../content';
import type { UpCard } from '../types';
import { SlideShell } from '../components/SlideShell';
import { SmartImage } from '../components/SmartImage';
import { useReveal } from '../hooks/useReveal';

function MilestoneCard({ card }: { card: UpCard }) {
  const [showHeart, setShowHeart] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleImageTap = () => {
    setShowHeart(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setShowHeart(false);
    }, 1200);
  };

  return (
    <article
      data-reveal
      className="bg-cream-deep/60 rounded-2xl overflow-hidden border border-gold/20 shadow-[0_4px_20px_rgba(58,46,42,0.06)]"
    >
      <div className="relative">
        <button
          type="button"
          onClick={handleImageTap}
          aria-label={`Celebrate ${card.title}`}
          className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
        >
          <SmartImage
            src={card.image}
            alt={card.alt ?? card.title}
            aspect="aspect-[4/5]"
            parallax={6}
          />
        </button>

        <span className="pointer-events-none absolute top-3 left-3 bg-cream/90 backdrop-blur-sm text-gold border border-gold/25 text-[10px] font-medium tracking-widest px-2.5 py-1 rounded-full">
          {card.month}
        </span>

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-300 ${
            showHeart ? 'opacity-100 scale-110' : 'opacity-0 scale-0'
          }`}
        >
          <Heart className="w-12 h-12 text-gold fill-gold drop-shadow-[0_4px_16px_rgba(201,162,39,0.45)]" />
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-display text-xl font-semibold text-ink">
          {card.title}
        </h3>
        <p className="font-body text-sm text-ink-soft mt-1 leading-relaxed text-pretty">
          {card.body}
        </p>
      </div>
    </article>
  );
}

export function Slide03Ups() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  useReveal(containerRef, { stagger: 0.15, start: 'top 75%' });

  return (
    <SlideShell
      id="slide-3"
      titleId="slide-3-title"
      className="bg-cream"
      center={false}
    >
      <div ref={containerRef} className="py-4">
        <p
          data-reveal
          className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft"
        >
          {content.ups.eyebrow}
        </p>

        <h2
          id="slide-3-title"
          data-reveal
          className="font-display text-3xl font-semibold leading-tight text-ink mt-2 text-balance"
        >
          {content.ups.headline}
        </h2>

        <div className="space-y-6 mt-6">
          {content.ups.cards.map((card) => (
            <MilestoneCard key={card.month + card.title} card={card} />
          ))}
        </div>
      </div>
    </SlideShell>
  );
}
