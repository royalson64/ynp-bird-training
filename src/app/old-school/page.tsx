import React from 'react';
import Link from 'next/link';
import { BIRDS, BirdSpecies } from '@/data/birds';

export const metadata = {
  title: 'Old School Slide Index | Yellowstone Birds',
  description:
    'Static 20-slide species compendium and index for Yellowstone National Park snowmobile tour guides.',
};

function SlideIndexSection({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: { bird: BirdSpecies; slideNumber: number }[];
}) {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
        <h2 className="text-sm sm:text-base font-black uppercase tracking-[0.14em] theme-highlight">
          {title}
        </h2>
        <span className="text-[11px] uppercase tracking-widest theme-secondary">{subtitle}</span>
      </div>

      <div className="genesis-panel overflow-hidden divide-y app-divider">
        {items.map(({ bird, slideNumber }) => {
          const padded = String(slideNumber).padStart(2, '0');
          return (
            <Link
              key={bird.id}
              href={`/old-school/${bird.id}`}
              className="group flex items-center justify-between gap-4 px-4 py-3 hover:bg-white/5 transition"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="text-xs font-black theme-accent w-8 shrink-0">#{padded}</span>
                <img
                  src={bird.image}
                  alt={bird.commonName}
                  className="w-12 h-9 object-cover app-frame shrink-0 bg-slate-950"
                />
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-black uppercase tracking-wider text-white group-hover:underline truncate">
                    {bird.commonName}
                  </div>
                  <div className="text-[11px] theme-secondary truncate">{bird.funFactBadge}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="hidden md:inline-block text-[11px] uppercase tracking-wider text-slate-300">
                  {bird.winterSpotOdds}
                </span>
                <span className="text-xs font-black uppercase tracking-widest theme-highlight group-hover:translate-x-0.5 transition">
                  <span className="retro-glyph">► </span>View
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default function OldSchoolIndexPage() {
  const numberedBirds = BIRDS.map((bird, index) => ({
    bird,
    slideNumber: index + 1,
  }));

  const winterCore = numberedBirds.filter(
    ({ bird }) => bird.seasonCategory !== 'warm-season-icon'
  );
  const warmSeasonIcons = numberedBirds.filter(
    ({ bird }) => bird.seasonCategory === 'warm-season-icon'
  );

  return (
    <div className="relative min-h-screen genesis-screen text-white flex flex-col overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 genesis-grid" />
      <div className="pointer-events-none fixed inset-0 genesis-scanlines z-10" />

      {/* Top Navigation Bar */}
      <header className="relative z-20 app-header sticky top-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <Link
            href="/"
            className="genesis-btn app-btn-idle px-3 py-1.5 font-bold uppercase tracking-wider transition"
          >
            <span className="retro-glyph">◄ </span>Main Menu
          </Link>

          <span className="text-xs font-black uppercase tracking-[0.18em] theme-accent">
            Old School · Slide Library
          </span>

          <Link
            href="/new-school"
            className="genesis-btn app-btn-active px-3 py-1.5 font-bold uppercase tracking-wider transition"
          >
            New School<span className="retro-glyph"> ►</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-20 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        <div className="genesis-panel p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-[0.2em] theme-accent font-bold">
              Static Study Archive · 20 Species
            </div>
            <h1 className="text-2xl sm:text-4xl font-black italic uppercase tracking-wider genesis-chrome-title">
              Species Slide Index
            </h1>
            <p className="text-xs sm:text-sm theme-secondary genesis-body-font max-w-xl">
              Step through all 20 static reference slides in order, or pick any Yellowstone bird
              from the directory below.
            </p>
          </div>

          <Link
            href={`/old-school/${BIRDS[0].id}`}
            className="genesis-btn app-btn-active px-5 py-3.5 font-black text-xs sm:text-sm uppercase tracking-[0.14em] text-center shrink-0 transition"
          >
            <span className="retro-glyph">► </span>Start Slide #01
          </Link>
        </div>

        <SlideIndexSection
          title="01. Winter Sled Season Birds"
          subtitle="Slides #01 – #15"
          items={winterCore}
        />

        <SlideIndexSection
          title="02. Warm-Season Park Icons"
          subtitle="Slides #16 – #20"
          items={warmSeasonIcons}
        />
      </main>

      <footer className="relative z-20 app-footer py-4 pb-14 sm:pb-4 px-4 text-center text-[11px] uppercase tracking-[0.18em] text-slate-400">
        Old School Static Compendium · 20 Slides
      </footer>
    </div>
  );
}
