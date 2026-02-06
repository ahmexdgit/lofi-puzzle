"use client";

import { ThemeProvider } from "@/context/themeContext";

export default function Providers({ children }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
