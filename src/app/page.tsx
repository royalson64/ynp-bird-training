'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LandingChoicePage() {
  const [selected, setSelected] = useState<0 | 1>(1);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        setSelected(0);
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        setSelected(1);
      } else if (e.key === 'Enter') {
        router.push(selected === 0 ? '/old-school' : '/new-school');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected, router]);

  return (
    <div className="relative min-h-screen genesis-screen overflow-hidden flex flex-col items-center justify-between px-4 py-10 font-mono select-none">
      {/* Retro 16-bit Grid + CRT Scanline Overlay */}
      <div className="pointer-events-none absolute inset-0 genesis-grid" />
      <div className="pointer-events-none absolute inset-0 genesis-scanlines z-10" />

      {/* Top 16-Bit Header Stamp */}
      <div className="relative z-20 text-[11px] sm:text-xs tracking-[0.3em] uppercase text-blue-400/90">
        16-BIT GUIDE SYSTEM · YNP
      </div>

      {/* Center Sega Genesis Title + 2-Button Menu */}
      <main className="relative z-20 w-full max-w-xl flex flex-col items-center text-center space-y-12">
        {/* Chrome Title */}
        <div className="space-y-2">
          <h1 className="text-4xl sm:text-6xl font-black italic uppercase tracking-wider leading-none genesis-chrome-title">
            YELLOWSTONE
            <span className="block mt-1">BIRDS</span>
          </h1>
          <p className="text-xs sm:text-sm tracking-[0.28em] uppercase text-amber-300 font-bold pt-1">
            SNOWMOBILE GUIDE TRAINING
          </p>
        </div>

        {/* Blinking Prompt */}
        <div className="text-xs tracking-[0.25em] uppercase text-cyan-300 font-bold genesis-blink">
          — SELECT LEARNING MODE —
        </div>

        {/* Two Retro Arcade Buttons */}
        <div className="w-full max-w-md space-y-5">
          {/* Option 1: Old School */}
          <Link
            href="/old-school"
            onMouseEnter={() => setSelected(0)}
            onFocus={() => setSelected(0)}
            className={`genesis-btn block w-full px-6 py-4 border-2 transition ${
              selected === 0
                ? 'bg-blue-700 border-yellow-300 text-white scale-[1.02]'
                : 'bg-slate-900/90 border-blue-800 text-slate-300 hover:border-blue-400'
            }`}
          >
            <div className="flex items-center justify-center gap-3 text-lg sm:text-xl font-black tracking-[0.18em] uppercase">
              <span className={selected === 0 ? 'text-yellow-300' : 'opacity-0'}>►</span>
              <span>OLD SCHOOL</span>
              <span className="opacity-0">◄</span>
            </div>
            <p className="mt-1 text-[11px] sm:text-xs tracking-wider text-blue-200/90">
              Static slide deck &amp; species index.
            </p>
          </Link>

          {/* Option 2: New School */}
          <Link
            href="/new-school"
            onMouseEnter={() => setSelected(1)}
            onFocus={() => setSelected(1)}
            className={`genesis-btn block w-full px-6 py-4 border-2 transition ${
              selected === 1
                ? 'bg-blue-700 border-yellow-300 text-white scale-[1.02]'
                : 'bg-slate-900/90 border-blue-800 text-slate-300 hover:border-blue-400'
            }`}
          >
            <div className="flex items-center justify-center gap-3 text-lg sm:text-xl font-black tracking-[0.18em] uppercase">
              <span className={selected === 1 ? 'text-yellow-300' : 'opacity-0'}>►</span>
              <span>NEW SCHOOL</span>
              <span className="opacity-0">◄</span>
            </div>
            <p className="mt-1 text-[11px] sm:text-xs tracking-wider text-blue-200/90">
              Interactive spotter quiz &amp; trail stories.
            </p>
          </Link>
        </div>
      </main>

      {/* Minimal Retro Footer */}
      <footer className="relative z-20 text-[10px] sm:text-xs tracking-[0.25em] uppercase text-slate-500">
        © NW WYOMING SNOW PATROL · PRESS START
      </footer>
    </div>
  );
}
