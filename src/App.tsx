import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { content } from './content';
import { ScrollContext } from './context/ScrollContext';
import { useAudio } from './hooks/useAudio';
import { useReducedMotion } from './hooks/useReducedMotion';
import { MuteButton } from './components/MuteButton';
import { ProgressDots } from './components/ProgressDots';
import { Slide01Hero } from './slides/Slide01Hero';
import { Slide02Numbers } from './slides/Slide02Numbers';
import { Slide03Ups } from './slides/Slide03Ups';
import { Slide04HardPart } from './slides/Slide04HardPart';
import { Slide05Anyway } from './slides/Slide05Anyway';
import { Slide06Us } from './slides/Slide06Us';
import { Slide07Letter } from './slides/Slide07Letter';
import { Slide08End } from './slides/Slide08End';
import { Slide09Finale } from './slides/Slide09Finale';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_SLIDES = 9;

export function App() {
  const [scrollEl, setScrollEl] = useState<HTMLElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  const reducedMotion = useReducedMotion();
  const { hasAudio, playing, toggle, play } = useAudio(
    content.audio.src,
    content.audio.volume,
  );

  useEffect(() => {
    if (!scrollEl) return;
    scrollEl.scrollTo({ top: 0, behavior: 'auto' });

    const sections = Array.from(
      scrollEl.querySelectorAll<HTMLElement>('section[id^="slide-"]'),
    );

    const updateActiveSlide = () => {
      if (scrollEl.scrollTop > 20) {
        setHasScrolled(true);
      }

      const containerRect = scrollEl.getBoundingClientRect();
      const viewportCenter = containerRect.top + containerRect.height / 2;

      let closestIndex = 0;
      let closestDist = Infinity;

      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
          closestIndex = index;
          closestDist = 0;
          return;
        }
        const sectionCenter = rect.top + rect.height / 2;
        const dist = Math.abs(sectionCenter - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIndex = index;
        }
      });

      setActiveSlide(closestIndex);
    };

    updateActiveSlide();
    scrollEl.addEventListener('scroll', updateActiveSlide, { passive: true });
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshId);
      scrollEl.removeEventListener('scroll', updateActiveSlide);
    };
  }, [scrollEl]);

  const scrollToSlide = useCallback(
    (index: number) => {
      if (!scrollEl) return;
      const target = scrollEl.querySelector<HTMLElement>(`#slide-${index + 1}`);
      if (!target) return;
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [scrollEl, reducedMotion],
  );

  const handleHeroStart = useCallback(() => {
    if (content.audio.startOnHeroTap) {
      play();
    }
    scrollToSlide(1);
  }, [play, scrollToSlide]);

  const handleRestart = useCallback(() => {
    scrollToSlide(0);
  }, [scrollToSlide]);

  return (
    <ScrollContext.Provider value={{ scrollEl }}>
      <div className="min-h-[100svh] w-full bg-cream-deep md:flex md:items-center md:justify-center">
        <div className="relative w-full md:my-8 md:max-w-[430px] md:mx-auto bg-cream md:rounded-3xl md:shadow-[0_20px_60px_rgba(58,46,42,0.12)] md:border md:border-gold/15 overflow-hidden">
          <MuteButton
            hasAudio={hasAudio}
            playing={playing}
            onToggle={toggle}
          />

          <ProgressDots
            total={TOTAL_SLIDES}
            activeIndex={activeSlide}
            onSelect={scrollToSlide}
          />

          <main
            ref={setScrollEl}
            className="h-[100svh] md:h-[calc(100svh-4rem)] overflow-y-scroll snap-y snap-mandatory scroll-smooth overscroll-contain scrollbar-hide pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
          >
            <Slide01Hero onStart={handleHeroStart} hasScrolled={hasScrolled} />
            <Slide02Numbers />
            <Slide03Ups />
            <Slide04HardPart />
            <Slide05Anyway />
            <Slide06Us />
            <Slide07Letter />
            <Slide08End />
            <Slide09Finale onRestart={handleRestart} />
          </main>
        </div>
      </div>
    </ScrollContext.Provider>
  );
}

export default App;
