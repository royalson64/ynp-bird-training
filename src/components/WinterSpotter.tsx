'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ABUNDANCE_GROUPS, AbundanceGroup, BIRDS, BirdSpecies } from '@/data/birds';
import { GuideProgress, pickWeightedBirds } from '@/lib/progress';
import { buildSpotterClue, getTaxonBucket, SpotterCluePayload } from '@/lib/spotter-clues';
import BirdSoundButton from '@/components/BirdSoundButton';
import BirdPhoto from '@/components/BirdPhoto';

interface WinterSpotterProps {
  progress: GuideProgress;
  onAnswer: (birdId: string, isCorrect: boolean, streak: number, usedHint: boolean) => void;
}

type QuestionType = 'photo-to-name' | 'lore-to-photo';

interface SpotterRoundQuestion {
  target: BirdSpecies;
  choices: BirdSpecies[];
  type: QuestionType;
  clue?: SpotterCluePayload;
}

const ROUND_LENGTH = 8;
const SESSION_HISTORY_KEY = 'ynp-spotter-history-v1';

interface SpotterSessionHistory {
  recentBirdIds: string[];
  recentClueBirdIds: string[];
  clueVariantByBird: Record<string, number>;
}

function loadSessionHistory(): SpotterSessionHistory {
  try {
    const raw = window.sessionStorage.getItem(SESSION_HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SpotterSessionHistory>;
      return {
        recentBirdIds: Array.isArray(parsed.recentBirdIds) ? parsed.recentBirdIds : [],
        recentClueBirdIds: Array.isArray(parsed.recentClueBirdIds) ? parsed.recentClueBirdIds : [],
        clueVariantByBird: parsed.clueVariantByBird ?? {},
      };
    }
  } catch {
    // ignore storage errors
  }
  return { recentBirdIds: [], recentClueBirdIds: [], clueVariantByBird: {} };
}

