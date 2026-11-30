import React from 'react';
import Link from 'next/link';
import { BIRDS, BirdSpecies } from '@/data/birds';
import BirdSoundButton from '@/components/BirdSoundButton';

export const metadata = {
  title: 'Old School Slide Index | Yellowstone Birds',
  description:
    'Static 20-slide species compendium and index for Yellowstone National Park snowmobile tour guides.',
};

function GenesisIndexSection({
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
        <h2 className="text-sm sm:text-base font-black uppercase tracking-[0.16em] text-yellow-300">
          {title}
        </h2>
        <span className="text-[11px] uppercase tracking-widest text-blue-300">{subtitle}</span>
      </div>

      <div className="genesis-panel divide-y-2 divide-blue-900/80">
        {items.map(({ bird, slideNumber }) => {
          const padded = String(slideNumber).padStart(2, '0');
          return (
            <Link
              key={bird.id}
              href={`/old-school/${bird.id}`}
              className="group flex items-center justify-between gap-4 px-4 py-3 hover:bg-blue-700/40 transition"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="text-xs font-black text-cyan-300 w-8 shrink-0">#{padded}</span>
                <img
                  src={bird.image}
                  alt={bird.commonName}
                  className="w-12 h-9 object-cover border-2 border-blue-500 group-hover:border-yellow-300 shrink-0 bg-slate-950"
                />
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-black uppercase tracking-wider text-white group-hover:text-yellow-300 truncate">
                    {bird.commonName}
                  </div>
                  <div className="text-[11px] text-blue-300 truncate">{bird.funFactBadge}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="hidden md:inline-block text-[11px] uppercase tracking-wider text-slate-300">
                  {bird.winterSpotOdds}
                </span>
                <BirdSoundButton
                  birdId={bird.id}
                  scientificName={bird.scientificName}
                  compact
                />
                <span className="text-xs font-black uppercase tracking-widest text-yellow-300 group-hover:translate-x-0.5 transition">
                  ► VIEW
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

      {/* Top 16-Bit Navigation Bar */}
      <header className="relative z-20 border-b-2 border-blue-600 bg-[#05071b]/95 sticky top-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <Link
            href="/"
            className="genesis-btn px-3 py-1.5 bg-slate-900 border-2 border-blue-500 hover:border-yellow-300 text-blue-200 hover:text-white font-bold uppercase tracking-wider transition"
          >
            ◄ MAIN MENU
          </Link>

          <span className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
            OLD SCHOOL · SLIDE LIBRARY
          </span>

          <Link
            href="/new-school"
            className="genesis-btn px-3 py-1.5 bg-blue-700 border-2 border-yellow-300 hover:bg-blue-600 text-white font-bold uppercase tracking-wider transition"
          >
            NEW SCHOOL ►
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-20 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Title & Start Slide 01 Box */}
        <div className="genesis-panel p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-[0.25em] text-cyan-300 font-bold">
              STATIC STUDY ARCHIVE · 20 SPECIES
            </div>
            <h1 className="text-2xl sm:text-4xl font-black italic uppercase tracking-wider genesis-chrome-title">
              SPECIES SLIDE INDEX
            </h1>
            <p className="text-xs sm:text-sm text-blue-200 genesis-body-font max-w-xl">
              Step through all 20 static reference slides in order, or pick any Yellowstone bird
              from the directory below.
            </p>
          </div>

          <Link
            href={`/old-school/${BIRDS[0].id}`}
            className="genesis-btn px-5 py-3.5 bg-blue-700 hover:bg-blue-600 border-2 border-yellow-300 text-white font-black text-xs sm:text-sm uppercase tracking-[0.16em] text-center shrink-0 transition"
          >
            ► START SLIDE #01
          </Link>
        </div>

        {/* Winter Core Directory */}
        <GenesisIndexSection
          title="01. WINTER SLED SEASON BIRDS"
          subtitle="SLIDES #01 – #15"
          items={winterCore}
        />

        {/* Warm Season Icons Directory */}
        <GenesisIndexSection
          title="02. WARM-SEASON PARK ICONS"
          subtitle="SLIDES #16 – #20"
          items={warmSeasonIcons}
        />
      </main>

      <footer className="relative z-20 border-t-2 border-blue-900/80 bg-[#040514]/90 py-4 px-4 text-center text-[11px] uppercase tracking-[0.22em] text-slate-400">
        OLD SCHOOL STATIC COMPENDIUM · 20 SLIDES
      </footer>
    </div>
  );
}
