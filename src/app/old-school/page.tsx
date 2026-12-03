'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ABUNDANCE_GROUPS, AbundanceGroup, BIRDS, BirdSpecies } from '@/data/birds';
import BirdPhoto from '@/components/BirdPhoto';

const GROUP_STORAGE_KEY = 'ynp-old-school-group-v1';

function SlideIndexSection({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: { bird: BirdSpecies; slideNumber: number }[];
}) {
  if (items.length === 0) return null;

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
                <BirdPhoto
                  src={bird.image}
                  alt={bird.commonName}
                  loading="lazy"
                  compact
                  className="w-12 h-9 app-frame shrink-0"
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
  const [groupFilter, setGroupFilter] = useState<'ALL' | AbundanceGroup>('ALL');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(GROUP_STORAGE_KEY);
      if (saved === 'ALL' || saved === 'common' || saved === 'less-common' || saved === 'rare') {
        setGroupFilter(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleGroupChange = (next: 'ALL' | AbundanceGroup) => {
    setGroupFilter(next);
    try {
      window.localStorage.setItem(GROUP_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const numberedBirds = BIRDS.map((bird, index) => ({
    bird,
    slideNumber: index + 1,
  }));

  const commonItems = numberedBirds.filter(({ bird }) => bird.abundance === 'common');
  const lessCommonItems = numberedBirds.filter(({ bird }) => bird.abundance === 'less-common');
  const rareItems = numberedBirds.filter(({ bird }) => bird.abundance === 'rare');

  const firstVisible =
    groupFilter === 'common'
      ? commonItems[0]
      : groupFilter === 'less-common'
      ? lessCommonItems[0]
      : groupFilter === 'rare'
      ? rareItems[0]
      : numberedBirds[0];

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
            Old School · {BIRDS.length}-Slide Winter Library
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
        {/* Top Banner + Common / Less Common / Rare Group Picker */}
        <div className="genesis-panel p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-[0.2em] theme-accent font-bold">
              Yellowstone Winter Bird Checklist · {BIRDS.length} Species
            </div>
            <h1 className="text-2xl sm:text-4xl font-black italic uppercase tracking-wider genesis-chrome-title">
              Species Slide Index
            </h1>
            <p className="text-xs sm:text-sm theme-secondary genesis-body-font max-w-xl">
              Filter by winter abundance group or step sequentially through all {BIRDS.length}{' '}
              static reference slides.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3 shrink-0">
            <label className="space-y-1">
              <span className="block text-[10px] font-black uppercase tracking-[0.18em] theme-accent">
                Abundance Group
              </span>
              <select
                value={groupFilter}
                onChange={(e) => handleGroupChange(e.target.value as 'ALL' | AbundanceGroup)}
                className="genesis-select w-full sm:w-52 px-3 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <option value="ALL">All Groups ({BIRDS.length})</option>
                {ABUNDANCE_GROUPS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label} ({g.count})
                  </option>
                ))}
              </select>
            </label>

            {firstVisible && (
              <Link
                href={`/old-school/${firstVisible.bird.id}`}
                className="genesis-btn app-btn-active px-5 py-2.5 font-black text-xs uppercase tracking-[0.14em] text-center transition"
              >
                <span className="retro-glyph">► </span>Start Slide #
                {String(firstVisible.slideNumber).padStart(2, '0')}
              </Link>
            )}
          </div>
        </div>

        {(groupFilter === 'ALL' || groupFilter === 'common') && (
          <SlideIndexSection
            title="Common"
            subtitle={`Slides #01 – #${String(commonItems.length).padStart(2, '0')} · ${
              commonItems.length
            } Species`}
            items={commonItems}
          />
        )}

        {(groupFilter === 'ALL' || groupFilter === 'less-common') && (
          <SlideIndexSection
            title="Less Common"
            subtitle={`Slides #${String(lessCommonItems[0]?.slideNumber ?? 28).padStart(
              2,
              '0'
            )} – #${String(
              lessCommonItems[lessCommonItems.length - 1]?.slideNumber ?? 65
            ).padStart(2, '0')} · ${lessCommonItems.length} Species`}
            items={lessCommonItems}
          />
        )}

        {(groupFilter === 'ALL' || groupFilter === 'rare') && (
          <SlideIndexSection
            title="Rare"
            subtitle={`Slides #${String(rareItems[0]?.slideNumber ?? 66).padStart(
              2,
              '0'
            )} – #${String(rareItems[rareItems.length - 1]?.slideNumber ?? 85).padStart(
              2,
              '0'
            )} · ${rareItems.length} Species`}
            items={rareItems}
          />
        )}
      </main>

      <footer className="relative z-20 app-footer py-4 pb-14 sm:pb-4 px-4 text-center text-[11px] uppercase tracking-[0.18em] text-slate-400">
        Yellowstone Winter Bird Slide Compendium · {BIRDS.length} Species
      </footer>
    </div>
  );
}
