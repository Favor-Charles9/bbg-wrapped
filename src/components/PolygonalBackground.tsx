import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const POLYGONS = [
  { id: 'p1', points: '135,0 372,0 263,174 97,66' },
  { id: 'p2', points: '0,0 126,0 0,213' },
  { id: 'p3', points: '380,11 380,245 272,178' },
  { id: 'p4', points: '96,78 191,143 91,345 32,176 86,83' },
  { id: 'p5', points: '200,146 342,238 127,294' },
  { id: 'p6', points: '25,189 81,339 80,352 0,352 0,231' },
  { id: 'p7', points: '235,278 346,249 380,260 380,459' },
  { id: 'p8', points: '122,306 221,281 326,413 97,353' },
  { id: 'p9', points: '95,367 195,391 285,536 95,561' },
  { id: 'p10', points: '211,398 341,431 380,477 380,665' },
  { id: 'p11', points: '0,363 86,364 86,676 0,676' },
  { id: 'p12', points: '94,574 292,548 372,676 94,676' },
];

interface PolygonItemProps {
  id: string;
  points: string;
  photo?: string;
  reducedMotion: boolean;
}

function PolygonItem({
  id,
  points,
  photo,
  reducedMotion,
}: PolygonItemProps) {
  const ref = useRef<SVGGElement | null>(null);
  const [transform, setTransform] = useState('');
  const [active, setActive] = useState(false);
  const pointerFine =
    typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

  useEffect(() => {
    const el = ref.current;
    if (!el || !pointerFine || reducedMotion) return;

    const handleMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width / 2)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height / 2)));

      const rotateY = dx * -7;
      const rotateX = dy * 7;
      const tx = dx * 5;
      const ty = dy * 5;

      setTransform(
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate(${tx}px, ${ty}px)`
      );
    };

    const handleEnter = () => setActive(true);
    const handleLeave = () => {
      setActive(false);
      setTransform('');
    };

    el.addEventListener('pointermove', handleMove);
    el.addEventListener('pointerenter', handleEnter);
    el.addEventListener('pointerleave', handleLeave);

    return () => {
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerenter', handleEnter);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, [reducedMotion]);

  const transition = transform
    ? 'none'
    : 'transform 350ms ease-out, opacity 350ms ease-out';

  return (
    <g
      ref={ref}
      style={{
        transform,
        transformOrigin: 'center',
        transformBox: 'fill-box',
        transition,
        opacity: active ? 1 : 0.75,
      }}
    >
      <polygon points={points} fill={`url(#pattern-${id})`} />
    </g>
  );
}

interface PolygonalBackgroundProps {
  photos?: Record<string, string>;
}

export function PolygonalBackground({ photos = {} }: PolygonalBackgroundProps = {}) {
  const reducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 380 676"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        minWidth: 380,
        minHeight: 676,
        display: 'block',
        perspective: '800px',
      }}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="380" height="676" fill="#FFFFFF" />
      <defs>
        {POLYGONS.map((p) => {
          const src = photos[p.id];
          return (
            <pattern
              key={p.id}
              id={`pattern-${p.id}`}
              patternUnits={src ? 'objectBoundingBox' : 'userSpaceOnUse'}
              patternContentUnits={src ? 'objectBoundingBox' : 'userSpaceOnUse'}
              width={src ? 1 : 380}
              height={src ? 1 : 676}
            >
              {src ? (
                <image
                  href={src}
                  width="1"
                  height="1"
                  preserveAspectRatio="xMidYMid slice"
                />
              ) : (
                <>
                  <rect
                    x="2"
                    y="2"
                    width="376"
                    height="672"
                    fill="none"
                    stroke="#C9A227"
                    strokeWidth="0.5"
                  />
                  <text
                    x="190"
                    y="338"
                    textAnchor="middle"
                    dy="0.35em"
                    fontSize="9"
                    fill="#A89686"
                    fontFamily="system-ui, -apple-system, sans-serif"
                    letterSpacing="0.05em"
                  >
                    PHOTO {p.id.slice(1)}
                  </text>
                </>
              )}
            </pattern>
          );
        })}
      </defs>
      {POLYGONS.map((p) => (
        <PolygonItem
          key={p.id}
          id={p.id}
          points={p.points}
          photo={photos[p.id]}
          reducedMotion={reducedMotion}
        />
      ))}
    </svg>
  );
}
