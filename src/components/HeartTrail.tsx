import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface TrailHeart {
  id: number;
  x: number;
  y: number;
  drift: number;
  size: number;
  dur: number;
  color: string;
}

const COLORS = ['#C9A227', '#E8CE7A', '#F7C6D0', '#7C6BB0', '#6B9BD1'];

interface HeartTrailProps {
  containerRef: RefObject<HTMLElement | null>;
}

export function HeartTrail({ containerRef }: HeartTrailProps) {
  const reducedMotion = useReducedMotion();
  const [hearts, setHearts] = useState<TrailHeart[]>([]);
  const lastRef = useRef(0);
  const idRef = useRef(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastRef.current < 55) return;
      lastRef.current = now;

      const rect = el.getBoundingClientRect();
      const seed = Math.floor(Math.random() * 1000);
      const heart: TrailHeart = {
        id: idRef.current++,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        drift: Math.random() * 40 - 20,
        size: 8 + (seed % 8),
        dur: 0.7 + (seed % 5) * 0.1,
        color: COLORS[seed % COLORS.length],
      };

      setHearts((prev) => [...prev.slice(-12), heart]);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    return () => el.removeEventListener('pointermove', onMove);
  }, [containerRef, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
    >
      {hearts.map((h) => (
        <span
          key={h.id}
          onAnimationEnd={() =>
            setHearts((arr) => arr.filter((x) => x.id !== h.id))
          }
          style={
            {
              left: h.x,
              top: h.y,
              color: h.color,
              fontSize: h.size,
              '--hx': `${h.drift}px`,
              '--h-dur': `${h.dur}s`,
            } as CSSProperties
          }
          className="absolute -translate-x-1/2 -translate-y-1/2 leading-none select-none animate-heart-rise"
        >
          {'\u2665'}
        </span>
      ))}
    </div>
  );
}
