import { useEffect, useRef, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DUR_COUNT } from '../lib/motion';
import { useScrollContainer } from '../context/ScrollContext';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const defaultFormatter = (n: number): string =>
  new Intl.NumberFormat('en-US').format(Math.round(n));

export interface CountUpOptions {
  duration?: number;
  format?: (n: number) => string;
  start?: boolean;
}

export function useCountUp(
  triggerRef: RefObject<HTMLElement | null>,
  target: number,
  opts: CountUpOptions = {},
): string {
  const {
    duration = DUR_COUNT,
    format = defaultFormatter,
    start = true,
  } = opts;

  const formatRef = useRef(format);
  formatRef.current = format;

  const scrollEl = useScrollContainer();
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState<string>(() =>
    reducedMotion ? formatRef.current(target) : formatRef.current(0),
  );

  useEffect(() => {
    if (reducedMotion || !start) {
      setDisplay(formatRef.current(target));
      return;
    }

    const el = triggerRef.current;
    if (!el || !scrollEl) return;

    const counter = { v: 0 };
    let tween: gsap.core.Tween | null = null;

    const play = () => {
      if (tween) return;
      tween = gsap.to(counter, {
        v: target,
        duration,
        ease: 'power1.out',
        onUpdate: () => {
          setDisplay(formatRef.current(counter.v));
        },
        onComplete: () => {
          setDisplay(formatRef.current(target));
        },
      });
    };

    const trigger = ScrollTrigger.create({
      trigger: el,
      scroller: scrollEl,
      start: 'top 85%',
      once: true,
      onEnter: play,
    });

    if (trigger.progress > 0 || trigger.isActive) {
      play();
    }

    return () => {
      trigger.kill();
      tween?.kill();
    };
  }, [triggerRef, target, duration, start, scrollEl, reducedMotion]);

  return display;
}
