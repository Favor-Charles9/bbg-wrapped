import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollContainer } from '../context/ScrollContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface KintsugiCrackProps {
  slideRef: RefObject<HTMLElement | null>;
  onRevealNote: () => void;
}

const CRACK_PATH =
  'M 160 0 L 154 75 L 170 140 L 146 210 L 166 285 L 152 355 L 160 400 L 172 455 L 149 525 L 165 605 L 154 685 L 162 800';

const MINI_BURST = [
  { bx: '-28px', by: '-34px' },
  { bx: '30px', by: '-28px' },
  { bx: '-36px', by: '14px' },
  { bx: '34px', by: '18px' },
  { bx: '0px', by: '-42px' },
  { bx: '-16px', by: '36px' },
  { bx: '20px', by: '38px' },
];

export function KintsugiCrack({ slideRef, onRevealNote }: KintsugiCrackProps) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const shimmerRef = useRef<SVGPathElement | null>(null);
  const scrollEl = useScrollContainer();
  const reducedMotion = useReducedMotion();
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    const path = pathRef.current;
    const shimmer = shimmerRef.current;
    const slide = slideRef.current;
    if (!path || !shimmer || !slide) return;

    const length = path.getTotalLength();

    if (reducedMotion || !scrollEl) {
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: 0,
      });
      gsap.set(shimmer, { opacity: 0 });
      return;
    }

    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });
    gsap.set(shimmer, {
      strokeDasharray: length,
      strokeDashoffset: 0,
      opacity: 0,
    });

    const tl = gsap.timeline({ paused: true });
    tl.to(path, {
      strokeDashoffset: 0,
      duration: 2.2,
      ease: 'power1.inOut',
    }).to(shimmer, {
      opacity: 0.65,
      duration: 0.45,
      ease: 'power1.in',
      yoyo: true,
      repeat: 1,
    });

    const trigger = ScrollTrigger.create({
      trigger: slide,
      scroller: scrollEl,
      start: 'top 65%',
      once: true,
      onEnter: () => tl.play(),
    });

    if (trigger.progress > 0 || trigger.isActive) {
      tl.play();
    }

    return () => {
      trigger.kill();
      tl.kill();
    };
  }, [slideRef, scrollEl, reducedMotion]);

  const handleDotClick = () => {
    if (!reducedMotion) {
      setBurstKey((prev) => prev + 1);
    }
    onRevealNote();
  };

  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 320 800"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
      >
        <path
          ref={pathRef}
          d={CRACK_PATH}
          fill="none"
          stroke="#C9A227"
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          ref={shimmerRef}
          d={CRACK_PATH}
          fill="none"
          stroke="#E8CE7A"
          strokeWidth={3}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ opacity: 0 }}
        />
      </svg>

      {/* Midpoint gold dot trigger */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        {burstKey > 0 && !reducedMotion && (
          <div key={burstKey} aria-hidden="true" className="pointer-events-none">
            {MINI_BURST.map((p, idx) => (
              <span
                key={idx}
                style={
                  {
                    '--bx': p.bx,
                    '--by': p.by,
                  } as CSSProperties
                }
                className="absolute left-1/2 top-1/2 -ml-1 -mt-1 w-2 h-2 rounded-full bg-gold-light animate-burst-out"
              />
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={handleDotClick}
          aria-label="Reveal a note"
          className="w-10 h-10 -m-3 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
        >
          <span className="w-3 h-3 rounded-full bg-gold shadow-[0_0_12px_rgba(201,162,39,0.55)] transition-transform hover:scale-125 active:scale-95" />
        </button>
      </div>
    </>
  );
}