function saveSessionHistory(hist: SpotterSessionHistory) {
  try {
    window.sessionStorage.setItem(SESSION_HISTORY_KEY, JSON.stringify(hist));
  } catch {
    // ignore storage errors
  }
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickPlausibleDistractors(
  target: BirdSpecies,
  poolBirds: BirdSpecies[],
  count: number
): BirdSpecies[] {
  const targetBucket = getTaxonBucket(target);
  const others = poolBirds.filter((b) => b.id !== target.id);

  // 1. Prioritize lookalikes in the same taxonomic/visual group (e.g. 4 corvids, 4 ducks, 4 woodpeckers)
  const sameBucketInPool = shuffleArray(
    others.filter((b) => getTaxonBucket(b) === targetBucket)
  );
  if (sameBucketInPool.length >= count) {
    return sameBucketInPool.slice(0, count);
  }

  // 2. Supplement from same taxonomic group across all winter birds if needed so family never leaks
  const chosenIds = new Set<string>([target.id, ...sameBucketInPool.map((b) => b.id)]);
  const sameBucketGlobal = shuffleArray(
    BIRDS.filter((b) => !chosenIds.has(b.id) && getTaxonBucket(b) === targetBucket)
  );

  const combined = [...sameBucketInPool, ...sameBucketGlobal];
  if (combined.length >= count) {
    return combined.slice(0, count);
  }

  // 3. Final fallback: corridor peers from pool
  for (const b of combined) chosenIds.add(b.id);
  const sameCorridor = shuffleArray(
    others.filter(
      (b) => !chosenIds.has(b.id) && b.corridors.some((c) => target.corridors.includes(c))
    )
  );
  const fallback = shuffleArray(others.filter((b) => !chosenIds.has(b.id)));
  return [...combined, ...sameCorridor, ...fallback].slice(0, count);
}

const CLUE_SLOT_PATTERNS: [number, number][] = [
  [1, 5],
  [2, 5],
  [2, 6],
  [1, 6],
];

function buildRoundQuestions(
  progress: GuideProgress,
  poolFilter: AbundanceGroup | 'ALL',
  history: SpotterSessionHistory
): { questions: SpotterRoundQuestion[]; updatedHistory: SpotterSessionHistory } {
  const excludeSet = new Set(history.recentBirdIds.slice(-12));
  const targets = pickWeightedBirds(progress, ROUND_LENGTH, poolFilter, excludeSet);
  const poolBirds =
    poolFilter === 'ALL' ? BIRDS : BIRDS.filter((b) => b.abundance === poolFilter);

  // Pick 2 non-adjacent clue slots (never 0 or 7, so clue questions can never appear back-to-back across rounds)
  const [slotA, slotB] =
    CLUE_SLOT_PATTERNS[Math.floor(Math.random() * CLUE_SLOT_PATTERNS.length)];
  const clueSlots = new Set<number>([slotA, slotB]);

  // Ensure birds that recently had a clue question aren't placed in clue slots if avoidable
  const recentClueSet = new Set(history.recentClueBirdIds.slice(-10));
  const arrangedTargets = [...targets];
  for (const slot of [slotA, slotB]) {
    if (arrangedTargets[slot] && recentClueSet.has(arrangedTargets[slot].id)) {
      const swapIdx = arrangedTargets.findIndex(
        (b, i) => !clueSlots.has(i) && !recentClueSet.has(b.id)
      );
      if (swapIdx !== -1) {
        [arrangedTargets[slot], arrangedTargets[swapIdx]] = [
          arrangedTargets[swapIdx],
          arrangedTargets[slot],
        ];
      }
    }
  }

  const nextClueVariants = { ...history.clueVariantByBird };
  const newClueBirdIds: string[] = [];

  const questions = arrangedTargets.map((target, idx) => {
    const distractors = pickPlausibleDistractors(target, poolBirds, 3);
    const isClueRound = clueSlots.has(idx);
    const type: QuestionType = isClueRound ? 'lore-to-photo' : 'photo-to-name';

    let clue: SpotterCluePayload | undefined;
    if (isClueRound) {
      const prevVariant = nextClueVariants[target.id] ?? Math.floor(Math.random() * 3);
      clue = buildSpotterClue(target, BIRDS, prevVariant);
      nextClueVariants[target.id] = prevVariant + 1;
      newClueBirdIds.push(target.id);
    }

    return {
      target,
      choices: shuffleArray([target, ...distractors]),
      type,
      clue,
    };
  });

  const updatedHistory: SpotterSessionHistory = {
    recentBirdIds: [...history.recentBirdIds, ...arrangedTargets.map((b) => b.id)].slice(-16),
    recentClueBirdIds: [...history.recentClueBirdIds, ...newClueBirdIds].slice(-14),
    clueVariantByBird: nextClueVariants,
  };

  return { questions, updatedHistory };
}

export default function WinterSpotter({ progress, onAnswer }: WinterSpotterProps) {
  const [poolFilter, setPoolFilter] = useState<AbundanceGroup | 'ALL'>('common');
  const [questions, setQuestions] = useState<SpotterRoundQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [usedHint, setUsedHint] = useState(false);
  const [streak, setStreak] = useState(0);
  const [roundScore, setRoundScore] = useState(0);
  const [roundXp, setRoundXp] = useState(0);
  const [finished, setFinished] = useState(false);

  const initializedRef = useRef(false);
  const historyRef = useRef<SpotterSessionHistory>({
    recentBirdIds: [],
    recentClueBirdIds: [],
    clueVariantByBird: {},
  });

  const startNewRound = (nextFilter: AbundanceGroup | 'ALL' = poolFilter) => {
    const { questions: nextQs, updatedHistory } = buildRoundQuestions(
      progress,
      nextFilter,
      historyRef.current
    );
    historyRef.current = updatedHistory;
    saveSessionHistory(updatedHistory);

    setQuestions(nextQs);
    setQIndex(0);
    setSelectedId(null);
    setUsedHint(false);
    setRoundScore(0);
    setRoundXp(0);
    setFinished(false);
  };

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    const savedHist = loadSessionHistory();
    historyRef.current = savedHist;
    const { questions: initialQs, updatedHistory } = buildRoundQuestions(
      progress,
      poolFilter,
      savedHist
    );
    historyRef.current = updatedHistory;
    saveSessionHistory(updatedHistory);
    setQuestions(initialQs);
  }, [progress, poolFilter]);

  const handlePoolChange = (next: AbundanceGroup | 'ALL') => {
    setPoolFilter(next);
    startNewRound(next);
  };

  const current = questions[qIndex];

  const handleChoice = (choiceId: string) => {
    if (!current || selectedId !== null) return;
    setSelectedId(choiceId);
    const isCorrect = choiceId === current.target.id;
    const nextStreak = isCorrect ? streak + 1 : 0;
    setStreak(nextStreak);

    const streakBonus = isCorrect ? Math.min(nextStreak * 5, 25) : 0;
    const baseXp = isCorrect ? (usedHint ? 20 : 35) : 5;
    setRoundXp((prev) => prev + baseXp + streakBonus);
    if (isCorrect) setRoundScore((prev) => prev + 1);

    onAnswer(current.target.id, isCorrect, nextStreak, usedHint);
  };

  const handleNext = () => {
    if (qIndex + 1 >= questions.length) {
      setFinished(true);
    } else {
      setQIndex((prev) => prev + 1);
      setSelectedId(null);
      setUsedHint(false);
    }
  };

  if (!current) {
    return (
      <div className="genesis-panel p-10 text-center theme-accent uppercase tracking-widest">
        Loading patrol stage...
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((roundScore / questions.length) * 100);
    return (
      <div className="genesis-panel p-7 sm:p-10 max-w-2xl mx-auto text-center space-y-6">
        <div className="text-xs font-black uppercase tracking-[0.22em] theme-accent">
          Patrol Complete
        </div>
        <h2 className="text-3xl sm:text-4xl font-black italic uppercase tracking-wider genesis-chrome-title">
          {roundScore} / {questions.length} Sightings ({pct}%)
        </h2>
        <p className="text-sm theme-secondary genesis-body-font">
          {pct >= 85
            ? 'Sharp eyes! Ready for the next abundance tier?'
            : 'Missed birds automatically appear more often in future patrols.'}
        </p>

        <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
          <div className="genesis-subpanel p-3">
            <div className="text-[10px] uppercase theme-secondary">XP Gained</div>
            <div className="text-xl font-black theme-highlight">+{roundXp}</div>
          </div>
          <div className="genesis-subpanel p-3">
            <div className="text-[10px] uppercase theme-secondary">Streak</div>
            <div className="text-xl font-black text-orange-300">{streak}</div>
          </div>
          <div className="genesis-subpanel p-3">
            <div className="text-[10px] uppercase theme-secondary">Best</div>
            <div className="text-xl font-black theme-accent">{progress.bestStreak}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <select
            aria-label="Quiz abundance group"
            value={poolFilter}
            onChange={(e) => handlePoolChange(e.target.value as AbundanceGroup | 'ALL')}
            className="genesis-select px-3 py-3 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            {ABUNDANCE_GROUPS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label} ({g.count})
              </option>
            ))}
            <option value="ALL">All Winter Birds ({BIRDS.length})</option>
          </select>

          <button
            onClick={() => startNewRound(poolFilter)}
            className="genesis-btn app-btn-active px-6 py-3 text-sm font-black uppercase tracking-[0.14em] cursor-pointer"
          >
            <span className="retro-glyph">► </span>Play Next 8-Bird Stage
          </button>
        </div>
      </div>
    );
  }

  const isAnswered = selectedId !== null;
  const isCorrect = selectedId === current.target.id;

  return (
    <div className="space-y-5">
      {/* Stage Status & Abundance Pool Picker Strip */}
      <div className="genesis-panel px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-black uppercase tracking-[0.16em] theme-accent">
            Sighting {String(qIndex + 1).padStart(2, '0')} /{' '}
            {String(questions.length).padStart(2, '0')}
          </span>

          <label className="inline-flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider theme-secondary">
              Pool:
            </span>
            <select
              value={poolFilter}
              onChange={(e) => handlePoolChange(e.target.value as AbundanceGroup | 'ALL')}
              className="genesis-select px-2.5 py-1 text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              {ABUNDANCE_GROUPS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label} ({g.count})
                </option>
              ))}
              <option value="ALL">All Winter ({BIRDS.length})</option>
            </select>
          </label>
        </div>

        <div className="flex items-center gap-3 font-black uppercase">
          <span className="genesis-subpanel px-2.5 py-1 text-orange-300">Streak x{streak}</span>
          <span className="genesis-subpanel px-2.5 py-1 theme-highlight">+{roundXp} XP</span>
        </div>
      </div>

      {/* Main Challenge Card */}
      <div className="genesis-panel overflow-hidden">
        {current.type === 'photo-to-name' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Photo Frame */}
            <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r app-divider bg-black/20 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-black uppercase tracking-wider theme-highlight">
                  Identify This Park Bird
                </span>
                {!isAnswered && !usedHint && (
                  <button
                    onClick={() => setUsedHint(true)}
                    className="genesis-btn app-btn-idle px-2.5 py-1 text-[11px] font-bold uppercase theme-highlight cursor-pointer"
                  >
                    Hint
                  </button>
                )}
              </div>

              <BirdPhoto
                src={current.target.image}
                alt="Mystery Yellowstone Bird"
                className="aspect-[4/3] w-full app-frame"
              />

              <BirdSoundButton
                birdId={current.target.id}
                scientificName={current.target.scientificName}
                label={isAnswered ? 'Hear Bird Call' : 'Listen for Audio Clue'}
                showCredit={isAnswered}
              />

              {usedHint && (
                <div className="genesis-subpanel p-3 text-xs genesis-body-font text-slate-100">
                  <strong className="uppercase theme-highlight">Clue: </strong>
                  {current.target.quickIdMarks[0]}
                </div>
              )}
            </div>

            {/* Answer Buttons (Bird Names Only — No Nicknames) */}
            <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                {current.choices.map((choice, idx) => {
                  const isPicked = selectedId === choice.id;
                  const isRightOption = choice.id === current.target.id;

                  let btnStyle = 'app-btn-idle';
                  if (isAnswered) {
                    if (isRightOption) {
                      btnStyle = 'bg-emerald-800/80 border border-emerald-400 text-white';
                    } else if (isPicked) {
                      btnStyle = 'bg-rose-900/80 border border-rose-400 text-rose-100';
                    } else {
                      btnStyle = 'bg-black/30 border border-white/5 text-slate-500 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={choice.id}
                      disabled={isAnswered}
                      onClick={() => handleChoice(choice.id)}
                      className={`genesis-btn w-full text-left px-4 py-3.5 transition flex items-center justify-between gap-3 ${
                        !isAnswered ? 'cursor-pointer' : 'cursor-default'
                      } ${btnStyle}`}
                    >
                      <div className="text-sm font-black uppercase tracking-wider">
                        <span className="theme-highlight mr-2">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {choice.commonName}
                      </div>
                      {isAnswered && isRightOption && (
                        <span className="text-xs font-black text-emerald-300">✓</span>
                      )}
                      {isAnswered && isPicked && !isRightOption && (
                        <span className="text-xs font-black text-rose-300">✕</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="space-y-3 pt-3 border-t app-divider">
                  <div className="genesis-subpanel p-3.5">
                    <div className="text-[11px] font-black uppercase tracking-wider theme-highlight mb-1">
                      <span className="retro-glyph">► </span>
                      {isCorrect
                        ? 'Correct! Host Talking Point:'
                        : `Answer: ${current.target.commonName}`}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-100 leading-relaxed genesis-body-font">
                      {current.target.guestHook}
                    </p>
                  </div>

                  <button
                    onClick={handleNext}
                    className="genesis-btn app-btn-active w-full py-3 text-xs sm:text-sm font-black uppercase tracking-[0.14em] cursor-pointer"
                  >
                    <span className="retro-glyph">► </span>
                    {qIndex + 1 >= questions.length ? 'See Results' : 'Next Sighting'}
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Clue-to-Photo Round (Zero Name Leaks + Same-Family Distractors) */
          <div className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-[0.14em] theme-highlight">
                <span className="retro-glyph">► </span>
                {current.clue?.heading ?? 'Match the Park Lore to the Bird'}
              </span>
              <div className="flex items-center gap-2">
                <BirdSoundButton
                  birdId={current.target.id}
                  scientificName={current.target.scientificName}
                  compact
                  showCredit={isAnswered}
                />
                {!isAnswered && !usedHint && (
                  <button
                    onClick={() => setUsedHint(true)}
                    className="genesis-btn app-btn-idle px-2.5 py-1 text-[11px] font-bold uppercase theme-highlight cursor-pointer"
                  >
                    Hint
                  </button>
                )}
              </div>
            </div>

            <div className="genesis-subpanel p-4 space-y-2">
              <p className="text-sm sm:text-base text-white leading-relaxed genesis-body-font">
                {current.clue?.clueText}
              </p>
              {usedHint && (
                <p className="text-xs theme-highlight genesis-body-font pt-1">
                  <strong>Clue:</strong> {current.target.quickIdMarks[0]}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {current.choices.map((choice) => {
                const isPicked = selectedId === choice.id;
                const isRightOption = choice.id === current.target.id;

                let cardStyle = 'app-btn-idle';
                if (isAnswered) {
                  if (isRightOption) {
                    cardStyle = 'border border-emerald-400 bg-emerald-900/50 text-white';
                  } else if (isPicked) {
                    cardStyle = 'border border-rose-400 bg-rose-950/60 text-white';
                  } else {
                    cardStyle = 'border border-white/5 opacity-45 bg-black/30';
                  }
                }

                return (
                  <button
                    key={choice.id}
                    disabled={isAnswered}
                    onClick={() => handleChoice(choice.id)}
                    className={`genesis-btn text-left overflow-hidden transition ${
                      !isAnswered ? 'cursor-pointer' : 'cursor-default'
                    } ${cardStyle}`}
                  >
                    <BirdPhoto
                      src={choice.image}
                      alt={choice.commonName}
                      className="aspect-[4/3] w-full"
                    />
                    <div className="p-2.5">
                      <div className="text-xs font-black uppercase tracking-wide text-white truncate">
                        {choice.commonName}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="pt-3 border-t app-divider flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-slate-200 genesis-body-font">
                  <strong className="theme-highlight uppercase">
                    {current.target.commonName}:{' '}
                  </strong>
                  {current.target.lookalikeTip}
                </p>
                <button
                  onClick={handleNext}
                  className="genesis-btn app-btn-active px-5 py-2.5 text-xs font-black uppercase tracking-wider shrink-0 cursor-pointer"
                >
                  <span className="retro-glyph">► </span>
                  {qIndex + 1 >= questions.length ? 'See Results' : 'Next Sighting'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
