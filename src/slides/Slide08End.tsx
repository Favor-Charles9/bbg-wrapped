import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { content } from '../content';
import { SlideShell } from '../components/SlideShell';
import { HeartConfetti } from '../components/HeartConfetti';
import { HeartTrail } from '../components/HeartTrail';
import { useReveal } from '../hooks/useReveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Slide08EndProps {
  onRestart: () => void;
}

export function Slide08End({ onRestart }: Slide08EndProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [burstId, setBurstId] = useState(0);
  const [hasTappedHeart, setHasTappedHeart] = useState(false);
  const [reducedPulse, setReducedPulse] = useState(false);
  const [secretRevealed, setSecretRevealed] = useState(false);

  const lastTapRef = useRef<number>(0);
  const cleanupTimerRef = useRef<number | null>(null);
  const longPressTimerRef = useRef<number | null>(null);

  useReveal(containerRef, { stagger: 0.14, start: 'top 75%' });

  useEffect(() => {
    return () => {
      if (cleanupTimerRef.current !== null) {
        window.clearTimeout(cleanupTimerRef.current);
      }
      if (longPressTimerRef.current !== null) {
        window.clearTimeout(longPressTimerRef.current);
      }
    };
  }, []);

  const handleHeartTap = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 1000) return;
    lastTapRef.current = now;
    setHasTappedHeart(true);

    if (reducedMotion) {
      setReducedPulse(true);
      if (cleanupTimerRef.current !== null) {
        window.clearTimeout(cleanupTimerRef.current);
      }
      cleanupTimerRef.current = window.setTimeout(() => {
        setReducedPulse(false);
      }, 400);
      return;
    }

    setBurstId((prev) => prev + 1);
    if (cleanupTimerRef.current !== null) {
      window.clearTimeout(cleanupTimerRef.current);
    }
    cleanupTimerRef.current = window.setTimeout(() => {
      setBurstId(0);
    }, 2500);
  };

  const clearLongPress = () => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const startLongPress = () => {
    clearLongPress();
    longPressTimerRef.current = window.setTimeout(() => {
      setSecretRevealed(true);
    }, 600);
  };

  return (
    <SlideShell
      id="slide-8"
      titleId="slide-8-title"
      className="bg-cream"
      sectionRef={sectionRef}
      overlay={<HeartTrail containerRef={sectionRef} />}
    >
      <HeartConfetti burstId={burstId} />

      <div
        ref={containerRef}
        className="flex flex-col items-center text-center"
      >
        <h2
          id="slide-8-title"
          data-reveal
          className="font-display text-3xl font-semibold leading-tight text-ink text-balance"
        >
          Here&apos;s to 2027, <span className="italic">babygirl.</span>
        </h2>

        <p
          data-reveal
          className="font-body text-base text-ink-soft mt-3 text-pretty"
        >
          {content.end.sub}
        </p>

        <div data-reveal className="mt-10 flex flex-col items-center">
          <button
            type="button"
            onClick={handleHeartTap}
            aria-label="Send love confetti"
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${
              reducedPulse ? 'scale-110' : ''
            }`}
          >
            <Heart
              className={`w-14 h-14 text-gold fill-gold drop-shadow-[0_8px_24px_rgba(201,162,39,0.35)] ${
                reducedMotion ? '' : 'animate-pulse'
              }`}
              aria-hidden="true"
            />
          </button>

          <span
            className={`font-body text-xs text-ink-soft mt-2 transition-opacity duration-500 ${
              hasTappedHeart ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {content.end.tapHint}
          </span>
        </div>

        <div data-reveal className="mt-12 flex flex-col items-center gap-2">
          <button
            type="button"
            onPointerDown={startLongPress}
            onPointerUp={clearLongPress}
            onPointerLeave={clearLongPress}
            onPointerCancel={clearLongPress}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSecretRevealed((prev) => !prev);
              }
            }}
            aria-label="Signature — press and hold for a hidden note"
            className="font-body text-xs text-ink-soft select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream rounded px-2 py-1"
          >
            {content.end.signature}
          </button>

          <p
            aria-live="polite"
            className={`font-display italic text-xs text-gold transition-opacity duration-500 min-h-[1rem] ${
              secretRevealed ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {secretRevealed ? content.end.secretSignature : ''}
          </p>

          <button
            type="button"
            onClick={onRestart}
            className="mt-3 font-body text-xs underline text-ink-soft hover:text-ink transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream rounded px-2 py-1"
          >
            start over
          </button>
        </div>
      </div>
    </SlideShell>
  );
}
