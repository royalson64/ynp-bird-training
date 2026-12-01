'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  ABUNDANCE_GROUPS,
  AbundanceGroup,
  BIRDS,
  BirdSpecies,
  CORRIDORS,
  ParkCorridor,
} from '@/data/birds';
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
  const [abundanceFilter, setAbundanceFilter] = useState<AbundanceGroup | 'ALL'>('common');
  const [selectedCorridor, setSelectedCorridor] = useState<ParkCorridor | 'ALL'>('ALL');
  const [activeIndex, setActiveIndex] = useState(0);
  const [subTab, setSubTab] = useState<CardSubTab>('story');

  const filteredBirds = useMemo(() => {
    return BIRDS.filter((b) => {
      if (abundanceFilter !== 'ALL' && b.abundance !== abundanceFilter) {
        return false;
      }
      if (selectedCorridor !== 'ALL' && !b.corridors.includes(selectedCorridor)) {
        return false;
      }
      return true;
    });
  }, [selectedCorridor, abundanceFilter]);

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCorridor, abundanceFilter]);

  const activeBird: BirdSpecies | undefined = filteredBirds[activeIndex] ?? filteredBirds[0];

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

  const getGroupLabel = (g: AbundanceGroup) => {
    if (g === 'common') return 'Common';
    if (g === 'less-common') return 'Less Common';
    return 'Rare';
  };

  return (
    <div className="space-y-5">
      {/* Compact Dropdown Filter Bar: Common / Less Common / Rare + Route + Species */}
      <div className="genesis-panel p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="block space-y-1">
          <span className="block text-[10px] font-black uppercase tracking-[0.18em] theme-accent">
            Winter Abundance
          </span>
          <select
            value={abundanceFilter}
            onChange={(e) => setAbundanceFilter(e.target.value as AbundanceGroup | 'ALL')}
            className="genesis-select w-full px-3 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            {ABUNDANCE_GROUPS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label} ({g.count})
              </option>
            ))}
            <option value="ALL">All Winter Birds ({BIRDS.length})</option>
          </select>
        </label>

        <label className="block space-y-1">
          <span className="block text-[10px] font-black uppercase tracking-[0.18em] theme-accent">
            Tour Route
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

        <label className="block space-y-1">
          <span className="block text-[10px] font-black uppercase tracking-[0.18em] theme-highlight">
            Species ({filteredBirds.length})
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
          <p className="text-sm uppercase tracking-wider theme-secondary">
            No birds match both selections.
          </p>
          <button
            onClick={() => {
              setAbundanceFilter('ALL');
              setSelectedCorridor('ALL');
            }}
            className="genesis-btn app-btn-active px-5 py-2.5 text-xs font-black uppercase tracking-wider cursor-pointer"
          >
            <span className="retro-glyph">► </span>Reset Dropdowns
          </button>
        </div>
      ) : (
        <div className="genesis-panel overflow-hidden">
          {/* Card Header Bar */}
          <div className="app-panel-header px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3">
              <span className="genesis-subpanel px-2.5 py-0.5 theme-accent font-black">
                #{String(activeIndex + 1).padStart(2, '0')}/
                {String(filteredBirds.length).padStart(2, '0')}
              </span>
              <span className="font-bold uppercase tracking-wider theme-secondary">
                {activeBird.seasonBadge}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] uppercase tracking-wider text-slate-300">Mastery:</span>
              <span className="theme-highlight tracking-widest text-sm">
                {renderStarsText(activeBird.id)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Bird Photo & Name Plate */}
            <div className="lg:col-span-5 p-5 border-b lg:border-b-0 lg:border-r app-divider flex flex-col justify-between space-y-4 bg-black/20">
              <div className="space-y-3">
                <div className="aspect-[4/3] w-full bg-slate-950 app-frame relative">
                  <img
                    src={activeBird.image}
                    alt={activeBird.commonName}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] theme-highlight">
                    “{activeBird.nickname}”
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-wide text-white mt-0.5">
                    {activeBird.commonName}
                  </h2>
                  <p className="text-xs italic theme-secondary">{activeBird.scientificName}</p>
                </div>

                <BirdSoundButton
                  birdId={activeBird.id}
                  scientificName={activeBird.scientificName}
                  label="Hear Bird Call"
                />
              </div>

              <div className="genesis-subpanel px-3.5 py-2.5 flex items-center justify-between text-xs">
                <span className="theme-accent font-bold uppercase">Winter Group:</span>
                <span className="theme-highlight font-black uppercase">
                  {getGroupLabel(activeBird.abundance)}
                </span>
              </div>
            </div>

            {/* Right Column: Clean 2-View Toggle */}
            <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSubTab('story')}
                    className={`genesis-btn py-2 px-3 text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                      subTab === 'story' ? 'app-btn-active' : 'app-btn-idle'
                    }`}
                  >
                    {subTab === 'story' && <span className="retro-glyph">► </span>}
                    Host Story &amp; Lore
                  </button>
                  <button
                    onClick={() => setSubTab('id')}
                    className={`genesis-btn py-2 px-3 text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                      subTab === 'id' ? 'app-btn-active' : 'app-btn-idle'
                    }`}
                  >
                    {subTab === 'id' && <span className="retro-glyph">► </span>}
                    Field ID &amp; Routes
                  </button>
                </div>

                {subTab === 'story' ? (
                  <div className="space-y-3.5">
                    <div className="genesis-subpanel p-4 space-y-1.5">
                      <div className="text-[11px] font-black uppercase tracking-[0.14em] theme-highlight">
                        <span className="retro-glyph">► </span>What to Tell Your Guests
                      </div>
                      <p className="text-sm sm:text-base text-white leading-relaxed genesis-body-font">
                        {activeBird.guestHook}
                      </p>
                    </div>

                    <div className="genesis-subpanel p-4 space-y-1.5">
                      <div className="text-[11px] font-black uppercase tracking-[0.14em] theme-accent">
                        <span className="retro-glyph">► </span>NW Wyoming Insider Lore
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed genesis-body-font">
                        {activeBird.nwWyomingSecret}
                      </p>
                    </div>

                    <div className="genesis-subpanel p-3.5 space-y-1">
                      <div className="text-[11px] font-black uppercase tracking-[0.14em] text-emerald-300">
                        <span className="retro-glyph">► </span>Winter Survival Superpower
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed genesis-body-font">
                        {activeBird.winterSurvival}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    <div className="genesis-subpanel p-4 space-y-2">
                      <div className="text-[11px] font-black uppercase tracking-[0.14em] theme-accent">
                        <span className="retro-glyph">► </span>3 Instant Field Marks
                      </div>
                      <ul className="space-y-1.5 text-sm text-slate-100 genesis-body-font">
                        {activeBird.quickIdMarks.map((mark, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="theme-highlight font-bold">{i + 1}.</span>
                            <span>{mark}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="genesis-subpanel p-3.5 space-y-1">
                      <div className="text-[11px] font-black uppercase tracking-[0.14em] text-rose-300">
                        <span className="retro-glyph">► </span>Don’t Mix It Up With
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed genesis-body-font">
                        {activeBird.lookalikeTip}
                      </p>
                    </div>

                    <div className="genesis-subpanel p-3.5 space-y-1.5">
                      <div className="text-[11px] font-black uppercase tracking-[0.14em] theme-highlight">
                        <span className="retro-glyph">► </span>Call &amp; Prime Sled Corridors
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 genesis-body-font">
                        <strong>Sound:</strong> {activeBird.soundCue}
                      </p>
                      <p className="text-xs sm:text-sm theme-secondary genesis-body-font">
                        <strong>Routes:</strong> {activeBird.corridors.join(' · ')}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Action Footer */}
              <div className="pt-3 border-t app-divider flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + filteredBirds.length) % filteredBirds.length
                      )
                    }
                    className="genesis-btn app-btn-idle px-3.5 py-2 text-xs font-black uppercase tracking-wider cursor-pointer"
                  >
                    <span className="retro-glyph">◄ </span>Prev
                  </button>
                  <button
                    onClick={() => setActiveIndex((prev) => (prev + 1) % filteredBirds.length)}
                    className="genesis-btn app-btn-idle px-3.5 py-2 text-xs font-black uppercase tracking-wider cursor-pointer"
                  >
                    Next<span className="retro-glyph"> ►</span>
                  </button>
                </div>

                {birdRecords[activeBird.id]?.cardRead ? (
                  <button
                    onClick={onJumpToSpotter}
                    className="genesis-btn px-4 py-2 bg-emerald-700 hover:bg-emerald-600 border border-emerald-400 text-xs font-black uppercase tracking-wider text-white cursor-pointer"
                  >
                    ✓ Logged · Test in Quiz →
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      onMarkRead(activeBird.id);
                      if (activeIndex < filteredBirds.length - 1) {
                        setTimeout(() => setActiveIndex((prev) => prev + 1), 200);
                      }
                    }}
                    className="genesis-btn app-btn-active px-4 py-2 text-xs font-black uppercase tracking-wider cursor-pointer"
                  >
                    <span className="retro-glyph">► </span>Lock in Guide Kit (+25 XP)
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
