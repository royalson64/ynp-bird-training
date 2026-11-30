'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { BIRDS, BirdSpecies } from '@/data/birds';
import { GuideProgress, pickWeightedBirds } from '@/lib/progress';
import BirdSoundButton from '@/components/BirdSoundButton';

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
    const otherBirds = BIRDS.filter((b) => b.id !== target.id);
    const sameCorridor = otherBirds.filter((b) =>
      b.corridors.some((c) => target.corridors.includes(c))
    );
    const distractorPool =
      sameCorridor.length >= 4 ? shuffleArray(sameCorridor) : shuffleArray(otherBirds);
    const distractors = distractorPool.slice(0, 3);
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
      <div className="genesis-panel p-10 text-center text-cyan-300 uppercase tracking-widest">
        LOADING PATROL STAGE...
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((roundScore / questions.length) * 100);
    return (
      <div className="genesis-panel p-7 sm:p-10 max-w-2xl mx-auto text-center space-y-6">
        <div className="text-xs font-black uppercase tracking-[0.25em] text-cyan-300">
          STAGE CLEAR · PATROL COMPLETE
        </div>
        <h2 className="text-3xl sm:text-4xl font-black italic uppercase tracking-wider genesis-chrome-title">
          {roundScore} / {questions.length} SIGHTINGS ({pct}%)
        </h2>
        <p className="text-sm text-blue-200 genesis-body-font">
          {pct >= 85
            ? 'S-Rank eagle eyes! You are ready to spot wildlife through thick river steam.'
            : 'Missed birds automatically appear more often in your next patrol.'}
        </p>

        <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
          <div className="genesis-subpanel p-3">
            <div className="text-[10px] uppercase text-blue-300">XP GAINED</div>
            <div className="text-xl font-black text-yellow-300">+{roundXp}</div>
          </div>
          <div className="genesis-subpanel p-3">
            <div className="text-[10px] uppercase text-blue-300">STREAK</div>
            <div className="text-xl font-black text-orange-300">{streak}</div>
          </div>
          <div className="genesis-subpanel p-3">
            <div className="text-[10px] uppercase text-blue-300">BEST</div>
            <div className="text-xl font-black text-cyan-300">{progress.bestStreak}</div>
          </div>
        </div>

        <button
          onClick={startNewRound}
          className="genesis-btn px-6 py-3 bg-blue-700 hover:bg-blue-600 border-2 border-yellow-300 text-sm font-black uppercase tracking-[0.18em] text-white cursor-pointer"
        >
          ► PLAY NEXT 8-BIRD STAGE
        </button>
      </div>
    );
  }

  const isAnswered = selectedId !== null;
  const isCorrect = selectedId === current.target.id;

  return (
    <div className="space-y-5">
      {/* Stage Status Strip */}
      <div className="genesis-panel px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="font-black uppercase tracking-[0.18em] text-cyan-300">
          STAGE {String(qIndex + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}
          <span className="hidden sm:inline text-blue-300 ml-3 font-normal">
            {current.type === 'photo-to-name' ? '· VISUAL ID' : '· LORE MATCH'}
          </span>
        </div>

        <div className="flex items-center gap-3 font-black uppercase">
          <span className="px-2.5 py-1 bg-[#05081c] border border-orange-400/60 text-orange-300">
            STREAK x{streak}
          </span>
          <span className="px-2.5 py-1 bg-[#05081c] border border-yellow-400/60 text-yellow-300">
            +{roundXp} XP
          </span>
        </div>
      </div>

      {/* Main Arcade Challenge Box */}
      <div className="genesis-panel overflow-hidden">
        {current.type === 'photo-to-name' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Photo Frame */}
            <div className="lg:col-span-6 p-5 border-b-2 lg:border-b-0 lg:border-r-2 border-blue-800/80 bg-[#060a22]/70 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-black uppercase tracking-wider text-yellow-300">
                  IDENTIFY THIS PARK BIRD
                </span>
                {!isAnswered && !usedHint && (
                  <button
                    onClick={() => setUsedHint(true)}
                    className="genesis-btn px-2.5 py-1 bg-slate-900 border border-yellow-300 text-[11px] font-bold uppercase text-yellow-300 cursor-pointer"
                  >
                    [HINT]
                  </button>
                )}
              </div>

              <div className="aspect-[4/3] w-full bg-slate-950 border-2 border-blue-500 overflow-hidden">
                <img
                  src={current.target.image}
                  alt="Mystery Yellowstone Bird"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <BirdSoundButton
                birdId={current.target.id}
                scientificName={current.target.scientificName}
                label={isAnswered ? 'HEAR BIRD CALL' : 'LISTEN FOR AUDIO CLUE'}
                showCredit={isAnswered}
              />

              {usedHint && (
                <div className="genesis-subpanel border-yellow-400/70 p-3 text-xs genesis-body-font text-yellow-100">
                  <strong className="font-mono uppercase text-yellow-300">CLUE: </strong>
                  {current.target.quickIdMarks[0]}
                </div>
              )}
            </div>

            {/* Answer Buttons */}
            <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                {current.choices.map((choice, idx) => {
                  const isPicked = selectedId === choice.id;
                  const isRightOption = choice.id === current.target.id;

                  let btnStyle =
                    'bg-slate-900/90 border-blue-700 hover:border-yellow-300 text-white';
                  if (isAnswered) {
                    if (isRightOption) {
                      btnStyle = 'bg-emerald-800/80 border-yellow-300 text-white';
                    } else if (isPicked) {
                      btnStyle = 'bg-rose-900/80 border-rose-400 text-rose-100';
                    } else {
                      btnStyle = 'bg-slate-950/60 border-blue-950 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={choice.id}
                      disabled={isAnswered}
                      onClick={() => handleChoice(choice.id)}
                      className={`genesis-btn w-full text-left px-4 py-3 border-2 transition flex items-center justify-between gap-3 ${
                        !isAnswered ? 'cursor-pointer' : 'cursor-default'
                      } ${btnStyle}`}
                    >
                      <div>
                        <div className="text-sm font-black uppercase tracking-wider">
                          <span className="text-yellow-300 mr-2">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          {choice.commonName}
                        </div>
                        <div className="text-[11px] text-blue-300 pl-6">“{choice.nickname}”</div>
                      </div>
                      {isAnswered && isRightOption && (
                        <span className="text-xs font-black text-yellow-300">OK!</span>
                      )}
                      {isAnswered && isPicked && !isRightOption && (
                        <span className="text-xs font-black text-rose-300">MISS</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="space-y-3 pt-3 border-t-2 border-blue-900/80">
                  <div
                    className={`genesis-subpanel p-3.5 ${
                      isCorrect ? 'border-emerald-400' : 'border-yellow-400'
                    }`}
                  >
                    <div className="text-[11px] font-black uppercase tracking-wider text-yellow-300 mb-1">
                      {isCorrect
                        ? '► DIRECT HIT! HOST TALKING POINT:'
                        : `► ANSWER: ${current.target.commonName.toUpperCase()}`}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-100 leading-relaxed genesis-body-font">
                      {current.target.guestHook}
                    </p>
                  </div>

                  <button
                    onClick={handleNext}
                    className="genesis-btn w-full py-3 bg-blue-700 hover:bg-blue-600 border-2 border-yellow-300 text-xs sm:text-sm font-black uppercase tracking-[0.18em] text-white cursor-pointer"
                  >
                    {qIndex + 1 >= questions.length ? '► STAGE RESULTS' : '► NEXT SIGHTING'}
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Reverse Lore-to-Photo Round */
          <div className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-[0.18em] text-yellow-300">
                ► BONUS ROUND: MATCH THE LOCAL LORE TO THE BIRD
              </span>
              <div className="flex items-center gap-2">
                <BirdSoundButton
                  birdId={current.target.id}
                  scientificName={current.target.scientificName}
                  compact
                />
                {!isAnswered && !usedHint && (
                  <button
                    onClick={() => setUsedHint(true)}
                    className="genesis-btn px-2.5 py-1 bg-slate-900 border border-yellow-300 text-[11px] font-bold uppercase text-yellow-300 cursor-pointer"
                  >
                    [HINT]
                  </button>
                )}
              </div>
            </div>

            <div className="genesis-subpanel p-4 space-y-2">
              <p className="text-sm sm:text-base text-white leading-relaxed genesis-body-font">
                {current.target.nwWyomingSecret.replaceAll(
                  current.target.commonName,
                  'this Yellowstone bird'
                )}
              </p>
              {usedHint && (
                <p className="text-xs text-yellow-300 genesis-body-font pt-1">
                  <strong>CLUE:</strong> {current.target.quickIdMarks[0]}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {current.choices.map((choice) => {
                const isPicked = selectedId === choice.id;
                const isRightOption = choice.id === current.target.id;

                let cardStyle = 'border-blue-600 hover:border-yellow-300 bg-[#05081c]';
                if (isAnswered) {
                  if (isRightOption) {
                    cardStyle = 'border-yellow-300 bg-emerald-900/50';
                  } else if (isPicked) {
                    cardStyle = 'border-rose-400 bg-rose-950/60';
                  } else {
                    cardStyle = 'border-blue-950 opacity-45 bg-slate-950';
                  }
                }

                return (
                  <button
                    key={choice.id}
                    disabled={isAnswered}
                    onClick={() => handleChoice(choice.id)}
                    className={`genesis-btn border-2 text-left overflow-hidden transition ${
                      !isAnswered ? 'cursor-pointer' : 'cursor-default'
                    } ${cardStyle}`}
                  >
                    <div className="aspect-[4/3] w-full bg-slate-950 overflow-hidden">
                      <img
                        src={choice.image}
                        alt={choice.commonName}
                        className="w-full h-full object-cover"
                      />
                    </div>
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
              <div className="pt-3 border-t-2 border-blue-900/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-blue-100 genesis-body-font">
                  <strong className="text-yellow-300 uppercase font-mono">
                    {current.target.commonName}:{' '}
                  </strong>
                  {current.target.lookalikeTip}
                </p>
                <button
                  onClick={handleNext}
                  className="genesis-btn px-5 py-2.5 bg-blue-700 hover:bg-blue-600 border-2 border-yellow-300 text-xs font-black uppercase tracking-wider text-white shrink-0 cursor-pointer"
                >
                  {qIndex + 1 >= questions.length ? '► STAGE RESULTS' : '► NEXT SIGHTING'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
