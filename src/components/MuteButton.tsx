import { Volume2, VolumeX } from 'lucide-react';

interface MuteButtonProps {
  hasAudio: boolean;
  playing: boolean;
  onToggle: () => void;
}

export function MuteButton({ hasAudio, playing, onToggle }: MuteButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={!hasAudio}
      aria-label="Toggle music"
      aria-pressed={playing}
      aria-disabled={!hasAudio}
      className={`pointer-events-auto absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-cream/80 backdrop-blur border border-gold/40 flex items-center justify-center text-gold shadow-[0_4px_20px_rgba(58,46,42,0.06)] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${
        hasAudio
          ? 'hover:bg-cream active:scale-95'
          : 'opacity-40 cursor-not-allowed'
      }`}
    >
      {playing ? (
        <Volume2 className="w-4 h-4" aria-hidden="true" />
      ) : (
        <VolumeX className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}
