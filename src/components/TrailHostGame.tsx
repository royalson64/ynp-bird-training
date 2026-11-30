'use client';

import React, { useMemo, useState } from 'react';
import { BIRDS } from '@/data/birds';
import { ScenarioOption, TRAIL_SCENARIOS } from '@/data/scenarios';
import BirdSoundButton from '@/components/BirdSoundButton';

interface TrailHostGameProps {
  completedIds: string[];
  onScenarioMastered: (scenarioId: string, birdId: string, firstTry: boolean) => void;
}

function deterministicShuffle(options: ScenarioOption[], seedKey: string): ScenarioOption[] {
  const arr = [...options];
  let hash = 0;
  for (let i = 0; i < seedKey.length; i++) {
    hash = (hash * 31 + seedKey.charCodeAt(i)) >>> 0;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function TrailHostGame({
  completedIds,
  onScenarioMastered,
}: TrailHostGameProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [triedWrongThisStop, setTriedWrongThisStop] = useState(false);

  const scenario = TRAIL_SCENARIOS[activeIdx];
  const bird = useMemo(
    () => BIRDS.find((b) => b.id === scenario.birdId) ?? BIRDS[0],
    [scenario.birdId]
  );

  const shuffledOptions = useMemo(
    () => deterministicShuffle(scenario.options, scenario.id),
    [scenario]
  );

  const selectedOption = shuffledOptions.find((o) => o.id === selectedOptionId) ?? null;
  const masteredNow = selectedOption?.rating === 'master-host';

  const handleSelectOption = (option: ScenarioOption) => {
    if (masteredNow) return;
    setSelectedOptionId(option.id);
    if (option.rating === 'master-host') {
      onScenarioMastered(scenario.id, scenario.birdId, !triedWrongThisStop);
    } else {
      setTriedWrongThisStop(true);
    }
  };

  const goToStop = (idx: number) => {
    setActiveIdx(idx);
    setSelectedOptionId(null);
    setTriedWrongThisStop(false);
  };

  return (
    <div className="space-y-5">
      {/* Clean Dropdown Tour Stop Selector (Replaces 10-Button Row) */}
      <div className="genesis-panel p-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <label className="block flex-1 space-y-1">
          <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300">
            SELECT SNOWMOBILE TOUR STOP
          </span>
          <select
            value={activeIdx}
            onChange={(e) => goToStop(Number(e.target.value))}
            className="genesis-select w-full px-3 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            {TRAIL_SCENARIOS.map((s, idx) => {
              const done = completedIds.includes(s.id);
              return (
                <option key={s.id} value={idx}>
                  STOP {String(idx + 1).padStart(2, '0')}: {s.tourStop} {done ? '✓' : ''}
                </option>
              );
            })}
          </select>
        </label>

        <div className="genesis-subpanel px-4 py-2 text-xs font-black uppercase tracking-wider shrink-0">
          <span className="text-blue-300 mr-2">CLEARED:</span>
          <span className="text-yellow-300">
            {completedIds.length} / {TRAIL_SCENARIOS.length}
          </span>
        </div>
      </div>

      {/* Main Scenario Dialogue Card */}
      <div className="genesis-panel overflow-hidden">
        {/* Top Sighting Scene */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b-2 border-blue-700 bg-[#060a22]/80">
          <div className="md:col-span-4 p-4">
            <div className="aspect-[4/3] bg-slate-950 border-2 border-blue-500 overflow-hidden">
              <img
                src={bird.image}
                alt={bird.commonName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-2 pb-2.5 text-[11px] font-black uppercase tracking-wider text-yellow-300">
              SIGHTING: {bird.commonName}
            </div>
            <BirdSoundButton
              birdId={bird.id}
              scientificName={bird.scientificName}
              label="HEAR BIRD CALL"
            />
          </div>

          <div className="md:col-span-8 p-5 flex flex-col justify-center space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">
              {scenario.tourStop} · {scenario.weatherMood}
            </div>

            <div className="genesis-subpanel border-yellow-400/70 p-4 space-y-1">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-yellow-300">
                ► GUEST ASKS YOU:
              </div>
              <p className="text-sm sm:text-base text-white leading-relaxed genesis-body-font">
                {scenario.guestPrompt}
              </p>
            </div>
          </div>
        </div>

        {/* Guide Dialogue Choices */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="text-xs font-black uppercase tracking-[0.18em] text-blue-300">
            CHOOSE YOUR GUIDE RESPONSE:
          </div>

          <div className="space-y-3">
            {shuffledOptions.map((opt, idx) => {
              const isSelected = selectedOptionId === opt.id;
              let btnStyle =
                'bg-slate-900/90 border-blue-700 hover:border-yellow-300 text-slate-100';

              if (isSelected) {
                if (opt.rating === 'master-host') {
                  btnStyle = 'bg-emerald-900/70 border-yellow-300 text-white';
                } else if (opt.rating === 'close-but-dry') {
                  btnStyle = 'bg-amber-950/70 border-amber-400 text-amber-100';
                } else {
                  btnStyle = 'bg-rose-950/70 border-rose-400 text-rose-100';
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt)}
                  className={`genesis-btn w-full text-left p-4 border-2 transition flex items-start gap-3 cursor-pointer ${btnStyle}`}
                >
                  <span className="font-mono text-sm font-black text-yellow-300 shrink-0">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="text-sm leading-relaxed genesis-body-font">{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Feedback Box */}
          {selectedOption && (
            <div
              className={`genesis-subpanel p-4 sm:p-5 space-y-3 ${
                selectedOption.rating === 'master-host'
                  ? 'border-emerald-400'
                  : selectedOption.rating === 'close-but-dry'
                  ? 'border-amber-400'
                  : 'border-rose-400'
              }`}
            >
              <div className="text-xs font-black uppercase tracking-[0.18em]">
                {selectedOption.rating === 'master-host' && (
                  <span className="text-emerald-300">
                    ► S-RANK HOST STORY! {!triedWrongThisStop ? '(+60 XP)' : '(+35 XP)'}
                  </span>
                )}
                {selectedOption.rating === 'close-but-dry' && (
                  <span className="text-amber-300">
                    ► TOO DRY / TEXTBOOK — PICK A BETTER STORY!
                  </span>
                )}
                {selectedOption.rating === 'common-myth' && (
                  <span className="text-rose-300">► TOUR MYTH ALERT — TRY AGAIN!</span>
                )}
              </div>

              <p className="text-sm text-slate-100 leading-relaxed genesis-body-font">
                {selectedOption.feedback}
              </p>

              {masteredNow && (
                <div className="pt-3 border-t border-blue-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-yellow-200 genesis-body-font">
                    <strong className="font-mono uppercase text-yellow-300">TAKEAWAY: </strong>
                    {scenario.pocketTakeaway}
                  </p>
                  <button
                    onClick={() => goToStop((activeIdx + 1) % TRAIL_SCENARIOS.length)}
                    className="genesis-btn px-5 py-2.5 bg-blue-700 hover:bg-blue-600 border-2 border-yellow-300 text-xs font-black uppercase tracking-wider text-white shrink-0 cursor-pointer"
                  >
                    NEXT STOP ►
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
