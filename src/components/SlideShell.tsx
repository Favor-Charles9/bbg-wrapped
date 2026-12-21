import type { ReactNode } from 'react';

interface SlideShellProps {
  id: string;
  titleId: string;
  className?: string;
  children: ReactNode;
  center?: boolean;
}

export function SlideShell({
  id,
  titleId,
  className = 'bg-cream',
  children,
  center = true,
}: SlideShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`relative min-h-[100svh] md:min-h-[calc(100svh-4rem)] snap-start flex flex-col px-6 py-16 overflow-hidden ${
        center ? 'justify-center' : ''
      } ${className}`}
    >
      <div className="relative z-10 w-full max-w-md mx-auto">{children}</div>
    </section>
  );
}
