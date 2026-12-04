import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'multiverse_audio_enabled';

export function useAudio() {
  // Always start muted until user explicitly enables sound (never autoplay)
  const [isMuted, setIsMuted] = useState(true);
  const ctxRef = useRef(null);
  const ambientRef = useRef(null);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const stopAmbient = useCallback(() => {
    if (ambientRef.current) {
      try {
        ambientRef.current.osc1.stop();
        ambientRef.current.osc2.stop();
        ambientRef.current.gain.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
      ambientRef.current = null;
    }
  }, []);

  const startAmbient = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx || ambientRef.current) return;

    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.032, now + 1.4);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, now);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(73.42, now); // D2

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(110.0, now); // A2

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    ambientRef.current = { osc1, osc2, gain };
  }, [ensureContext]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, nextMuted ? '0' : '1');
      } catch {
        // Ignore storage errors
      }
      if (nextMuted) {
        stopAmbient();
      } else {
        startAmbient();
      }
      return nextMuted;
    });
  }, [startAmbient, stopAmbient]);

  const playTone = useCallback(
    (freq, duration = 0.14, type = 'sine', volume = 0.06, slideTo = null) => {
      if (isMuted) return;
      const ctx = ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },
    [ensureContext, isMuted]
  );

  const playClick = useCallback(() => {
    playTone(520, 0.12, 'triangle', 0.055, 340);
  }, [playTone]);

  const playQuizSelect = useCallback(() => {
    playTone(440, 0.16, 'sine', 0.05, 660);
  }, [playTone]);

  const playReveal = useCallback(() => {
    if (isMuted) return;
    playTone(220, 0.55, 'sine', 0.06, 440);
    setTimeout(() => playTone(329.63, 0.6, 'triangle', 0.045, 659.25), 110);
  }, [isMuted, playTone]);

  const playFlip = useCallback(() => {
    playTone(280, 0.18, 'sine', 0.045, 420);
  }, [playTone]);

  useEffect(() => {
    return () => {
      stopAmbient();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, [stopAmbient]);

  return {
    isMuted,
    toggleMute,
    playClick,
    playQuizSelect,
    playReveal,
    playFlip,
  };
}

