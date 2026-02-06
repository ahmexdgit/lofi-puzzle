"use client";

import { useCallback, useRef, useEffect, useState } from "react";

export default function useSound() {
  const audioContextRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);

  // Ensure AudioContext is initialized on first user interaction
  useEffect(() => {
    const handleFirstInteraction = () => {
      initAudio();
      // Remove listener after first interaction
      document.removeEventListener("touchstart", handleFirstInteraction);
      document.removeEventListener("click", handleFirstInteraction);
    };

    document.addEventListener("touchstart", handleFirstInteraction, {
      once: true,
      passive: true,
    });
    document.addEventListener("click", handleFirstInteraction, {
      once: true,
      passive: true,
    });

    return () => {
      document.removeEventListener("touchstart", handleFirstInteraction);
      document.removeEventListener("click", handleFirstInteraction);
    };
  }, []);

  // Initialize AudioContext on first user interaction
  const initAudio = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (
        window.AudioContext || window.webkitAudioContext
      )();
    }
    if (audioContextRef.current.state === "suspended") {
      audioContextRef.current.resume().catch((e) => {
        console.log("AudioContext resume failed:", e);
      });
    }
    return audioContextRef.current;
  }, []);

  // Play tile move sound
  const playMoveSound = useCallback(() => {
    if (isMuted) return;

    try {
      const ctx = initAudio();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Soft, lofi-style click sound
      oscillator.frequency.setValueAtTime(800, ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        400,
        ctx.currentTime + 0.1,
      );
      oscillator.type = "sine";

      gainNode.gain.setValueAtTime(volume * 0.3, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.1);
    } catch (e) {
      console.log("Audio not available");
    }
  }, [isMuted, volume, initAudio]);

  // Play shuffle sound
  const playShuffleSound = useCallback(() => {
    if (isMuted) return;

    try {
      const ctx = initAudio();

      // Play multiple quick notes
      [0, 50, 100, 150].forEach((delay, i) => {
        setTimeout(() => {
          const oscillator = ctx.createOscillator();
          const gainNode = ctx.createGain();

          oscillator.connect(gainNode);
          gainNode.connect(ctx.destination);

          const frequencies = [600, 700, 500, 800];
          oscillator.frequency.setValueAtTime(frequencies[i], ctx.currentTime);
          oscillator.type = "sine";

          gainNode.gain.setValueAtTime(volume * 0.2, ctx.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(
            0.001,
            ctx.currentTime + 0.08,
          );

          oscillator.start(ctx.currentTime);
          oscillator.stop(ctx.currentTime + 0.08);
        }, delay);
      });
    } catch (e) {
      console.log("Audio not available");
    }
  }, [isMuted, volume, initAudio]);

  // Play success/win sound
  const playSuccessSound = useCallback(() => {
    if (isMuted) return;

    try {
      const ctx = initAudio();

      // Play ascending arpeggio
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

      notes.forEach((freq, i) => {
        setTimeout(() => {
          const oscillator = ctx.createOscillator();
          const gainNode = ctx.createGain();

          oscillator.connect(gainNode);
          gainNode.connect(ctx.destination);

          oscillator.frequency.setValueAtTime(freq, ctx.currentTime);
          oscillator.type = "sine";

          gainNode.gain.setValueAtTime(volume * 0.3, ctx.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(
            0.001,
            ctx.currentTime + 0.3,
          );

          oscillator.start(ctx.currentTime);
          oscillator.stop(ctx.currentTime + 0.3);
        }, i * 120);
      });
    } catch (e) {
      console.log("Audio not available");
    }
  }, [isMuted, volume, initAudio]);

  // Play click/tap sound for UI
  const playClickSound = useCallback(() => {
    if (isMuted) return;

    try {
      const ctx = initAudio();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.setValueAtTime(1000, ctx.currentTime);
      oscillator.type = "sine";

      gainNode.gain.setValueAtTime(volume * 0.15, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.05);
    } catch (e) {
      console.log("Audio not available");
    }
  }, [isMuted, volume, initAudio]);

  return {
    playMoveSound,
    playShuffleSound,
    playSuccessSound,
    playClickSound,
    isMuted,
    setIsMuted,
    volume,
    setVolume,
    initAudio,
  };
}
