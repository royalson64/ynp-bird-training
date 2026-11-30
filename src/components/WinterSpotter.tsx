'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { BIRDS, BirdSpecies } from '@/data/birds';
import { GuideProgress, pickWeightedBirds } from '@/lib/progress';
import {
  Award,
  CheckCircle2,
  Eye,
  Flame,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';

interface WinterSpotterProps {
  progress: GuideProgress;
  onAnswer: (birdId: string, isCorrect: boolean, streak: number, usedHint: boolean) => void;
}

type QuestionType = 'photo-to-name' | 'lore-to-photo';

interface SpotterRoundQuestion {
  target: BirdSpecies;
  choices: BirdSpecies[];
  type: QuestionType;
}

const ROUND_LENGTH = 8;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildRoundQuestions(progress: GuideProgress): SpotterRoundQuestion[] {
  const targets = pickWeightedBirds(progress, ROUND_LENGTH, true);
  return targets.map((target, idx) => {
    // Prefer plausible distractors from same season/habitat first
    const otherBirds = BIRDS.filter((b) => b.id !== target.id);
    const sameCorridor = otherBirds.filter((b) =>
      b.corridors.some((c) => target.corridors.includes(c))
    );
    const distractorPool =
      sameCorridor.length >= 4 ? shuffleArray(sameCorridor) : shuffleArray(otherBirds);
    const distractors = distractorPool.slice(0, 3);
    // Mix visual ID rounds with lore-to-photo rounds so it never feels repetitive!
    const type: QuestionType = idx % 3 === 2 ? 'lore-to-photo' : 'photo-to-name';
    return {
      target,
      choices: shuffleArray([target, ...distractors]),
      type,
    };
  });
}

export default function WinterSpotter({ progress, onAnswer }: WinterSpotterProps) {
  const [questions, setQuestions] = useState<SpotterRoundQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [usedHint, setUsedHint] = useState(false);
  const [streak, setStreak] = useState(0);
  const [roundScore, setRoundScore] = useState(0);
  const [roundXp, setRoundXp] = useState(0);
  const [finished, setFinished] = useState(false);

  const startNewRound = useCallback(() => {
    setQuestions(buildRoundQuestions(progress));
    setQIndex(0);
    setSelectedId(null);
    setUsedHint(false);
    setRoundScore(0);
    setRoundXp(0);
    setFinished(false);
  }, [progress]);

  useEffect(() => {
    if (questions.length === 0) {
      setQuestions(buildRoundQuestions(progress));
    }
  }, [questions.length, progress]);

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
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-10 text-center text-slate-300">
        Warming up binoculars...
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((roundScore / questions.length) * 100);
    return (
      <div className="bg-slate-900/85 border border-slate-800 rounded-3xl p-7 sm:p-10 max-w-2xl mx-auto text-center space-y-6 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center mx-auto">
          <Trophy className="w-8 h-8" />
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-300">
            Patrol Run Complete
          </p>
          <h2 className="text-3xl font-bold text-white">
            {roundScore} / {questions.length} Sightings Nailed ({pct}%)
          </h2>
          <p className="text-sm text-slate-300">
            {pct >= 85
              ? 'Sharp eyes! You’re ready to call out wildlife through thick Madison River steam.'
              : 'Every miss automatically boosts that species in your next patrol via spaced repetition!'}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
          <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
            <div className="text-xs text-slate-400">XP Earned</div>
            <div className="text-xl font-bold text-amber-300">+{roundXp}</div>
          </div>
          <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
            <div className="text-xs text-slate-400">Current Streak</div>
            <div className="text-xl font-bold text-orange-300">{streak}</div>
          </div>
          <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-3.5">
            <div className="text-xs text-slate-400">Best Streak</div>
            <div className="text-xl font-bold text-teal-300">{progress.bestStreak}</div>
          </div>
        </div>

        <button
          onClick={startNewRound}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 text-slate-950 font-bold text-sm shadow-lg shadow-teal-500/20 transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Launch Next 8-Sighting Patrol
        </button>
      </div>
    );
  }

  const isAnswered = selectedId !== null;
  const isCorrect = selectedId === current.target.id;

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Round HUD Bar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-slate-200">
            Sighting {qIndex + 1} / {questions.length}
          </span>
          <span className="text-xs text-slate-400 hidden sm:inline">
            Smart Spaced Repetition prioritizes unseen & missed winter birds
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-orange-500/15 border border-orange-400/30 text-orange-300 text-xs font-bold">
            <Flame className="w-4 h-4 fill-orange-400 text-orange-400" />
            Streak: {streak}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
            <Zap className="w-3.5 h-3.5" />+{roundXp} XP
          </div>
        </div>
      </div>

      {/* Main Challenge Card */}
      <div className="bg-slate-900/85 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        {current.type === 'photo-to-name' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Mystery Sighting Photo */}
            <div className="lg:col-span-6 relative bg-slate-950 min-h-[290px] sm:min-h-[360px]">
              <img
                src={current.target.image}
                alt="Mystery Yellowstone Bird Sighting"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30" />

              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/80 text-teal-200 border border-teal-400/30 backdrop-blur-md">
                  Spotter Challenge · Visual ID
                </span>
                {!isAnswered && !usedHint && (
                  <button
                    onClick={() => setUsedHint(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-400 text-slate-950 shadow cursor-pointer hover:bg-amber-300 transition"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    Binocular Hint
                  </button>
                )}
              </div>

              {usedHint && (
                <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-slate-950/90 border border-amber-400/40 rounded-2xl p-3.5 backdrop-blur-md space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    Field Clue ({current.target.corridors[0]})
                  </div>
                  <p className="text-xs text-slate-200">{current.target.quickIdMarks[0]}</p>
                </div>
              )}
            </div>

            {/* Choices Column */}
            <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  A guest points from their sled—what bird are you looking at?
                </div>
                <div className="space-y-2.5">
                  {current.choices.map((choice) => {
                    const isPicked = selectedId === choice.id;
                    const isRightOption = choice.id === current.target.id;

                    let btnClass =
                      'bg-slate-950/70 border-slate-800 hover:border-teal-400/60 text-slate-100';
                    if (isAnswered) {
                      if (isRightOption) {
                        btnClass =
                          'bg-emerald-500/20 border-emerald-400 text-emerald-100 ring-1 ring-emerald-400/40';
                      } else if (isPicked) {
                        btnClass = 'bg-rose-500/20 border-rose-400 text-rose-100';
                      } else {
                        btnClass = 'bg-slate-950/40 border-slate-800/50 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={choice.id}
                        disabled={isAnswered}
                        onClick={() => handleChoice(choice.id)}
                        className={`w-full text-left p-3.5 rounded-2xl border transition flex items-center justify-between gap-3 ${
                          !isAnswered ? 'cursor-pointer' : 'cursor-default'
                        } ${btnClass}`}
                      >
                        <div>
                          <div className="font-bold text-sm sm:text-base">{choice.commonName}</div>
                          <div className="text-xs opacity-75">“{choice.nickname}”</div>
                        </div>
                        {isAnswered && isRightOption && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        )}
                        {isAnswered && isPicked && !isRightOption && (
                          <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {isAnswered && (
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div
                    className={`rounded-2xl p-3.5 border ${
                      isCorrect
                        ? 'bg-emerald-500/10 border-emerald-400/30'
                        : 'bg-amber-500/10 border-amber-400/30'
                    }`}
                  >
                    <div className="text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5 text-amber-300">
                      <Sparkles className="w-3.5 h-3.5" />
                      {isCorrect ? 'Nailed It! Host Talking Point:' : `It’s a ${current.target.commonName}!`}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {current.target.guestHook}
                    </p>
                  </div>
                  <button
                    onClick={handleNext}
                    className="w-full py-3 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-sm transition cursor-pointer"
                  >
                    {qIndex + 1 >= questions.length ? 'See Patrol Results →' : 'Next Sighting →'}
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Lore-to-Photo Challenge: Read the NW Wyoming secret, click the matching bird photo! */
          <div className="p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/20 text-amber-200 border border-amber-400/30">
                Reverse Challenge · Match the Yellowstone Lore to the Bird!
              </span>
              {!isAnswered && !usedHint && (
                <button
                  onClick={() => setUsedHint(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-amber-300 border border-amber-400/30 cursor-pointer hover:bg-slate-700"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  Field Mark Hint
                </button>
              )}
            </div>

            <div className="bg-slate-950/75 border border-slate-800 rounded-2xl p-5 space-y-2">
              <div className="text-xs uppercase tracking-wider text-teal-300 font-bold">
                Which Yellowstone bird matches this local secret?
              </div>
              <p className="text-base sm:text-lg text-white font-medium leading-relaxed">
                {current.target.nwWyomingSecret.replaceAll(
                  current.target.commonName,
                  'this Yellowstone bird'
                )}
              </p>
              {usedHint && (
                <p className="text-xs text-amber-300 pt-1">
                  Hint: {current.target.quickIdMarks[0]}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              {current.choices.map((choice) => {
                const isPicked = selectedId === choice.id;
                const isRightOption = choice.id === current.target.id;

                let cardStyle = 'border-slate-800 hover:border-teal-400/60 bg-slate-950/70';
                if (isAnswered) {
                  if (isRightOption) {
                    cardStyle = 'border-emerald-400 ring-2 ring-emerald-400/40 bg-emerald-950/30';
                  } else if (isPicked) {
                    cardStyle = 'border-rose-400 ring-2 ring-rose-400/40 bg-rose-950/30';
                  } else {
                    cardStyle = 'border-slate-800/50 opacity-50 bg-slate-950/40';
                  }
                }

                return (
                  <button
                    key={choice.id}
                    disabled={isAnswered}
                    onClick={() => handleChoice(choice.id)}
                    className={`group rounded-2xl overflow-hidden border text-left transition ${
                      !isAnswered ? 'cursor-pointer' : 'cursor-default'
                    } ${cardStyle}`}
                  >
                    <div className="relative h-36 w-full bg-slate-950 overflow-hidden">
                      <img
                        src={choice.image}
                        alt={choice.commonName}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                    <div className="p-3 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-white">
                          {choice.commonName}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {choice.funFactBadge}
                        </div>
                      </div>
                      {isAnswered && isRightOption && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {isAnswered && isPicked && !isRightOption && (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-2 text-sm text-slate-200">
                  <Award className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    <strong>{current.target.commonName}:</strong> {current.target.lookalikeTip}
                  </span>
                </div>
                <button
                  onClick={handleNext}
                  className="px-6 py-3 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-sm shrink-0 transition cursor-pointer"
                >
                  {qIndex + 1 >= questions.length ? 'See Patrol Results →' : 'Next Sighting →'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
