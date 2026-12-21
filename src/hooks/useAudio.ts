import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export interface AudioState {
  hasAudio: boolean;
  playing: boolean;
  toggle: () => void;
  play: () => void;
}

export function useAudio(src: string, targetVolume = 0.6): AudioState {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTweenRef = useRef<gsap.core.Tween | null>(null);
  const [hasAudio, setHasAudio] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio();
    audio.src = src;
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;

    const handleError = () => {
      setHasAudio(false);
      setPlaying(false);
    };

    const handleCanPlay = () => {
      setHasAudio(true);
    };

    audio.addEventListener('error', handleError);
    audio.addEventListener('canplaythrough', handleCanPlay);
    audioRef.current = audio;

    // Verify source availability gracefully and reject HTML fallback pages
    fetch(src, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') ?? '';
        if (!res.ok || contentType.includes('text/html')) {
          setHasAudio(false);
        }
      })
      .catch(() => {
        // Rely on audio element error listeners if HEAD is blocked
      });

    return () => {
      fadeTweenRef.current?.kill();
      audio.pause();
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audioRef.current = null;
    };
  }, [src]);

  const fadeTo = useCallback(
    (vol: number, duration: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;
      fadeTweenRef.current?.kill();
      fadeTweenRef.current = gsap.to(audio, {
        volume: vol,
        duration,
        ease: 'power1.inOut',
        onComplete,
      });
    },
    [],
  );

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !hasAudio || playing) return;

    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setPlaying(true);
          fadeTo(targetVolume, 1);
        })
        .catch(() => {
          setPlaying(false);
        });
    } else {
      setPlaying(true);
      fadeTo(targetVolume, 1);
    }
  }, [hasAudio, playing, targetVolume, fadeTo]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !playing) return;
    setPlaying(false);
    fadeTo(0, 0.4, () => {
      audio.pause();
    });
  }, [playing, fadeTo]);

  const toggle = useCallback(() => {
    if (!hasAudio) return;
    if (playing) {
      pause();
    } else {
      play();
    }
  }, [hasAudio, playing, play, pause]);

  return { hasAudio, playing, toggle, play };
}
