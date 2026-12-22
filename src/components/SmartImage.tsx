import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PhotoPlaceholder } from './PhotoPlaceholder';
import { useScrollContainer } from '../context/ScrollContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface SmartImageProps {
  src?: string;
  alt: string;
  aspect?: string;
  className?: string;
  placeholderClassName?: string;
  /**
   * Vertical scroll-scrub parallax strength (yPercent range). 0 disables it.
   * The image is scaled up slightly so movement never reveals the container edge.
   */
  parallax?: number;
}

export function SmartImage({
  src,
  alt,
  aspect = 'aspect-[4/5]',
  className = '',
  placeholderClassName = '',
  parallax = 0,
}: SmartImageProps) {
  const [errored, setErrored] = useState(!src);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const scrollEl = useScrollContainer();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const img = imgRef.current;
    const wrap = wrapRef.current;
    if (!img || !wrap || !scrollEl || parallax <= 0 || reducedMotion) return;

    const scale = 1 + (parallax * 2 + 2) / 100;
    const tween = gsap.fromTo(
      img,
      { yPercent: -parallax, scale },
      {
        yPercent: parallax,
        scale,
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          scroller: scrollEl,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [src, parallax, scrollEl, reducedMotion]);

  if (errored || !src) {
    return (
      <PhotoPlaceholder
        alt={alt}
        aspect={aspect}
        className={placeholderClassName}
      />
    );
  }

  return (
    <div
      ref={wrapRef}
      className={`${aspect} w-full overflow-hidden bg-cream-deep`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        className={`w-full h-full object-cover will-change-transform ${className}`}
      />
    </div>
  );
}
