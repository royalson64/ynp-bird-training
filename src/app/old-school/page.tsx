'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ABUNDANCE_GROUPS, AbundanceGroup, BIRDS, BirdSpecies } from '@/data/birds';
import { BIRD_TYPE_OPTIONS, BirdTypeFilter, getBirdType } from '@/lib/bird-types';
import BirdPhoto from '@/components/BirdPhoto';

const GROUP_STORAGE_KEY = 'ynp-old-school-group-v1';
const TYPE_STORAGE_KEY = 'ynp-old-school-type-v1';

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
  const [typeFilter, setTypeFilter] = useState<'ALL' | BirdTypeFilter>('ALL');

  useEffect(() => {
    try {
      const savedGroup = window.localStorage.getItem(GROUP_STORAGE_KEY);
      if (
        savedGroup === 'ALL' ||
        savedGroup === 'common' ||
        savedGroup === 'less-common' ||
        savedGroup === 'rare'
      ) {
        setGroupFilter(savedGroup);
      }
      const savedType = window.localStorage.getItem(TYPE_STORAGE_KEY);
      if (
        savedType === 'ALL' ||
        savedType === 'raptors' ||
        savedType === 'water-birds' ||
        savedType === 'woodpeckers' ||
        savedType === 'songbirds'
      ) {
        setTypeFilter(savedType);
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

  const handleTypeChange = (next: 'ALL' | BirdTypeFilter) => {
    setTypeFilter(next);
    try {
      window.localStorage.setItem(TYPE_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const numberedBirds = useMemo(
    () =>
      BIRDS.map((bird, index) => ({
        bird,
        slideNumber: index + 1,
        birdType: getBirdType(bird),
      })),
    []
  );

  // Counts dynamically reflect the companion filter so dropdown numbers always match
  const groupPoolForTypeCounts = useMemo(
    () =>
      groupFilter === 'ALL'
        ? numberedBirds
        : numberedBirds.filter(({ bird }) => bird.abundance === groupFilter),
    [numberedBirds, groupFilter]
  );

  const typePoolForGroupCounts = useMemo(
    () =>
      typeFilter === 'ALL'
        ? numberedBirds
        : numberedBirds.filter(({ birdType }) => birdType === typeFilter),
    [numberedBirds, typeFilter]
  );

  const filteredBirds = useMemo(
    () =>
      numberedBirds.filter(({ bird, birdType }) => {
        if (groupFilter !== 'ALL' && bird.abundance !== groupFilter) return false;
        if (typeFilter !== 'ALL' && birdType !== typeFilter) return false;
        return true;
      }),
    [numberedBirds, groupFilter, typeFilter]
  );

  const commonItems = filteredBirds.filter(({ bird }) => bird.abundance === 'common');
  const lessCommonItems = filteredBirds.filter(({ bird }) => bird.abundance === 'less-common');
  const rareItems = filteredBirds.filter(({ bird }) => bird.abundance === 'rare');

  const firstVisible = filteredBirds[0];

  const formatSectionSubtitle = (items: { slideNumber: number }[]) => {
    if (items.length === 0) return '';
    if (typeFilter !== 'ALL') {
      return `${items.length} ${items.length === 1 ? 'Species' : 'Species'} Matching Type`;
    }
    const first = String(items[0].slideNumber).padStart(2, '0');
    const last = String(items[items.length - 1].slideNumber).padStart(2, '0');
    return `Slides #${first} – #${last} · ${items.length} Species`;
  };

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
        {/* Top Banner + Sticky Abundance & Bird Type Pickers */}
        <div className="genesis-panel p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="text-[11px] uppercase tracking-[0.2em] theme-accent font-bold">
                Yellowstone Winter Bird Checklist · {filteredBirds.length} of {BIRDS.length} Shown
              </div>
              <h1 className="text-2xl sm:text-4xl font-black italic uppercase tracking-wider genesis-chrome-title">
                Species Slide Index
              </h1>
              <p className="text-xs sm:text-sm theme-secondary genesis-body-font max-w-xl">
                Filter by winter abundance and bird type, or step sequentially through all{' '}
                {BIRDS.length} static reference slides.
              </p>
            </div>

            {firstVisible && (
              <Link
                href={`/old-school/${firstVisible.bird.id}`}
                className="genesis-btn app-btn-active px-5 py-2.5 font-black text-xs uppercase tracking-[0.14em] text-center shrink-0 self-start lg:self-center transition"
              >
                <span className="retro-glyph">► </span>Start Slide #
                {String(firstVisible.slideNumber).padStart(2, '0')}
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t app-divider">
            <label className="space-y-1">
              <span className="block text-[10px] font-black uppercase tracking-[0.18em] theme-accent">
                Abundance Group
              </span>
              <select
                value={groupFilter}
                onChange={(e) => handleGroupChange(e.target.value as 'ALL' | AbundanceGroup)}
                className="genesis-select w-full px-3 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <option value="ALL">All Groups ({typePoolForGroupCounts.length})</option>
                {ABUNDANCE_GROUPS.map((g) => {
                  const cnt = typePoolForGroupCounts.filter(
                    ({ bird }) => bird.abundance === g.id
                  ).length;
                  return (
                    <option key={g.id} value={g.id}>
                      {g.label} ({cnt})
                    </option>
                  );
                })}
              </select>
            </label>

            <label className="space-y-1">
              <span className="block text-[10px] font-black uppercase tracking-[0.18em] theme-accent">
                Bird Type
              </span>
              <select
                value={typeFilter}
                onChange={(e) => handleTypeChange(e.target.value as 'ALL' | BirdTypeFilter)}
                className="genesis-select w-full px-3 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <option value="ALL">All Types ({groupPoolForTypeCounts.length})</option>
                {BIRD_TYPE_OPTIONS.map((opt) => {
                  const cnt = groupPoolForTypeCounts.filter(
                    ({ birdType }) => birdType === opt.id
                  ).length;
                  return (
                    <option key={opt.id} value={opt.id}>
                      {opt.label} ({cnt})
                    </option>
                  );
                })}
              </select>
            </label>
          </div>
        </div>

        {filteredBirds.length === 0 ? (
          <div className="genesis-panel p-10 text-center space-y-4">
            <p className="text-sm uppercase tracking-wider theme-secondary">
              No species match both filters.
            </p>
            <button
              onClick={() => {
                handleGroupChange('ALL');
                handleTypeChange('ALL');
              }}
              className="genesis-btn app-btn-active px-5 py-2.5 text-xs font-black uppercase tracking-wider cursor-pointer"
            >
              <span className="retro-glyph">► </span>Reset Filters
            </button>
          </div>
        ) : (
          <>
            {(groupFilter === 'ALL' || groupFilter === 'common') && (
              <SlideIndexSection
                title="Common"
                subtitle={formatSectionSubtitle(commonItems)}
                items={commonItems}
              />
            )}

            {(groupFilter === 'ALL' || groupFilter === 'less-common') && (
              <SlideIndexSection
                title="Less Common"
                subtitle={formatSectionSubtitle(lessCommonItems)}
                items={lessCommonItems}
              />
            )}

            {(groupFilter === 'ALL' || groupFilter === 'rare') && (
              <SlideIndexSection
                title="Rare"
                subtitle={formatSectionSubtitle(rareItems)}
                items={rareItems}
              />
            )}
          </>
        )}
      </main>

      <footer className="relative z-20 app-footer py-4 pb-14 sm:pb-4 px-4 text-center text-[11px] uppercase tracking-[0.18em] text-slate-400">
        Yellowstone Winter Bird Slide Compendium · {BIRDS.length} Species
      </footer>
    </div>
  );
}
