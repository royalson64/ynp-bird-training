'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { BIRDS, BirdSpecies, CORRIDORS, ParkCorridor } from '@/data/birds';
import { BirdMasteryRecord, getBirdMasteryLevel } from '@/lib/progress';
import BirdSoundButton from '@/components/BirdSoundButton';

interface StoryDeckProps {
  birdRecords: Record<string, BirdMasteryRecord>;
  onMarkRead: (birdId: string) => void;
  onJumpToSpotter: () => void;
}

type CardSubTab = 'story' | 'id';

export default function StoryDeck({
  birdRecords,
  onMarkRead,
  onJumpToSpotter,
}: StoryDeckProps) {
  // Default cleanly to the 15 Winter Sled Season birds + All Routes!
  const [seasonFilter, setSeasonFilter] = useState<'WINTER' | 'ALL' | 'SUMMER_LORE'>('WINTER');
  const [selectedCorridor, setSelectedCorridor] = useState<ParkCorridor | 'ALL'>('ALL');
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

  // Arrow keys for fast browsing
  useEffect(() => {
    if (filteredBirds.length === 0) return;
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLSelectElement) return;
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % filteredBirds.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + filteredBirds.length) % filteredBirds.length);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [filteredBirds.length]);

  const renderStarsText = (birdId: string) => {
    const level = getBirdMasteryLevel(birdRecords[birdId]);
    return '★'.repeat(level) + '☆'.repeat(3 - level);
  };

  return (
    <div className="space-y-5">
      {/* Compact Dropdown Filter Bar (Replaces Multi-Row Pill Clutter) */}
      <div className="genesis-panel p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Dropdown 1: Bird Set */}
        <label className="block space-y-1">
          <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300">
            BIRD SET
          </span>
          <select
            value={seasonFilter}
            onChange={(e) =>
              setSeasonFilter(e.target.value as 'WINTER' | 'ALL' | 'SUMMER_LORE')
            }
            className="genesis-select w-full px-3 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <option value="WINTER">Winter Sled Core (15)</option>
            <option value="ALL">All Park Birds (20)</option>
            <option value="SUMMER_LORE">Summer Icons Guests Ask About (5)</option>
          </select>
        </label>

        {/* Dropdown 2: Tour Route */}
        <label className="block space-y-1">
          <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300">
            TOUR ROUTE
          </span>
          <select
            value={selectedCorridor}
            onChange={(e) => setSelectedCorridor(e.target.value as ParkCorridor | 'ALL')}
            className="genesis-select w-full px-3 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <option value="ALL">All Snowmobile Routes</option>
            {CORRIDORS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.shortName}
              </option>
            ))}
          </select>
        </label>

        {/* Dropdown 3: Direct Species Jump */}
        <label className="block space-y-1">
          <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-yellow-300">
            SPECIES ({filteredBirds.length})
          </span>
          <select
            value={activeIndex}
            onChange={(e) => setActiveIndex(Number(e.target.value))}
            disabled={filteredBirds.length === 0}
            className="genesis-select w-full px-3 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            {filteredBirds.map((bird, idx) => (
              <option key={bird.id} value={idx}>
                {String(idx + 1).padStart(2, '0')}. {bird.commonName}{' '}
                {birdRecords[bird.id]?.cardRead ? '✓' : ''}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filteredBirds.length === 0 || !activeBird ? (
        <div className="genesis-panel p-10 text-center space-y-4">
          <p className="text-sm uppercase tracking-wider text-blue-200">
            NO BIRDS MATCH BOTH SELECTIONS.
          </p>
          <button
            onClick={() => {
              setSeasonFilter('ALL');
              setSelectedCorridor('ALL');
            }}
            className="genesis-btn px-5 py-2.5 bg-blue-700 border-2 border-yellow-300 text-xs font-black uppercase tracking-wider cursor-pointer"
          >
            ► RESET DROPDOWNS
          </button>
        </div>
      ) : (
        /* Main 16-Bit Species Story Card */
        <div className="genesis-panel overflow-hidden">
          {/* Card Header Bar */}
          <div className="bg-blue-950/90 border-b-2 border-blue-600 px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 bg-[#05081c] border border-cyan-400/60 text-cyan-300 font-black">
                #{String(activeIndex + 1).padStart(2, '0')}/
                {String(filteredBirds.length).padStart(2, '0')}
              </span>
              <span className="font-bold uppercase tracking-wider text-blue-200">
                {activeBird.seasonBadge}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] uppercase tracking-wider text-slate-300">MASTERY:</span>
              <span className="text-yellow-300 tracking-widest text-sm">
                {renderStarsText(activeBird.id)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Bird Photo & Name Plate */}
            <div className="lg:col-span-5 p-5 border-b-2 lg:border-b-0 lg:border-r-2 border-blue-800/80 flex flex-col justify-between space-y-4 bg-[#060a22]/70">
              <div className="space-y-3">
                <div className="aspect-[4/3] w-full bg-slate-950 border-2 border-blue-500 overflow-hidden relative">
                  <img
                    src={activeBird.image}
                    alt={activeBird.commonName}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-yellow-300">
                    “{activeBird.nickname}”
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-wide text-white mt-0.5">
                    {activeBird.commonName}
                  </h2>
                  <p className="text-xs italic text-blue-300">{activeBird.scientificName}</p>
                </div>

                <BirdSoundButton
                  birdId={activeBird.id}
                  scientificName={activeBird.scientificName}
                  label="HEAR BIRD CALL"
                />
              </div>

              <div className="genesis-subpanel px-3.5 py-2.5 flex items-center justify-between text-xs">
                <span className="text-cyan-300 font-bold uppercase">WINTER ODDS:</span>
                <span className="text-yellow-300 font-black uppercase">
                  {activeBird.winterSpotOdds}
                </span>
              </div>
            </div>

            {/* Right Column: Clean 2-View Toggle (Story vs. Field ID & Routes) */}
            <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                {/* Simple 2-Button Sub-Switch */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSubTab('story')}
                    className={`genesis-btn py-2 px-3 border-2 text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                      subTab === 'story'
                        ? 'bg-blue-700 border-yellow-300 text-white'
                        : 'bg-slate-900 border-blue-800 text-slate-300 hover:border-blue-500'
                    }`}
                  >
                    {subTab === 'story' ? '► ' : ''}HOST STORY &amp; LORE
                  </button>
                  <button
                    onClick={() => setSubTab('id')}
                    className={`genesis-btn py-2 px-3 border-2 text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                      subTab === 'id'
                        ? 'bg-blue-700 border-yellow-300 text-white'
                        : 'bg-slate-900 border-blue-800 text-slate-300 hover:border-blue-500'
                    }`}
                  >
                    {subTab === 'id' ? '► ' : ''}FIELD ID &amp; ROUTES
                  </button>
                </div>

                {subTab === 'story' ? (
                  <div className="space-y-3.5">
                    <div className="genesis-subpanel border-yellow-400/80 p-4 space-y-1.5">
                      <div className="text-[11px] font-black uppercase tracking-[0.18em] text-yellow-300">
                        ► WHAT TO TELL YOUR GUESTS
                      </div>
                      <p className="text-sm sm:text-base text-white leading-relaxed genesis-body-font">
                        {activeBird.guestHook}
                      </p>
                    </div>

                    <div className="genesis-subpanel p-4 space-y-1.5">
                      <div className="text-[11px] font-black uppercase tracking-[0.18em] text-cyan-300">
                        ► NW WYOMING INSIDER LORE
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed genesis-body-font">
                        {activeBird.nwWyomingSecret}
                      </p>
                    </div>

                    <div className="genesis-subpanel p-3.5 space-y-1">
                      <div className="text-[11px] font-black uppercase tracking-[0.18em] text-emerald-300">
                        ► WINTER SURVIVAL SUPERPOWER
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed genesis-body-font">
                        {activeBird.winterSurvival}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    <div className="genesis-subpanel p-4 space-y-2">
                      <div className="text-[11px] font-black uppercase tracking-[0.18em] text-cyan-300">
                        ► 3 INSTANT FIELD MARKS
                      </div>
                      <ul className="space-y-1.5 text-sm text-slate-100 genesis-body-font">
                        {activeBird.quickIdMarks.map((mark, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono text-yellow-300 font-bold">{i + 1}.</span>
                            <span>{mark}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="genesis-subpanel border-rose-500/60 p-3.5 space-y-1">
                      <div className="text-[11px] font-black uppercase tracking-[0.18em] text-rose-300">
                        ► DON’T MIX IT UP WITH
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed genesis-body-font">
                        {activeBird.lookalikeTip}
                      </p>
                    </div>

                    <div className="genesis-subpanel p-3.5 space-y-1.5">
                      <div className="text-[11px] font-black uppercase tracking-[0.18em] text-yellow-300">
                        ► CALL &amp; PRIME SLED CORRIDORS
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 genesis-body-font">
                        <strong>Sound:</strong> {activeBird.soundCue}
                      </p>
                      <p className="text-xs sm:text-sm text-blue-200 genesis-body-font">
                        <strong>Routes:</strong> {activeBird.corridors.join(' · ')}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Action Footer */}
              <div className="pt-3 border-t-2 border-blue-900/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + filteredBirds.length) % filteredBirds.length
                      )
                    }
                    className="genesis-btn px-3.5 py-2 bg-slate-900 border-2 border-blue-500 hover:border-yellow-300 text-xs font-black uppercase tracking-wider cursor-pointer"
                  >
                    ◄ PREV
                  </button>
                  <button
                    onClick={() => setActiveIndex((prev) => (prev + 1) % filteredBirds.length)}
                    className="genesis-btn px-3.5 py-2 bg-slate-900 border-2 border-blue-500 hover:border-yellow-300 text-xs font-black uppercase tracking-wider cursor-pointer"
                  >
                    NEXT ►
                  </button>
                </div>

                {birdRecords[activeBird.id]?.cardRead ? (
                  <button
                    onClick={onJumpToSpotter}
                    className="genesis-btn px-4 py-2 bg-emerald-700 hover:bg-emerald-600 border-2 border-yellow-300 text-xs font-black uppercase tracking-wider text-white cursor-pointer"
                  >
                    ✓ LOGGED · TEST IN QUIZ ►
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      onMarkRead(activeBird.id);
                      if (activeIndex < filteredBirds.length - 1) {
                        setTimeout(() => setActiveIndex((prev) => prev + 1), 200);
                      }
                    }}
                    className="genesis-btn px-4 py-2 bg-blue-700 hover:bg-blue-600 border-2 border-yellow-300 text-xs font-black uppercase tracking-wider text-white cursor-pointer"
                  >
                    ► LOCK IN GUIDE KIT (+25 XP)
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
