"use client";

import { useTheme as useNextTheme } from "next-themes";
import { useEffect, useState } from "react";

/**
 * A simple hook that provides a consistent theme state across the application.
 * It handles the hydration mismatch by waiting for the component to mount.
 * 
 * Usage:
 * const { isDark, theme } = useAppTheme();
 * 
 * if (isDark) { ... }
 */
export function useAppTheme() {
  const { theme, systemTheme, resolvedTheme, setTheme, themes } = useNextTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Return a safe default during server-side rendering
  if (!mounted) {
    return {
      theme: undefined,
      resolvedTheme: undefined,
      systemTheme: undefined,
      isDark: false, // Default to false or true based on preference, but false is safer for hydration
      setTheme: () => {},
      themes: [],
      mounted: false,
    };
  }

  return {
    theme,
    resolvedTheme, // 'light' or 'dark' (even if theme is 'system')
    systemTheme,
    isDark: resolvedTheme === "dark",
    setTheme,
    themes,
    mounted: true,
  };
}
