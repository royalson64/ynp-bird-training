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
      {/* Clean Dropdown Tour Stop Selector */}
      <div className="genesis-panel p-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <label className="block flex-1 space-y-1">
          <span className="block text-[10px] font-black uppercase tracking-[0.18em] theme-accent">
            Select Snowmobile Tour Stop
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
                  Stop {String(idx + 1).padStart(2, '0')}: {s.tourStop} {done ? '✓' : ''}
                </option>
              );
            })}
          </select>
        </label>

        <div className="genesis-subpanel px-4 py-2 text-xs font-black uppercase tracking-wider shrink-0">
          <span className="theme-secondary mr-2">Cleared:</span>
          <span className="theme-highlight">
            {completedIds.length} / {TRAIL_SCENARIOS.length}
          </span>
        </div>
      </div>

      {/* Main Scenario Dialogue Card */}
      <div className="genesis-panel overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 border-b app-divider bg-black/20">
          <div className="md:col-span-4 p-4">
            <div className="aspect-[4/3] bg-slate-950 app-frame">
              <img
                src={bird.image}
                alt={bird.commonName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-2 pb-2.5 text-[11px] font-black uppercase tracking-wider theme-highlight">
              Sighting: {bird.commonName}
            </div>
            <BirdSoundButton
              birdId={bird.id}
              scientificName={bird.scientificName}
              label="Hear Bird Call"
            />
          </div>

          <div className="md:col-span-8 p-5 flex flex-col justify-center space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-widest theme-accent">
              {scenario.tourStop} · {scenario.weatherMood}
            </div>

            <div className="genesis-subpanel p-4 space-y-1">
              <div className="text-[10px] font-black uppercase tracking-[0.16em] theme-highlight">
                <span className="retro-glyph">► </span>Guest Asks You:
              </div>
              <p className="text-sm sm:text-base text-white leading-relaxed genesis-body-font">
                {scenario.guestPrompt}
              </p>
            </div>
          </div>
        </div>

        {/* Guide Dialogue Choices */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="text-xs font-black uppercase tracking-[0.16em] theme-secondary">
            Choose Your Guide Response:
          </div>

          <div className="space-y-3">
            {shuffledOptions.map((opt, idx) => {
              const isSelected = selectedOptionId === opt.id;
              let btnStyle = 'app-btn-idle';

              if (isSelected) {
                if (opt.rating === 'master-host') {
                  btnStyle = 'bg-emerald-900/70 border border-emerald-400 text-white';
                } else if (opt.rating === 'close-but-dry') {
                  btnStyle = 'bg-amber-950/70 border border-amber-400 text-amber-100';
                } else {
                  btnStyle = 'bg-rose-950/70 border border-rose-400 text-rose-100';
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt)}
                  className={`genesis-btn w-full text-left p-4 transition flex items-start gap-3 cursor-pointer ${btnStyle}`}
                >
                  <span className="text-sm font-black theme-highlight shrink-0">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="text-sm leading-relaxed genesis-body-font">{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Feedback Box */}
          {selectedOption && (
            <div className="genesis-subpanel p-4 sm:p-5 space-y-3">
              <div className="text-xs font-black uppercase tracking-[0.14em]">
                {selectedOption.rating === 'master-host' && (
                  <span className="text-emerald-300">
                    <span className="retro-glyph">► </span>Master Host Story!{' '}
                    {!triedWrongThisStop ? '(+60 XP)' : '(+35 XP)'}
                  </span>
                )}
                {selectedOption.rating === 'close-but-dry' && (
                  <span className="text-amber-300">
                    <span className="retro-glyph">► </span>Too Dry / Textbook — Pick a Better
                    Story!
                  </span>
                )}
                {selectedOption.rating === 'common-myth' && (
                  <span className="text-rose-300">
                    <span className="retro-glyph">► </span>Tour Myth Alert — Try Again!
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-100 leading-relaxed genesis-body-font">
                {selectedOption.feedback}
              </p>

              {masteredNow && (
                <div className="pt-3 border-t app-divider flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-slate-200 genesis-body-font">
                    <strong className="uppercase theme-highlight">Takeaway: </strong>
                    {scenario.pocketTakeaway}
                  </p>
                  <button
                    onClick={() => goToStop((activeIdx + 1) % TRAIL_SCENARIOS.length)}
                    className="genesis-btn app-btn-active px-5 py-2.5 text-xs font-black uppercase tracking-wider shrink-0 cursor-pointer"
                  >
                    Next Stop<span className="retro-glyph"> ►</span>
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
