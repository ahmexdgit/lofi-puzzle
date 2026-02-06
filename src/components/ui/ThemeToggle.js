"use client";

import { useTheme } from "@/context/themeContext";

export default function ThemeToggleSimple() {
  const { cycleTheme, currentTheme } = useTheme();

  return (
    <button
      onClick={cycleTheme}
      className="lofi-btn-icon text-lg group"
      aria-label={`Current theme: ${currentTheme.name}. Click to change.`}
    >
      <span className="transition-transform duration-300 group-hover:scale-110 group-active:scale-90">
        {currentTheme.icon}
      </span>
    </button>
  );
}
