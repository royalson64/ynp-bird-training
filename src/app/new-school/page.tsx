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

  return (
    <div className="relative min-h-screen genesis-screen text-white flex flex-col overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 genesis-grid" />
      <div className="pointer-events-none fixed inset-0 genesis-scanlines z-10" />

      {/* Top HUD Header */}
      <header className="relative z-20 app-header sticky top-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 space-y-3">
          {/* Top Bar: Menu Return + Score HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="genesis-btn app-btn-idle px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition"
              >
                <span className="retro-glyph">◄ </span>Menu
              </Link>
              <div>
                <div className="text-sm sm:text-base font-black italic uppercase tracking-wider genesis-chrome-title">
                  Yellowstone Birds
                </div>
                <div className="text-[10px] uppercase tracking-[0.18em] theme-accent font-bold">
                  New School · Guide Trainer
                </div>
              </div>
            </div>

            {/* Scoreboard Strip */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <div className="genesis-subpanel px-3 py-1.5 flex items-center gap-2">
                <span className="theme-accent font-bold uppercase text-[11px]">Rank:</span>
                <span className="font-black uppercase text-white">
                  {hydrated ? rank.title : 'Rookie Trail Guide'}
                </span>
              </div>
              <div className="genesis-subpanel px-3 py-1.5 flex items-center gap-1.5">
                <span className="theme-highlight font-black">{hydrated ? progress.xp : 0}</span>
                <span className="theme-secondary text-[11px] font-bold">XP</span>
              </div>
              <div className="hidden sm:flex genesis-subpanel px-3 py-1.5 items-center gap-1.5">
                <span className="text-emerald-300 font-black">
                  {hydrated ? masteredBirdsCount : 0}/20
                </span>
                <span className="theme-secondary text-[11px] font-bold">Mastered</span>
              </div>
              <div className="hidden md:flex genesis-subpanel px-3 py-1.5 items-center gap-1.5">
                <span className="text-orange-300 font-black">
                  {hydrated ? progress.bestStreak : 0}
                </span>
                <span className="theme-secondary text-[11px] font-bold">Streak</span>
              </div>
            </div>
          </div>

          {/* 3 Clean Mode Buttons */}
          <nav className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setActiveTab('deck')}
              className={`genesis-btn py-2.5 px-2 text-xs sm:text-sm font-black uppercase tracking-wider transition cursor-pointer ${
                activeTab === 'deck' ? 'app-btn-active' : 'app-btn-idle'
              }`}
            >
              {activeTab === 'deck' && <span className="retro-glyph text-yellow-300 mr-1.5">►</span>}
              Cards ({hydrated ? cardsReadCount : 0}/20)
            </button>

            <button
              onClick={() => setActiveTab('spotter')}
              className={`genesis-btn py-2.5 px-2 text-xs sm:text-sm font-black uppercase tracking-wider transition cursor-pointer ${
                activeTab === 'spotter' ? 'app-btn-active' : 'app-btn-idle'
              }`}
            >
              {activeTab === 'spotter' && (
                <span className="retro-glyph text-yellow-300 mr-1.5">►</span>
              )}
              Spotter Quiz
            </button>

            <button
              onClick={() => setActiveTab('host')}
              className={`genesis-btn py-2.5 px-2 text-xs sm:text-sm font-black uppercase tracking-wider transition cursor-pointer ${
                activeTab === 'host' ? 'app-btn-active' : 'app-btn-idle'
              }`}
            >
              {activeTab === 'host' && <span className="retro-glyph text-yellow-300 mr-1.5">►</span>}
              Trail Host ({hydrated ? progress.scenariosCompleted.length : 0}/
              {TRAIL_SCENARIOS.length})
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="relative z-20 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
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

      {/* Footer (extra right/bottom padding so discreet ThemeSwitcher pill never overlaps) */}
      <footer className="relative z-20 app-footer py-4 pb-14 sm:pb-4 px-4 sm:px-6 sm:pr-48 text-[11px] uppercase tracking-wider text-slate-400">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <span>Saves automatically on device</span>
            <Link href="/old-school" className="theme-accent hover:underline">
              Old School Slides →
            </Link>
          </div>

          {hydrated && progress.xp > 0 && (
            <button
              onClick={() => {
                if (
                  window.confirm('Reset your Guide XP, streaks, and mastered birds on this device?')
                ) {
                  resetProgress();
                }
              }}
              className="text-rose-400 hover:text-rose-300 font-bold uppercase cursor-pointer"
            >
              Reset Progress
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
