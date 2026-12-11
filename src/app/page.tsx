'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LandingChoicePage() {
  const [selected, setSelected] = useState<0 | 1>(1);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLSelectElement) return;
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
    <div className="relative min-h-screen genesis-screen overflow-hidden flex flex-col items-center justify-between px-4 pt-10 pb-16 select-none">
      {/* Retro 16-bit Grid + CRT Scanline Overlay (hidden automatically in Modern theme) */}
      <div className="pointer-events-none absolute inset-0 genesis-grid" />
      <div className="pointer-events-none absolute inset-0 genesis-scanlines z-10" />

      {/* Top Header Stamp */}
      <div className="relative z-20 text-[11px] sm:text-xs tracking-[0.26em] uppercase theme-secondary font-semibold">
        Yellowstone National Park · Guide Academy
      </div>

      {/* Center Title + 2-Button Menu */}
      <main className="relative z-20 w-full max-w-xl flex flex-col items-center text-center space-y-10">
        {/* Title */}
        <div className="space-y-2.5">
          <h1 className="text-4xl sm:text-6xl font-black italic uppercase tracking-wider leading-none genesis-chrome-title">
            YELLOWSTONE
            <span className="block mt-1">BIRDS</span>
          </h1>
          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase theme-highlight font-bold pt-1">
            Snowmobile Guide Training
          </p>
        </div>

        {/* Mode Prompt */}
        <div className="text-xs tracking-[0.2em] uppercase theme-accent font-bold genesis-blink">
          Select Learning Mode
        </div>

        {/* Two Choice Buttons */}
        <div className="w-full max-w-md space-y-4">
          {/* Option 1: Old School */}
          <Link
            href="/old-school"
            onMouseEnter={() => setSelected(0)}
            onFocus={() => setSelected(0)}
            className={`genesis-btn block w-full px-6 py-4 transition ${
              selected === 0 ? 'app-btn-active scale-[1.015]' : 'app-btn-idle'
            }`}
          >
            <div className="flex items-center justify-center gap-3 text-lg sm:text-xl font-black tracking-[0.14em] uppercase">
              <span
                className={`retro-glyph ${
                  selected === 0 ? 'text-yellow-300' : 'opacity-0'
                }`}
              >
                ►
              </span>
              <span>Old School</span>
              <span className="retro-glyph opacity-0">◄</span>
            </div>
            <p className="mt-1 text-xs opacity-80 font-normal">
              YNP pocket field guide &amp; offline slide deck.
            </p>
          </Link>

          {/* Option 2: New School */}
          <Link
            href="/new-school"
            onMouseEnter={() => setSelected(1)}
            onFocus={() => setSelected(1)}
            className={`genesis-btn block w-full px-6 py-4 transition ${
              selected === 1 ? 'app-btn-active scale-[1.015]' : 'app-btn-idle'
            }`}
          >
            <div className="flex items-center justify-center gap-3 text-lg sm:text-xl font-black tracking-[0.14em] uppercase">
              <span
                className={`retro-glyph ${
                  selected === 1 ? 'text-yellow-300' : 'opacity-0'
                }`}
              >
                ►
              </span>
              <span>New School</span>
              <span className="retro-glyph opacity-0">◄</span>
            </div>
            <p className="mt-1 text-xs opacity-80 font-normal">
              Interactive spotter quiz &amp; trail stories.
            </p>
          </Link>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-20 text-[10px] sm:text-xs tracking-[0.2em] uppercase text-slate-500">
        NW Wyoming Winter Wildlife Host
      </footer>
    </div>
  );
}
