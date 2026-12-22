import type { ReactNode, RefObject } from 'react';

interface SlideShellProps {
  id: string;
  titleId: string;
  className?: string;
  children: ReactNode;
  center?: boolean;
  /** Rendered directly inside the section (before the centered content), so it can be full-bleed. */
  overlay?: ReactNode;
  /** Forwarded ref to the <section> element. */
  sectionRef?: RefObject<HTMLElement | null>;
}

export function SlideShell({
  id,
  titleId,
  className = 'bg-cream',
  children,
  center = true,
  overlay,
  sectionRef,
}: SlideShellProps) {
  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={titleId}
      className={`relative min-h-[100svh] md:min-h-[calc(100svh-4rem)] snap-start flex flex-col px-6 py-16 overflow-hidden ${
        center ? 'justify-center' : ''
      } ${className}`}
    >
      {overlay}
      <div className="relative z-10 w-full max-w-md mx-auto">{children}</div>
    </section>
  );
}
