"use client";

import { ThemeProvider } from "next-themes";

export default function Providers({ children }) {
  return (
    <ThemeProvider
      attribute="class" // puts theme on <html class="dark">
      defaultTheme="system" // "light" | "dark" | "system"
      enableSystem // respect OS setting
      disableTransitionOnChange // prevents flicker when toggling
    >
      {children}
    </ThemeProvider>
  );
}
