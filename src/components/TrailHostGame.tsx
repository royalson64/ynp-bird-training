'use client';

import React, { useMemo, useState } from 'react';
import { BIRDS } from '@/data/birds';
import { ScenarioOption, TRAIL_SCENARIOS } from '@/data/scenarios';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  MapPin,
  MessageCircleQuestion,
  Snowflake,
  Sparkles,
  ThumbsUp,
  TriangleAlert,
} from 'lucide-react';

interface TrailHostGameProps {
  completedIds: string[];
  onScenarioMastered: (scenarioId: string, birdId: string, firstTry: boolean) => void;
}

function deterministicShuffle(options: ScenarioOption[], seedKey: string): ScenarioOption[] {
  // Stable shuffle per scenario so SSR/hydration stays clean and winning slot varies across stops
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
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Tour Stop Route Progress Strip */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <MessageCircleQuestion className="w-4 h-4 text-amber-400" />
              Trail Host Simulator · Real Guest Questions on Tour
            </h2>
            <p className="text-xs text-slate-400">
              Skip dry textbook facts and bust wildlife myths—pick the response that turns a cold tour stop into magic.
            </p>
          </div>
          <span className="px-3 py-1 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
            {completedIds.length} / {TRAIL_SCENARIOS.length} Stops Mastered
          </span>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {TRAIL_SCENARIOS.map((s, idx) => {
            const done = completedIds.includes(s.id);
            const active = idx === activeIdx;
            return (
              <button
                key={s.id}
                onClick={() => goToStop(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 border transition flex items-center gap-1.5 cursor-pointer ${
                  active
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                    : done
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25'
                    : 'bg-slate-950/60 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                {done && <CheckCircle2 className="w-3.5 h-3.5" />}
                Stop {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scenario Card */}
      <div className="bg-slate-900/85 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        {/* Top Banner with Bird Sighting Context */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-slate-800">
          <div className="md:col-span-4 relative min-h-[200px] bg-slate-950">
            <img
              src={bird.image}
              alt={bird.commonName}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <span className="px-2.5 py-1 rounded-lg bg-slate-950/85 border border-slate-700 text-xs font-semibold text-teal-200 backdrop-blur-md">
                Sighting: {bird.commonName}
              </span>
            </div>
          </div>

          <div className="md:col-span-8 p-5 sm:p-6 flex flex-col justify-center space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-500/15 border border-teal-400/30 text-teal-200 font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                {scenario.tourStop}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/15 border border-sky-400/30 text-sky-200">
                <Snowflake className="w-3.5 h-3.5" />
                {scenario.weatherMood}
              </span>
            </div>

            <div className="bg-slate-950/75 border border-amber-400/30 rounded-2xl p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-1">
                Guest Moment on Tour
              </div>
              <p className="text-slate-100 text-sm sm:text-base leading-relaxed font-medium">
                {scenario.guestPrompt}
              </p>
            </div>
          </div>
        </div>

        {/* Guide Response Choices */}
        <div className="p-5 sm:p-7 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            How do you respond as the lead Yellowstone guide?
          </div>

          <div className="space-y-3">
            {shuffledOptions.map((opt, idx) => {
              const isSelected = selectedOptionId === opt.id;
              let borderStyle =
                'bg-slate-950/65 border-slate-800 hover:border-amber-400/60 text-slate-100';

              if (isSelected) {
                if (opt.rating === 'master-host') {
                  borderStyle =
                    'bg-emerald-500/15 border-emerald-400 text-white ring-1 ring-emerald-400/40';
                } else if (opt.rating === 'close-but-dry') {
                  borderStyle = 'bg-amber-500/15 border-amber-400 text-amber-50';
                } else {
                  borderStyle = 'bg-rose-500/15 border-rose-400 text-rose-50';
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt)}
                  className={`w-full text-left p-4 rounded-2xl border transition flex items-start gap-3.5 cursor-pointer ${borderStyle}`}
                >
                  <span className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm leading-relaxed">{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Coaching Feedback Panel */}
          {selectedOption && (
            <div
              className={`rounded-2xl p-4 sm:p-5 border space-y-3 ${
                selectedOption.rating === 'master-host'
                  ? 'bg-emerald-500/10 border-emerald-400/40'
                  : selectedOption.rating === 'close-but-dry'
                  ? 'bg-amber-500/10 border-amber-400/40'
                  : 'bg-rose-500/10 border-rose-400/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                  {selectedOption.rating === 'master-host' && (
                    <span className="inline-flex items-center gap-1.5 text-emerald-300">
                      <ThumbsUp className="w-4 h-4" />
                      Master Yellowstone Host Response! {!triedWrongThisStop ? '(+60 XP)' : '(+35 XP)'}
                    </span>
                  )}
                  {selectedOption.rating === 'close-but-dry' && (
                    <span className="inline-flex items-center gap-1.5 text-amber-300">
                      <Sparkles className="w-4 h-4" />
                      Accurate, But Too "Chemistry Class" — Try Another Option!
                    </span>
                  )}
                  {selectedOption.rating === 'common-myth' && (
                    <span className="inline-flex items-center gap-1.5 text-rose-300">
                      <TriangleAlert className="w-4 h-4" />
                      Careful — Tour Myth Alert! Pick Another Line
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed">{selectedOption.feedback}</p>

              {masteredNow && (
                <div className="pt-2 border-t border-emerald-400/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2 text-xs text-emerald-200">
                    <Award className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>
                      <strong>Pocket Takeaway:</strong> {scenario.pocketTakeaway}
                    </span>
                  </div>

                  <button
                    onClick={() => goToStop((activeIdx + 1) % TRAIL_SCENARIOS.length)}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs shrink-0 transition cursor-pointer"
                  >
                    Next Tour Stop
                    <ChevronRight className="w-4 h-4" />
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
