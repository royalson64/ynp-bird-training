'use client';

import React, { useEffect, useState } from 'react';

export type AppTheme = '1990s-blue' | '1990s-purple' | 'modern';

const STORAGE_KEY = 'ynp-bird-theme-v1';

const THEME_OPTIONS: { value: AppTheme; label: string }[] = [
  { value: '1990s-blue', label: '1990s (blue)' },
  { value: '1990s-purple', label: '1990s (purple)' },
  { value: 'modern', label: 'Modern' },
];

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<AppTheme>('1990s-blue');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as AppTheme | null;
      if (saved === '1990s-blue' || saved === '1990s-purple' || saved === 'modern') {
        setTheme(saved);
        document.documentElement.setAttribute('data-theme', saved);
      } else {
        document.documentElement.setAttribute('data-theme', '1990s-blue');
      }
    } catch {
      document.documentElement.setAttribute('data-theme', '1990s-blue');
    }
  }, []);

  const handleChange = (next: AppTheme) => {
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="fixed bottom-3 right-3 z-50">
      <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-black/75 hover:bg-black/90 backdrop-blur-md border border-white/15 rounded-lg text-[11px] text-slate-300 shadow-lg transition">
        <span className="opacity-70 select-none">Theme:</span>
        <select
          aria-label="Select visual theme"
          value={theme}
          onChange={(e) => handleChange(e.target.value as AppTheme)}
          className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer pr-1"
        >
          {THEME_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-slate-900 text-white">
              {opt.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
