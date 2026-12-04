"use client";

import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ThemeTransitionOverlay,
  type ThemeTransitionMode,
} from "@/components/ui/ThemeTransitionOverlay";

export default function TerminalToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [text, setText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [transitionMode, setTransitionMode] = useState<ThemeTransitionMode>(null);

  const isAnimatingRef = useRef(false);
  const pendingThemeRef = useRef<"dark" | "light" | null>(null);

  // Initialize the text once mounted (skip while custom transition typing is running)
  useEffect(() => {
    setMounted(true);
    if (resolvedTheme && !isAnimatingRef.current) {
      setText(`"${resolvedTheme}"`);
    }
  }, [resolvedTheme]);

  const handleApplyTheme = useCallback(() => {
    if (pendingThemeRef.current) {
      setTheme(pendingThemeRef.current);
    }
  }, [setTheme]);

  const handleTransitionComplete = useCallback(async () => {
    setTransitionMode(null);

    const nextTheme = pendingThemeRef.current;
    const nextLabel = nextTheme === "dark" ? '"dark"' : '"light"';

    // Type out the new theme value after the light/dark reveal
    for (let i = 1; i <= nextLabel.length; i++) {
      setText(nextLabel.slice(0, i));
      await new Promise((r) => setTimeout(r, 70));
    }

    pendingThemeRef.current = null;
    isAnimatingRef.current = false;
    setIsTyping(false);
  }, []);

  // Prevent hydration mismatch
  if (!mounted) return <div className="w-[68px] sm:w-[140px] h-9" />;

  const handleToggle = async () => {
    if (isTyping || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsTyping(true);

    const isCurrentlyDark = resolvedTheme === "dark";
    const current = isCurrentlyDark ? '"dark"' : '"light"';
    const nextTheme = isCurrentlyDark ? "light" : "dark";
    pendingThemeRef.current = nextTheme;

    // Step 1: Backspace the current theme string quickly
    for (let i = current.length; i >= 0; i--) {
      setText(current.slice(0, i));
      await new Promise((r) => setTimeout(r, 42));
    }

    // Step 2: Trigger the top-center powercut / blue-ray bright theme transition
    setTransitionMode(isCurrentlyDark ? "to-light" : "to-dark");
  };

  const mobileLabel = text.replace(/"/g, "");

  return (
    <>
      <button
        onClick={handleToggle}
        className="keycap-btn keycap-sm keycap-neutral flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-1.5 font-mono text-[11px] sm:text-xs"
      >
        <span className="hidden sm:inline text-purple-600 dark:text-purple-400 font-bold tracking-wide">
          sys.theme
        </span>
        <span className="hidden sm:inline text-slate-500 font-bold">=</span>
        <span className="sm:hidden text-amber-600 dark:text-emerald-400 font-bold inline-flex items-center justify-center min-w-[34px]">
          {mobileLabel}
        </span>
        <span className="hidden sm:inline-flex text-amber-600 dark:text-emerald-400 min-w-[55px] text-left items-center">
          {text}
          {/* The Blinking Terminal Cursor */}
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            className="inline-block w-1.5 h-3 sm:w-2 sm:h-3.5 bg-slate-500 dark:bg-slate-400 ml-0.5"
          />
        </span>
      </button>

      <ThemeTransitionOverlay
        mode={transitionMode}
        onApplyTheme={handleApplyTheme}
        onComplete={handleTransitionComplete}
      />
    </>
  );
}
