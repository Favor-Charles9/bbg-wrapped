import { useEffect, useRef, useState } from 'react';
import { content } from '../content';
import { KintsugiCrack } from '../components/KintsugiCrack';
import { useReveal } from '../hooks/useReveal';

export function Slide04HardPart() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [noteVisible, setNoteVisible] = useState(false);
  const noteTimerRef = useRef<number | null>(null);

  useReveal(contentRef, {
    stagger: 0.25,
    duration: 0.7,
    start: 'top 70%',
  });

  useEffect(() => {
    return () => {
      if (noteTimerRef.current !== null) {
        window.clearTimeout(noteTimerRef.current);
      }
    };
  }, []);

  const handleRevealNote = () => {
    setNoteVisible(true);
    if (noteTimerRef.current !== null) {
      window.clearTimeout(noteTimerRef.current);
    }
    noteTimerRef.current = window.setTimeout(() => {
      setNoteVisible(false);
    }, 3000);
  };

  return (
    <section
      ref={sectionRef}
      id="slide-4"
      aria-labelledby="slide-4-title"
      className="relative min-h-[100svh] md:min-h-[calc(100svh-4rem)] snap-start flex flex-col justify-center px-6 py-16 overflow-hidden bg-gradient-to-b from-soft-rose/60 via-cream to-cream"
    >
      <KintsugiCrack slideRef={sectionRef} onRevealNote={handleRevealNote} />

      <div
        ref={contentRef}
        className="relative z-10 w-full max-w-md mx-auto text-center"
      >
        <p
          id="slide-4-title"
          data-reveal
          className="font-body text-xs uppercase tracking-[0.2em] text-rose-deep"
        >
          {content.hardPart.eyebrow}
        </p>

        <div className="space-y-4 mt-6">
          {content.hardPart.lines.map((line, idx) => {
            const isFinal = idx === content.hardPart.lines.length - 1;
            return (
              <p
                key={idx}
                data-reveal
                className={`font-display text-xl leading-relaxed text-ink text-pretty ${
                  isFinal ? 'font-semibold' : ''
                }`}
              >
                {line}
              </p>
            );
          })}
        </div>

        <p
          data-reveal
          className="font-display italic text-2xl text-gold mt-8 leading-snug text-balance"
        >
          {content.hardPart.closing}
        </p>

        <p
          aria-live="polite"
          className={`font-display italic text-sm text-ink-soft mt-4 min-h-[1.25rem] transition-opacity duration-500 ${
            noteVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {noteVisible ? content.hardPart.easterEgg : ''}
        </p>
      </div>
    </section>
  );
}
