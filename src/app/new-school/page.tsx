'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { BIRDS } from '@/data/birds';
import { TRAIL_SCENARIOS } from '@/data/scenarios';
import {
  getBirdMasteryLevel,
  getGuideRank,
  useGuideProgress,
} from '@/lib/progress';
import StoryDeck from '@/components/StoryDeck';
import WinterSpotter from '@/components/WinterSpotter';
import TrailHostGame from '@/components/TrailHostGame';
import {
  ArrowLeft,
  Award,
  Binoculars,
  BookOpen,
  Flame,
  Library,
  MessageSquareQuote,
  MountainSnow,
  RotateCcw,
  Star,
} from 'lucide-react';

type ActiveTab = 'deck' | 'spotter' | 'host';

export default function NewSchoolAppPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('deck');
  const {
    progress,
    hydrated,
    markCardRead,
    recordSpotterAnswer,
    recordScenarioMastered,
    resetProgress,
  } = useGuideProgress();

  const rank = useMemo(() => getGuideRank(progress.xp), [progress.xp]);

  const masteredBirdsCount = useMemo(() => {
    return BIRDS.filter((b) => getBirdMasteryLevel(progress.birds[b.id]) >= 2).length;
  }, [progress.birds]);

  const cardsReadCount = useMemo(() => {
    return BIRDS.filter((b) => progress.birds[b.id]?.cardRead).length;
  }, [progress.birds]);

  const rankProgressPct = useMemo(() => {
    if (!rank.nextXp) return 100;
    const span = rank.nextXp - rank.minXp;
    const gained = progress.xp - rank.minXp;
    return Math.min(100, Math.max(4, Math.round((gained / span) * 100)));
  }, [progress.xp, rank]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Expedition Header & Guide Rank HUD */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-lg sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 space-y-3">
          {/* Top Mode Switcher Strip */}
          <div className="flex items-center justify-between text-xs border-b border-slate-800/70 pb-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Training Home
            </Link>
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 font-semibold text-[11px]">
                New School Mode
              </span>
              <Link
                href="/old-school"
                className="inline-flex items-center gap-1 text-slate-400 hover:text-amber-300 transition font-medium"
              >
                <Library className="w-3.5 h-3.5" />
                Switch to Old School Slides →
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Brand Identity */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-teal-400 to-amber-400 p-0.5 shadow-lg shadow-teal-500/15">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <MountainSnow className="w-5 h-5 text-teal-300" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                    Yellowstone Bird Host
                  </h1>
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-teal-500/15 text-teal-300 border border-teal-400/30">
                    Snowmobile Guide Academy
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Winter wildlife spotting & NW Wyoming trail lore that guests actually remember
                </p>
              </div>
            </div>

            {/* Live Guide Stats Pills */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-1.5 flex items-center gap-2.5">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">
                      {hydrated ? rank.title : 'Rookie Trail Guide'}
                    </span>
                    <span className="text-[11px] font-semibold text-amber-300">
                      {hydrated ? progress.xp : 0} XP
                    </span>
                  </div>
                  <div className="w-28 sm:w-36 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1">
                    <div
                      className="h-full bg-gradient-to-r from-teal-400 to-amber-400 transition-all duration-500"
                      style={{ width: `${hydrated ? rankProgressPct : 4}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="hidden md:flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-2 text-xs">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="font-bold text-white">{hydrated ? masteredBirdsCount : 0}/20</span>
                <span className="text-slate-400">Familiar+</span>
              </div>

              <div className="hidden md:flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-2 text-xs">
                <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
                <span className="font-bold text-white">{hydrated ? progress.bestStreak : 0}</span>
                <span className="text-slate-400">Best Streak</span>
              </div>
            </div>
          </div>

          {/* Primary Mode Navigation Tabs */}
          <nav className="grid grid-cols-3 gap-2 pt-0.5">
            <button
              onClick={() => setActiveTab('deck')}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition border cursor-pointer ${
                activeTab === 'deck'
                  ? 'bg-gradient-to-r from-teal-400/20 to-cyan-400/10 text-teal-200 border-teal-400/50 shadow-sm'
                  : 'bg-slate-900/60 text-slate-300 border-slate-800/80 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span className="truncate">Story Cards</span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-md text-[10px] bg-slate-950/70 text-slate-300">
                {hydrated ? cardsReadCount : 0}/20
              </span>
            </button>

            <button
              onClick={() => setActiveTab('spotter')}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition border cursor-pointer ${
                activeTab === 'spotter'
                  ? 'bg-gradient-to-r from-amber-400/20 to-orange-400/10 text-amber-200 border-amber-400/50 shadow-sm'
                  : 'bg-slate-900/60 text-slate-300 border-slate-800/80 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <Binoculars className="w-4 h-4 shrink-0" />
              <span className="truncate">Winter Spotter</span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-md text-[10px] bg-slate-950/70 text-amber-300">
                Arcade ID
              </span>
            </button>

            <button
              onClick={() => setActiveTab('host')}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition border cursor-pointer ${
                activeTab === 'host'
                  ? 'bg-gradient-to-r from-emerald-400/20 to-teal-400/10 text-emerald-200 border-emerald-400/50 shadow-sm'
                  : 'bg-slate-900/60 text-slate-300 border-slate-800/80 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <MessageSquareQuote className="w-4 h-4 shrink-0" />
              <span className="truncate">Trail Host</span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-md text-[10px] bg-slate-950/70 text-emerald-300">
                {hydrated ? progress.scenariosCompleted.length : 0}/{TRAIL_SCENARIOS.length}
              </span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'deck' && (
          <StoryDeck
            birdRecords={progress.birds}
            onMarkRead={markCardRead}
            onJumpToSpotter={() => setActiveTab('spotter')}
          />
        )}

        {activeTab === 'spotter' && (
          <WinterSpotter progress={progress} onAnswer={recordSpotterAnswer} />
        )}

        {activeTab === 'host' && (
          <TrailHostGame
            completedIds={progress.scenariosCompleted}
            onScenarioMastered={recordScenarioMastered}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/70 py-5 px-4 sm:px-6 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            Built for Greater Yellowstone winter snowmobile guides · Bird photography via Wikimedia
            Commons · Progress saves automatically on this device.
          </div>
          {hydrated && progress.xp > 0 && (
            <button
              onClick={() => {
                if (window.confirm('Reset your Guide XP, streaks, and mastered birds on this device?')) {
                  resetProgress();
                }
              }}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-300 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Local Progress
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
