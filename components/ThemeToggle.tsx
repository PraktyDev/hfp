"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Avoid hydration mismatch by rendering a placeholder of identical dimensions
    return (
      <div 
        className={`w-14 h-7 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 ${className}`} 
        aria-hidden="true" 
      />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to day mode (Light)" : "Switch to night mode (Dark)"}
      title={isDark ? "Switch to day mode" : "Switch to night mode"}
      className={`relative inline-flex items-center w-14 h-7 px-0.5 rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:focus-visible:ring-white/40 cursor-pointer select-none group ${
        isDark 
          ? "bg-[#111215] border border-white/15 shadow-[inset_0_1px_3px_rgba(0,0,0,0.6)]" 
          : "bg-slate-200/90 border border-slate-300/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)]"
      } ${className}`}
    >
      {/* Background Icons (Day / Night icons behind slider) */}
      <div className="absolute inset-0 flex items-center justify-between px-1.5 pointer-events-none">
        <Sun className={`w-3.5 h-3.5 transition-opacity duration-300 ${isDark ? "text-amber-400/40 opacity-40" : "text-amber-500 opacity-90"}`} />
        <Moon className={`w-3.5 h-3.5 transition-opacity duration-300 ${isDark ? "text-indigo-200 opacity-90" : "text-slate-400 opacity-40"}`} />
      </div>

      {/* Sliding Knob */}
      <div
        className={`relative z-10 flex items-center justify-center w-6 h-6 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isDark
            ? "translate-x-7 bg-gradient-to-br from-indigo-900 to-slate-900 border border-white/20 text-indigo-200 shadow-[0_2px_8px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.4)]"
            : "translate-x-0 bg-gradient-to-br from-amber-300 to-amber-400 border border-amber-200 text-amber-900 shadow-[0_2px_6px_rgba(245,158,11,0.3),inset_0_1px_1px_rgba(255,255,255,0.8)]"
        }`}
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5 animate-in spin-in-90 duration-300" />
        ) : (
          <Sun className="w-3.5 h-3.5 animate-in spin-in-90 duration-300" />
        )}
      </div>
    </button>
  );
}
