import { useMemo, type CSSProperties } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeartConfettiProps {
  burstId: number;
  /** Number of confetti objects released on each burst. */
  count?: number;
}

const COLORS = [
  '#C9A227',
  '#E8CE7A',
  '#F7C6D0',
  '#FFF6EC',
  '#7C6BB0',
  '#6B9BD1',
];

interface Particle {
  left: string;
  startY: string;
  txMid: string;
  txEnd: string;
  size: number;
  color: string;
  dur: string;
  delay: string;
  isHeart: boolean;
}

export function HeartConfetti({ burstId, count = 100 }: HeartConfettiProps) {
  const reducedMotion = useReducedMotion();

  const particles = useMemo<Particle[]>(() => {
    if (burstId === 0 || reducedMotion) return [];
    return Array.from({ length: count }, (_, i) => {
      const seed = (i * 37 + burstId * 13) % 100;
      const spreadX = ((i % 2 === 0 ? 1 : -1) * (10 + (seed % 55))).toFixed(0);
      return {
        left: `${(i * 1 + (seed % 12)) % 96 + 2}%`,
        startY: `${50 + (seed % 20)}vh`,
        txMid: `${Number(spreadX) * 0.5}px`,
        txEnd: `${spreadX}px`,
        size: 6 + (seed % 10),
        color: COLORS[i % COLORS.length],
        dur: `${(2.5 + (seed % 10) * 0.35).toFixed(2)}s`,
        delay: `${((seed % 12) * 0.04).toFixed(2)}s`,
        isHeart: i % 3 !== 0,
      };
    });
  }, [burstId, count, reducedMotion]);

  if (burstId === 0 || reducedMotion) return null;

  return (
    <div
      key={burstId}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {particles.map((p, idx) => {
        const style = {
          left: p.left,
          top: p.startY,
          color: p.color,
          fontSize: `${p.size}px`,
          '--tx-mid': p.txMid,
          '--tx-end': p.txEnd,
          '--c-dur': p.dur,
          '--c-delay': p.delay,
        } as CSSProperties;

        return (
          <span
            key={idx}
            style={style}
            className="absolute leading-none select-none animate-confetti-fall"
          >
            {p.isHeart ? (
              '♥'
            ) : (
              <span
                style={{
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  backgroundColor: p.color,
                }}
                className="block rounded-full"
              />
            )}
          </span>
        );
      })}
    </div>
  );
}
