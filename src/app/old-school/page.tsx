'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ABUNDANCE_GROUPS, AbundanceGroup, BIRDS, BirdSpecies } from '@/data/birds';
import {
  BIRD_TYPE_OPTIONS,
  BirdTypeFilter,
  getBirdType,
  getBirdTypeSingularLabel,
} from '@/lib/bird-types';
import BirdPhoto from '@/components/BirdPhoto';
import OfflineFieldGuidePanel from '@/components/OfflineFieldGuidePanel';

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
          const typeLabel = getBirdTypeSingularLabel(bird);
          return (
            <Link
              key={bird.id}
              href={`/old-school/${bird.id}`}
              className="group flex items-center justify-between gap-3 sm:gap-4 px-3.5 sm:px-4 py-3 hover:bg-white/5 transition"
            >
              <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                <span className="text-xs font-black theme-accent w-7 sm:w-8 shrink-0">
                  #{padded}
                </span>
                <BirdPhoto
                  src={bird.image}
                  alt={bird.commonName}
                  loading="lazy"
                  compact
                  className="w-14 h-10 sm:w-16 sm:h-12 app-frame shrink-0"
                />
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-white group-hover:underline truncate">
                      {bird.commonName}
                    </span>
                    <span className="px-1.5 py-0.2 rounded bg-white/10 text-[10px] font-bold uppercase tracking-wider theme-secondary shrink-0">
                      {typeLabel}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-300 truncate genesis-body-font">
                    {bird.quickIdMarks[0]}
                  </div>
                  <div className="text-[10px] theme-secondary truncate">
                    {bird.sizeSummary.split('·')[0].trim()} · {bird.corridors[0]}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                <span className="hidden md:inline-block text-[10px] uppercase tracking-wider text-slate-400">
                  3 Photos
                </span>
                <span className="text-xs font-black uppercase tracking-widest theme-highlight group-hover:translate-x-0.5 transition">
                  <span className="retro-glyph">► </span>Guide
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
  const [searchQuery, setSearchQuery] = useState('');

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
        searchBlob: [
          bird.commonName,
          bird.scientificName,
          bird.nickname,
          bird.funFactBadge,
          bird.soundCue,
          ...bird.quickIdMarks,
          ...bird.corridors,
        ]
          .join(' ')
          .toLowerCase(),
      })),
    []
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const searchFilteredPool = useMemo(
    () =>
      normalizedQuery
        ? numberedBirds.filter(({ searchBlob }) => searchBlob.includes(normalizedQuery))
        : numberedBirds,
    [numberedBirds, normalizedQuery]
  );

  const groupPoolForTypeCounts = useMemo(
    () =>
      groupFilter === 'ALL'
        ? searchFilteredPool
        : searchFilteredPool.filter(({ bird }) => bird.abundance === groupFilter),
    [searchFilteredPool, groupFilter]
  );

  const typePoolForGroupCounts = useMemo(
    () =>
      typeFilter === 'ALL'
        ? searchFilteredPool
        : searchFilteredPool.filter(({ birdType }) => birdType === typeFilter),
    [searchFilteredPool, typeFilter]
  );

  const filteredBirds = useMemo(
    () =>
      searchFilteredPool.filter(({ bird, birdType }) => {
        if (groupFilter !== 'ALL' && bird.abundance !== groupFilter) return false;
        if (typeFilter !== 'ALL' && birdType !== typeFilter) return false;
        return true;
      }),
    [searchFilteredPool, groupFilter, typeFilter]
  );

  const commonItems = filteredBirds.filter(({ bird }) => bird.abundance === 'common');
  const lessCommonItems = filteredBirds.filter(({ bird }) => bird.abundance === 'less-common');
  const rareItems = filteredBirds.filter(({ bird }) => bird.abundance === 'rare');

  const firstVisible = filteredBirds[0];

  const formatSectionSubtitle = (items: { slideNumber: number }[]) => {
    if (items.length === 0) return '';
    if (typeFilter !== 'ALL' || normalizedQuery) {
      return `${items.length} Matching Species`;
    }
    const first = String(items[0].slideNumber).padStart(2, '0');
    const last = String(items[items.length - 1].slideNumber).padStart(2, '0');
    return `Plates #${first} – #${last} · ${items.length} Species`;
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
            YNP Winter Field Guide · {BIRDS.length} Species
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
      <main className="relative z-20 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-9 space-y-7">
        {/* Top Field Guide Header + Offline Pack Downloader + Quick Search & Filters */}
        <div className="genesis-panel p-5 sm:p-7 flex flex-col gap-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-[11px] uppercase tracking-[0.2em] theme-accent font-bold">
                Yellowstone Pocket Bird Guide · {filteredBirds.length} of {BIRDS.length} Shown
              </div>
              <h1 className="text-2xl sm:text-4xl font-black italic uppercase tracking-wider genesis-chrome-title">
                YNP Species Field Guide
              </h1>
              <p className="text-xs sm:text-sm theme-secondary genesis-body-font max-w-2xl">
                Quick-reference Yellowstone winter field guide with 3-photo comparison carousels,
                calls, 3-second field marks, and full offline phone support out of cell range.
              </p>
            </div>

            {firstVisible && (
              <Link
                href={`/old-school/${firstVisible.bird.id}`}
                className="genesis-btn app-btn-active px-5 py-2.5 font-black text-xs uppercase tracking-[0.14em] text-center shrink-0 self-start lg:self-center transition"
              >
                <span className="retro-glyph">► </span>Open Plate #
                {String(firstVisible.slideNumber).padStart(2, '0')}
              </Link>
            )}
          </div>

          {/* One-Tap Offline Backcountry Cache & Add-to-Phone Control */}
          <OfflineFieldGuidePanel />

          {/* Quick Field Search + Sticky Abundance & Bird Type Dropdowns */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t app-divider">
            <label className="sm:col-span-5 space-y-1">
              <span className="block text-[10px] font-black uppercase tracking-[0.18em] theme-highlight">
                Quick Field Search
              </span>
              <div className="relative">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Name, mark, call, or route (e.g. yellow eye, Firehole)..."
                  className="genesis-select w-full px-3 py-2.5 text-xs genesis-body-font placeholder:text-slate-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>
            </label>

            <label className="sm:col-span-4 space-y-1">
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

            <label className="sm:col-span-3 space-y-1">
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
              No Yellowstone winter species match your current search &amp; filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                handleGroupChange('ALL');
                handleTypeChange('ALL');
              }}
              className="genesis-btn app-btn-active px-5 py-2.5 text-xs font-black uppercase tracking-wider cursor-pointer"
            >
              <span className="retro-glyph">► </span>Reset All Filters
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
        Yellowstone Winter Bird Pocket Field Guide · {BIRDS.length} Species · Offline Ready
      </footer>
    </div>
  );
}
