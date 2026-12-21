import { useRef } from 'react';
import { content } from '../content';
import type { Stat } from '../types';
import { SlideShell } from '../components/SlideShell';
import { useCountUp } from '../hooks/useCountUp';
import { useReveal } from '../hooks/useReveal';

function formatStat(stat: Stat, value: number): string {
  const formatted = new Intl.NumberFormat('en-US').format(Math.round(value));
  return `${formatted}${stat.suffix ?? ''}`;
}

function StatCard({ stat }: { stat: Stat }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const displayValue = useCountUp(cardRef, stat.value, {
    format: (n) => formatStat(stat, n),
  });

  if (stat.size === 'headline') {
    return (
      <div
        ref={cardRef}
        data-reveal
        className="bg-cream-deep/70 rounded-2xl p-4 border border-gold/20 shadow-[0_4px_20px_rgba(58,46,42,0.06)]"
      >
        <div className="font-display text-4xl font-bold text-gold tabular-nums min-h-[2.5rem]">
          {displayValue}
        </div>
        <div className="font-body text-xs text-ink-soft mt-1">{stat.label}</div>
      </div>
    );
  }

  if (stat.size === 'wide') {
    return (
      <div
        ref={cardRef}
        data-reveal
        className="col-span-2 bg-cream-deep/70 rounded-2xl p-4 border border-gold/20 shadow-[0_4px_20px_rgba(58,46,42,0.06)]"
      >
        <div className="font-display text-[clamp(1.25rem,6vw,2rem)] font-bold text-gold tabular-nums leading-tight min-h-[2rem]">
          {displayValue}
        </div>
        <div className="font-body text-xs text-ink-soft mt-1 text-pretty">
          {stat.label}
        </div>
      </div>
    );
  }

  const dotColor =
    stat.accent === 'her-purple'
      ? 'bg-her-purple'
      : stat.accent === 'her-blue'
        ? 'bg-her-blue'
        : 'bg-gold';

  return (
    <div
      ref={cardRef}
      data-reveal
      className="flex items-start gap-2 py-1.5"
    >
      <span
        aria-hidden="true"
        className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${dotColor}`}
      />
      <div>
        <div className="font-display text-xl font-semibold text-gold tabular-nums leading-tight">
          {displayValue}
        </div>
        <div className="font-body text-[11px] text-ink-soft">{stat.label}</div>
      </div>
    </div>
  );
}

export function Slide02Numbers() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  useReveal(containerRef, { stagger: 0.06, start: 'top 75%' });

  const headlineStats = content.numbers.stats.filter(
    (s) => s.size === 'headline',
  );
  const compactStats = content.numbers.stats.filter(
    (s) => s.size === 'compact',
  );
  const wideStats = content.numbers.stats.filter((s) => s.size === 'wide');

  const tickerItems = [...content.numbers.ticker, ...content.numbers.ticker];

  return (
    <SlideShell
      id="slide-2"
      titleId="slide-2-title"
      className="bg-cream-deep"
      center={false}
    >
      <div ref={containerRef} className="py-4">
        <p
          data-reveal
          className="font-body text-xs uppercase tracking-[0.2em] text-ink-soft"
        >
          {content.numbers.eyebrow}
        </p>

        <h2
          id="slide-2-title"
          data-reveal
          className="font-display text-3xl font-semibold leading-tight text-ink mt-2 text-balance"
        >
          {content.numbers.headline}
        </h2>

        <div className="grid grid-cols-2 gap-3 mt-6">
          {headlineStats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-5 px-1">
          {compactStats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 mt-5">
          {wideStats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>

        <div
          data-reveal
          aria-hidden="true"
          className="mt-6 overflow-hidden whitespace-nowrap border-y border-gold/20 py-2"
        >
          <div className="inline-flex items-center gap-4 animate-marquee text-xs text-ink-soft">
            {tickerItems.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-4">
                <span>{item}</span>
                <span className="w-1 h-1 rounded-full bg-gold" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
