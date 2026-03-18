"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // Avoid hydration mismatch
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-lg bg-foreground/[0.03] border border-foreground/5 animate-pulse" />
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-10 h-10 rounded-xl bg-foreground/[0.03] border border-foreground/5 hover:border-primary/50 hover:bg-primary/5 transition-all flex items-center justify-center group relative overflow-hidden focus:outline-none"
      aria-label="Toggle theme"
    >
      <div className="relative w-6 h-6 flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {theme === "dark" ? (
            <motion.div
              key="moon"
              initial={{ y: 20, opacity: 0, rotate: 45 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -20, opacity: 0, rotate: -45 }}
              transition={{ duration: 0.3, ease: "backOut" }}
              className="text-secondary"
            >
              <Moon className="w-5 h-5 fill-secondary/20" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ y: 20, opacity: 0, rotate: -45 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -20, opacity: 0, rotate: 45 }}
              transition={{ duration: 0.3, ease: "backOut" }}
              className="text-primary"
            >
              <Sun className="w-5 h-5 fill-primary/20" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Subtle hover glow */}
      <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none" />
    </button>
  );
}
