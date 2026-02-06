"use client";

import { useState, useEffect } from "react";

export default function WelcomeScreen({ onStart }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleStart = () => {
    setIsAnimating(true);

    // Trigger the callback immediately for audio
    onStart();

    // Delay hiding for animation
    setTimeout(() => {
      setIsVisible(false);
    }, 500);
  };

  // Handle keyboard
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        handleStart();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`
        fixed inset-0 z-[1000] 
        flex flex-col items-center justify-center 
        bg-[var(--color-bg)]
        transition-all duration-500
        ${isAnimating ? "opacity-0 scale-110" : "opacity-100 scale-100"}
      `}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[var(--color-accent)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[var(--color-accent)]/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-sm">
        {/* Logo/Icon */}
        <div className="text-7xl mb-6 animate-float">🎵</div>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-2">Lofi Slide</h1>

        <p className="text-sm text-muted mb-8">
          A relaxing picture puzzle with lofi beats
        </p>

        {/* Start button */}
        <button
          onClick={handleStart}
          className="
            group
            relative
            px-8 py-4
            rounded-2xl
            bg-[var(--color-accent)]
            text-[var(--color-bg)]
            font-semibold
            text-lg
            transition-all
            duration-300
            hover:scale-105
            active:scale-95
            shadow-lg
            shadow-[var(--color-accent)]/20
          "
        >
          <span className="flex items-center gap-3">
            <svg
              className="w-6 h-6 transition-transform group-hover:scale-110"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
            Start Playing
          </span>
        </button>

        {/* Hint */}
        <p className="text-xs text-muted mt-6 opacity-50">
          Press Enter or tap to begin
        </p>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-8 flex items-center gap-2 text-muted text-xs">
        <span>🎧</span>
        <span>Best with headphones</span>
      </div>
    </div>
  );
}
