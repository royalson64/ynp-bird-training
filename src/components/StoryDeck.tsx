'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  BIRDS,
  BirdSpecies,
  CORRIDORS,
  ParkCorridor,
  SeasonCategory,
} from '@/data/birds';
import { BirdMasteryRecord, getBirdMasteryLevel } from '@/lib/progress';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Flame,
  LayoutGrid,
  Layers,
  MessageSquareQuote,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';

interface StoryDeckProps {
  birdRecords: Record<string, BirdMasteryRecord>;
  onMarkRead: (birdId: string) => void;
  onJumpToSpotter: () => void;
}

type CardSubTab = 'story' | 'id' | 'routes';

export default function StoryDeck({
  birdRecords,
  onMarkRead,
  onJumpToSpotter,
}: StoryDeckProps) {
  const [selectedCorridor, setSelectedCorridor] = useState<ParkCorridor | 'ALL'>('ALL');
  const [seasonFilter, setSeasonFilter] = useState<'ALL' | 'WINTER' | 'SUMMER_LORE'>('ALL');
  const [viewMode, setViewMode] = useState<'deck' | 'grid'>('deck');
  const [activeIndex, setActiveIndex] = useState(0);
  const [subTab, setSubTab] = useState<CardSubTab>('story');

  const filteredBirds = useMemo(() => {
    return BIRDS.filter((b) => {
      if (selectedCorridor !== 'ALL' && !b.corridors.includes(selectedCorridor)) {
        return false;
      }
      if (seasonFilter === 'WINTER' && b.seasonCategory === 'warm-season-icon') {
        return false;
      }
      if (seasonFilter === 'SUMMER_LORE' && b.seasonCategory !== 'warm-season-icon') {
        return false;
      }
      return true;
    });
  }, [selectedCorridor, seasonFilter]);

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCorridor, seasonFilter]);

  const activeBird: BirdSpecies | undefined = filteredBirds[activeIndex] ?? filteredBirds[0];

  // Keyboard navigation for rapid guide browsing
  useEffect(() => {
    if (viewMode !== 'deck' || filteredBirds.length === 0) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % filteredBirds.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + filteredBirds.length) % filteredBirds.length);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [viewMode, filteredBirds.length]);

  const selectBirdFromGrid = (birdId: string) => {
    const idx = filteredBirds.findIndex((b) => b.id === birdId);
    if (idx >= 0) {
      setActiveIndex(idx);
      setSubTab('story');
      setViewMode('deck');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getOddsStyle = (odds: BirdSpecies['winterSpotOdds']) => {
    switch (odds) {
      case 'Guaranteed':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30';
      case 'High':
        return 'bg-teal-500/20 text-teal-200 border-teal-400/30';
      case 'Good':
        return 'bg-sky-500/20 text-sky-200 border-sky-400/30';
      case 'Rare Gem':
        return 'bg-purple-500/20 text-purple-200 border-purple-400/30';
      default:
        return 'bg-amber-500/20 text-amber-200 border-amber-400/30';
    }
  };

  const getSeasonPill = (cat: SeasonCategory) => {
    if (cat === 'winter-resident') return 'bg-cyan-500/20 text-cyan-200 border-cyan-400/30';
    if (cat === 'winter-visitor') return 'bg-indigo-500/20 text-indigo-200 border-indigo-400/30';
    return 'bg-amber-500/20 text-amber-200 border-amber-400/30';
  };

  const renderStars = (birdId: string) => {
    const level = getBirdMasteryLevel(birdRecords[birdId]);
    return (
      <div className="flex items-center gap-0.5" title={`Mastery: ${level}/3`}>
        {[1, 2, 3].map((n) => (
          <Star
            key={n}
            className={`w-3.5 h-3.5 ${
              n <= level ? 'fill-amber-400 text-amber-400' : 'text-slate-600'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Filter Controls: Season + Route Corridors + View Toggle */}
      <div className="bg-slate-900/75 border border-slate-800/90 rounded-2xl p-4 backdrop-blur-md space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setSeasonFilter('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                seasonFilter === 'ALL'
                  ? 'bg-teal-500 text-slate-950 shadow-sm shadow-teal-500/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
              }`}
            >
              All 20 Park Birds
            </button>
            <button
              onClick={() => setSeasonFilter('WINTER')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                seasonFilter === 'WINTER'
                  ? 'bg-cyan-400 text-slate-950 shadow-sm shadow-cyan-400/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
              }`}
            >
              Winter Sled Season (15)
            </button>
            <button
              onClick={() => setSeasonFilter('SUMMER_LORE')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                seasonFilter === 'SUMMER_LORE'
                  ? 'bg-amber-400 text-slate-950 shadow-sm shadow-amber-400/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
              }`}
            >
              Warm-Season Icons Guests Ask About (5)
            </button>
          </div>

          <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setViewMode('deck')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                viewMode === 'deck'
                  ? 'bg-slate-800 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Story Cards
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-slate-800 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              All Species ({filteredBirds.length})
            </button>
          </div>
        </div>

        {/* Snowmobile Tour Route Filter */}
        <div className="flex items-center sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible no-scrollbar pb-0.5">
          <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold shrink-0 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-teal-400" />
            Tour Corridor:
          </span>
          <button
            onClick={() => setSelectedCorridor('ALL')}
            className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 border transition cursor-pointer ${
              selectedCorridor === 'ALL'
                ? 'bg-slate-100 text-slate-950 border-white'
                : 'bg-slate-950/50 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            Every Route
          </button>
          {CORRIDORS.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCorridor(c.id)}
              title={c.routeNote}
              className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 border transition cursor-pointer ${
                selectedCorridor === c.id
                  ? 'bg-amber-400/20 text-amber-200 border-amber-400/60'
                  : 'bg-slate-950/50 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              {c.shortName}
            </button>
          ))}
        </div>
      </div>

      {filteredBirds.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-10 text-center">
          <p className="text-slate-300 font-medium">No birds match both filters right now.</p>
          <button
            onClick={() => {
              setSelectedCorridor('ALL');
              setSeasonFilter('ALL');
            }}
            className="mt-3 px-4 py-2 rounded-xl bg-teal-500 text-slate-950 text-sm font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'deck' && activeBird ? (
        <div className="space-y-6">
          {/* Interactive Story Card */}
          <div className="bg-slate-900/85 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl shadow-black/40">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: High-Impact Bird Photo & Overlay Badges */}
              <div className="lg:col-span-5 relative bg-slate-950 min-h-[300px] sm:min-h-[380px] lg:min-h-[470px] flex flex-col justify-between overflow-hidden">
                <img
                  src={activeBird.image}
                  alt={activeBird.commonName}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-slate-950/40" />

                {/* Top Badges */}
                <div className="relative z-10 p-4 flex items-start justify-between gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md ${getSeasonPill(
                      activeBird.seasonCategory
                    )}`}
                  >
                    {activeBird.seasonBadge}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-950/75 text-slate-200 border border-slate-700/70 backdrop-blur-md">
                    {activeIndex + 1} / {filteredBirds.length}
                  </span>
                </div>

                {/* Bottom Photo Caption */}
                <div className="relative z-10 p-5 space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-400/20 border border-amber-300/30 text-amber-200 text-xs font-semibold backdrop-blur-sm">
                    <Sparkles className="w-3.5 h-3.5" />
                    {activeBird.funFactBadge}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-teal-300 font-semibold">
                      “{activeBird.nickname}”
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {activeBird.commonName}
                    </h2>
                    <p className="text-xs text-slate-300 italic">{activeBird.scientificName}</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Guide Host Content */}
              <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-5">
                  {/* Sub-Tab Bar + Mastery */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
                    <div className="flex items-center gap-1.5 bg-slate-950/70 p-1 rounded-xl border border-slate-800/80">
                      <button
                        onClick={() => setSubTab('story')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                          subTab === 'story'
                            ? 'bg-amber-400 text-slate-950'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        <MessageSquareQuote className="w-3.5 h-3.5" />
                        Host Story & Lore
                      </button>
                      <button
                        onClick={() => setSubTab('id')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                          subTab === 'id'
                            ? 'bg-teal-400 text-slate-950'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        3-Sec Field ID
                      </button>
                      <button
                        onClick={() => setSubTab('routes')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                          subTab === 'routes'
                            ? 'bg-sky-400 text-slate-950'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        <Compass className="w-3.5 h-3.5" />
                        Sled Hotspots
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">Mastery</span>
                      {renderStars(activeBird.id)}
                    </div>
                  </div>

                  {/* Sub-tab Content */}
                  {subTab === 'story' && (
                    <div className="space-y-4">
                      {/* Ready-to-use Tour Stop Quote */}
                      <div className="bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-transparent border border-amber-400/30 rounded-2xl p-4">
                        <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1.5">
                          <MessageSquareQuote className="w-4 h-4" />
                          What to Tell Your Guests on the Trail
                        </div>
                        <p className="text-slate-100 text-sm sm:text-base leading-relaxed font-medium">
                          {activeBird.guestHook}
                        </p>
                      </div>

                      {/* NW Wyoming Local Knowledge */}
                      <div className="bg-slate-950/60 border border-slate-800/90 rounded-2xl p-4 space-y-1.5">
                        <div className="text-xs font-bold uppercase tracking-wider text-teal-300">
                          NW Wyoming & Greater Yellowstone Insider Lore
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {activeBird.nwWyomingSecret}
                        </p>
                      </div>

                      {/* Cold Survival */}
                      <div className="bg-slate-950/60 border border-slate-800/90 rounded-2xl p-4 space-y-1">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-300">
                          <Flame className="w-3.5 h-3.5 text-amber-400" />
                          How It Handles Yellowstone Winter
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {activeBird.winterSurvival}
                        </p>
                      </div>
                    </div>
                  )}

                  {subTab === 'id' && (
                    <div className="space-y-4">
                      <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 space-y-2.5">
                        <div className="text-xs font-bold uppercase tracking-wider text-teal-300">
                          3 Instant Field Marks Through River Steam
                        </div>
                        <ul className="space-y-2">
                          {activeBird.quickIdMarks.map((mark, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                              <span className="w-5 h-5 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              <span>{mark}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-3.5 space-y-1">
                          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Size & Wingspan
                          </div>
                          <p className="text-sm text-slate-200">{activeBird.sizeSummary}</p>
                        </div>
                        <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-3.5 space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                            <Volume2 className="w-3.5 h-3.5" />
                            Sound Over the Snow
                          </div>
                          <p className="text-sm text-slate-200">{activeBird.soundCue}</p>
                        </div>
                      </div>

                      <div className="bg-rose-500/10 border border-rose-400/25 rounded-2xl p-4 space-y-1">
                        <div className="text-xs font-bold uppercase tracking-wider text-rose-300">
                          Don’t Mix It Up With...
                        </div>
                        <p className="text-sm text-slate-200 leading-relaxed">
                          {activeBird.lookalikeTip}
                        </p>
                      </div>
                    </div>
                  )}

                  {subTab === 'routes' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between bg-slate-950/60 border border-slate-800 rounded-2xl p-4">
                        <div>
                          <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                            Dec–Mar Snowmobile Spotting Odds
                          </div>
                          <div className="text-sm text-slate-300 mt-0.5">
                            Likelihood of encountering live birds (or iconic nests) on winter runs
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border shrink-0 ${getOddsStyle(
                            activeBird.winterSpotOdds
                          )}`}
                        >
                          {activeBird.winterSpotOdds}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                          Prime Yellowstone Tour Corridors
                        </div>
                        <div className="grid grid-cols-1 gap-2.5">
                          {CORRIDORS.filter((c) => activeBird.corridors.includes(c.id)).map((c) => (
                            <div
                              key={c.id}
                              className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 flex items-start justify-between gap-3"
                            >
                              <div>
                                <div className="text-sm font-semibold text-white">{c.id}</div>
                                <div className="text-xs text-slate-400 mt-0.5">{c.routeNote}</div>
                              </div>
                              <Compass className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        setActiveIndex(
                          (prev) => (prev - 1 + filteredBirds.length) % filteredBirds.length
                        )
                      }
                      className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition cursor-pointer"
                      aria-label="Previous species"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setActiveIndex((prev) => (prev + 1) % filteredBirds.length)}
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-sm font-semibold transition cursor-pointer"
                    >
                      Next Bird
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {birdRecords[activeBird.id]?.cardRead ? (
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-3 py-2 rounded-xl">
                        <CheckCircle2 className="w-4 h-4" />
                        In Your Guide Kit
                      </span>
                      <button
                        onClick={onJumpToSpotter}
                        className="text-xs font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4 cursor-pointer"
                      >
                        Test in Winter Spotter →
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        onMarkRead(activeBird.id);
                        if (activeIndex < filteredBirds.length - 1) {
                          setTimeout(() => setActiveIndex((prev) => prev + 1), 220);
                        }
                      }}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 text-slate-950 font-bold text-sm shadow-lg shadow-teal-500/20 transition cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Lock Story in My Kit (+25 XP)
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Filmstrip Selector underneath the card */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Quick-Jump Species Strip (Use ← / → Arrow Keys)
              </span>
              <button
                onClick={() => setViewMode('grid')}
                className="text-xs text-teal-300 hover:text-teal-200 font-medium cursor-pointer"
              >
                Expand Full Grid
              </button>
            </div>
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2">
              {filteredBirds.map((bird, idx) => {
                const isSelected = idx === activeIndex;
                const read = birdRecords[bird.id]?.cardRead;
                return (
                  <button
                    key={bird.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`group shrink-0 w-36 rounded-2xl overflow-hidden border text-left transition cursor-pointer ${
                      isSelected
                        ? 'border-amber-400 ring-2 ring-amber-400/30 bg-slate-800'
                        : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
                    }`}
                  >
                    <div className="relative h-20 w-full overflow-hidden bg-slate-950">
                      <img
                        src={bird.image}
                        alt={bird.commonName}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      {read && (
                        <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                    <div className="p-2">
                      <div className="text-xs font-semibold text-slate-100 truncate">
                        {bird.commonName}
                      </div>
                      <div className="mt-1">{renderStars(bird.id)}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Full Grid Roster View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredBirds.map((bird) => {
            const read = birdRecords[bird.id]?.cardRead;
            return (
              <button
                key={bird.id}
                onClick={() => selectBirdFromGrid(bird.id)}
                className="group text-left bg-slate-900/80 border border-slate-800 hover:border-teal-400/50 rounded-2xl overflow-hidden transition shadow-lg hover:shadow-teal-950/30 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="relative h-44 w-full bg-slate-950 overflow-hidden">
                    <img
                      src={bird.image}
                      alt={bird.commonName}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                    <span
                      className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border backdrop-blur-md ${getOddsStyle(
                        bird.winterSpotOdds
                      )}`}
                    >
                      {bird.winterSpotOdds}
                    </span>
                    {read && (
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500 text-slate-950">
                        Read
                      </span>
                    )}
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-slate-100 group-hover:text-teal-300 transition">
                        {bird.commonName}
                      </h3>
                      {renderStars(bird.id)}
                    </div>
                    <p className="text-xs text-amber-300/90 font-medium">{bird.funFactBadge}</p>
                    <p className="text-xs text-slate-400 line-clamp-2">{bird.guestHook}</p>
                  </div>
                </div>
                <div className="px-4 pb-3.5 pt-1 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{bird.corridors[0].split(' ')[0]} Corridor</span>
                  <span className="text-teal-300 font-semibold">Open Card →</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
