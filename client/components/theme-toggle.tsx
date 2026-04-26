'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button 
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="relative overflow-hidden group flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-transparent hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(100,116,139,0.3)] dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-slate-300/50 dark:via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-0" />
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all text-slate-800 dark:text-slate-100 dark:-rotate-90 dark:scale-0 relative z-10" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all text-slate-800 dark:text-slate-100 dark:rotate-0 dark:scale-100 relative z-10" />
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
