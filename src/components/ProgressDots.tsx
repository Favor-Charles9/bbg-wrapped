interface ProgressDotsProps {
  total: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function ProgressDots({
  total,
  activeIndex,
  onSelect,
}: ProgressDotsProps) {
  return (
    <nav
      aria-label="Slide navigation"
      className="pointer-events-auto absolute right-2 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-0.5"
    >
      {Array.from({ length: total }, (_, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={index}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={isActive ? 'true' : undefined}
            className="w-7 h-7 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1 focus-visible:ring-offset-cream"
          >
            <span
              className={`block w-2 h-2 rounded-full transition-all duration-300 ${
                isActive
                  ? 'bg-gold scale-125'
                  : 'bg-gold/25 hover:bg-gold/50'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
