"use client";

import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext(undefined);

export const themes = [
  { id: "dark", name: "Midnight", icon: "🌙" },
  { id: "coffee", name: "Coffee", icon: "☕" },
  { id: "ocean", name: "Ocean", icon: "🌊" },
  { id: "forest", name: "Forest", icon: "🌲" },
  { id: "sunset", name: "Sunset", icon: "🌅" },
  { id: "synthwave", name: "Synthwave", icon: "🔮" },
  { id: "nord", name: "Nord", icon: "❄️" },
  { id: "dracula", name: "Dracula", icon: "🧛" },
  { id: "sakura", name: "Sakura", icon: "🌸" },
  { id: "light", name: "Cream", icon: "🍦" },
];

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("lofi-theme");
    if (stored) {
      setTheme(stored);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("lofi-theme", theme);
    }
  }, [theme, mounted]);

  const cycleTheme = () => {
    const currentIndex = themes.findIndex((t) => t.id === theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex].id);
  };

  const currentTheme = themes.find((t) => t.id === theme) || themes[0];

  // Don't render until mounted to avoid hydration mismatch
  if (!mounted) {
    return null;
  }

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, cycleTheme, currentTheme, themes }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
