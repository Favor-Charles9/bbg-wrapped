import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DUR_REVEAL, EASE_OUT, REVEAL_Y, STAGGER } from '../lib/motion';
import { useScrollContainer } from '../context/ScrollContext';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export interface RevealOptions {
  start?: string;
  stagger?: number;
  y?: number;
  duration?: number;
  once?: boolean;
}

export function useReveal(
  ref: RefObject<HTMLElement | null>,
  opts: RevealOptions = {},
): void {
  const {
    start = 'top 70%',
    stagger = STAGGER,
    y = REVEAL_Y,
    duration = DUR_REVEAL,
    once = true,
  } = opts;

  const scrollEl = useScrollContainer();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = ref.current;
    if (!container || !scrollEl) return;

    const elements = Array.from(
      container.querySelectorAll<HTMLElement>('[data-reveal]'),
    );
    if (elements.length === 0) return;

    if (reducedMotion) {
      gsap.set(elements, { opacity: 1, y: 0, clearProps: 'transform' });
      return;
    }

    gsap.set(elements, { opacity: 0, y });

    const tl = gsap.timeline({ paused: true });
    tl.to(elements, {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease: EASE_OUT,
      clearProps: 'transform',
    });

    const trigger = ScrollTrigger.create({
      trigger: container,
      scroller: scrollEl,
      start,
      once,
      onEnter: () => tl.play(),
    });

    if (trigger.progress > 0 || trigger.isActive) {
      tl.play();
    }

    return () => {
      trigger.kill();
      tl.kill();
    };
  }, [ref, scrollEl, reducedMotion, start, stagger, y, duration, once]);
}
