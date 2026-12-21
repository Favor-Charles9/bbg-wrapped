import { Image } from 'lucide-react';

interface PhotoPlaceholderProps {
  alt: string;
  className?: string;
  aspect?: string;
  label?: string;
}

export function PhotoPlaceholder({
  alt,
  className = '',
  aspect = 'aspect-[4/5]',
  label = 'photo coming soon',
}: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`${aspect} w-full bg-gradient-to-br from-blush-soft via-cream to-cream-deep flex flex-col items-center justify-center gap-2 select-none ${className}`}
    >
      <Image className="w-8 h-8 text-gold/40" aria-hidden="true" />
      <span className="font-body text-[10px] tracking-wider text-ink-soft/60">
        {label}
      </span>
    </div>
  );
}
