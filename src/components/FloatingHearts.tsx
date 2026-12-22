import type { CSSProperties } from 'react';
import { Heart as HeartIcon } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface FloatingHeartPoint {
  left: string;
  top: string;
  size: number;
  dur: string;
  delay: string;
  isIcon: boolean;
}

const FLOATING_HEART_POINTS: FloatingHeartPoint[] = [
  { left: '12%', top: '14%', size: 8, dur: '6.5s', delay: '0s', isIcon: true },
  { left: '82%', top: '18%', size: 6, dur: '8s', delay: '1.1s', isIcon: false },
  { left: '24%', top: '34%', size: 5, dur: '7.2s', delay: '0.6s', isIcon: false },
  { left: '74%', top: '38%', size: 10, dur: '9s', delay: '2.2s', isIcon: true },
  { left: '15%', top: '62%', size: 6, dur: '6.8s', delay: '1.6s', isIcon: false },
  { left: '86%', top: '68%', size: 7, dur: '8.4s', delay: '0.4s', isIcon: false },
  { left: '34%', top: '80%', size: 9, dur: '7.6s', delay: '2.8s', isIcon: true },
  { left: '66%', top: '84%', size: 5, dur: '9.5s', delay: '1.9s', isIcon: false },
  { left: '48%', top: '12%', size: 5, dur: '7s', delay: '3.1s', isIcon: false },
  { left: '9%', top: '44%', size: 8, dur: '8.8s', delay: '0.9s', isIcon: true },
  { left: '90%', top: '50%', size: 6, dur: '6.4s', delay: '2.5s', isIcon: false },
  { left: '54%', top: '74%', size: 6, dur: '7.9s', delay: '0.2s', isIcon: false },
  { left: '22%', top: '90%', size: 7, dur: '8.2s', delay: '1.4s', isIcon: false },
  { left: '78%', top: '92%', size: 9, dur: '9.2s', delay: '2.1s', isIcon: true },
];

interface FloatingHeartsProps {
  count?: number;
  opacityClass?: string;
}

export function FloatingHearts({
  count = 14,
  opacityClass = 'opacity-40',
}: FloatingHeartsProps) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;

  const items = FLOATING_HEART_POINTS.slice(0, count);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${opacityClass}`}
    >
      {items.map((pt, idx) => {
        const style = {
          left: pt.left,
          top: pt.top,
          '--float-dur': pt.dur,
          '--float-delay': pt.delay,
        } as CSSProperties;

        return (
          <span
            key={idx}
            style={style}
            className="absolute text-gold animate-heart-float"
          >
            {pt.isIcon ? (
              <HeartIcon
                style={{ width: pt.size + 4, height: pt.size + 4 }}
                strokeWidth={1.6}
              />
            ) : (
              <span
                style={{ fontSize: pt.size + 4 }}
                className="block leading-none text-gold-light"
              >
                {'\u2665'}
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}
