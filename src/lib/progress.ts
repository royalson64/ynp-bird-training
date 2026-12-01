'use client';

import { useCallback, useEffect, useState } from 'react';
import { AbundanceGroup, BIRDS, BirdSpecies } from '@/data/birds';

export interface BirdMasteryRecord {
  correct: number;
  missed: number;
  cardRead: boolean;
  lastPracticed: number;
}

export interface GuideProgress {
  xp: number;
  bestStreak: number;
  spotterPlayed: number;
  spotterCorrect: number;
  scenariosCompleted: string[];
  birds: Record<string, BirdMasteryRecord>;
}

const STORAGE_KEY = 'ynp-bird-guide-progress-v1';

const DEFAULT_PROGRESS: GuideProgress = {
  xp: 0,
  bestStreak: 0,
  spotterPlayed: 0,
  spotterCorrect: 0,
  scenariosCompleted: [],
  birds: {},
};

export interface GuideRank {
  title: string;
  minXp: number;
  nextXp: number | null;
  tagline: string;
}

const RANKS: { title: string; minXp: number; tagline: string }[] = [
  { title: 'Rookie Trail Guide', minXp: 0, tagline: 'Warming up the sleds at West Entrance' },
  { title: 'Madison River Scout', minXp: 250, tagline: 'Spotting swans & dippers through river steam' },
  { title: 'Thermal Basin Naturalist', minXp: 650, tagline: 'Turning geyser stops into wildlife stories' },
  { title: 'Hayden Valley Tracker', minXp: 1300, tagline: 'Reading ravens, eagles & snow-plunging owls' },
  { title: 'Master Yellowstone Host', minXp: 2200, tagline: 'Legendary winter naturalist across all 85 species' },
];

export function getGuideRank(xp: number): GuideRank {
  let idx = 0;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) idx = i;
  }
  const current = RANKS[idx];
  const next = RANKS[idx + 1] ?? null;
  return {
    title: current.title,
    minXp: current.minXp,
    nextXp: next ? next.minXp : null,
    tagline: current.tagline,
  };
}

/** Returns 0..3 mastery stars for a single bird */
export function getBirdMasteryLevel(rec?: BirdMasteryRecord): 0 | 1 | 2 | 3 {
  if (!rec) return 0;
  const netScore = rec.correct + (rec.cardRead ? 1 : 0);
  if (rec.correct >= 2 && rec.cardRead) return 3;
  if (rec.correct >= 3) return 3;
  if (netScore >= 2) return 2;
  if (netScore >= 1 || rec.missed > 0) return 1;
  return 0;
}

/** Spaced-repetition weight within the chosen abundance pool, respecting recent cooldowns */
export function pickWeightedBirds(
  progress: GuideProgress,
  count: number,
  abundanceFilter: AbundanceGroup | 'ALL' = 'common',
  excludeIds?: ReadonlySet<string>
): BirdSpecies[] {
  const fullPool =
    abundanceFilter === 'ALL'
      ? BIRDS
      : BIRDS.filter((b) => b.abundance === abundanceFilter);

  // Exclude recently asked birds whenever the pool has enough remaining species
  let sourceBirds = fullPool;
  if (excludeIds && excludeIds.size > 0 && fullPool.length > count) {
    const filtered = fullPool.filter((b) => !excludeIds.has(b.id));
    if (filtered.length >= count) {
      sourceBirds = filtered;
    } else {
      // Keep as many unasked birds as possible, then top up with oldest-asked
      const excludedArr = [...excludeIds];
      const keepExcludedCount = count - filtered.length;
      const oldestAllowed = new Set(excludedArr.slice(0, keepExcludedCount));
      sourceBirds = fullPool.filter((b) => !excludeIds.has(b.id) || oldestAllowed.has(b.id));
    }
  }

  const now = Date.now();
  const weighted = sourceBirds.map((bird) => {
    const rec = progress.birds[bird.id];
    const level = getBirdMasteryLevel(rec);
    let weight = 10;
    if (level === 0) weight += 8;
    if (level === 1) weight += 5;
    if (level === 2) weight += 2;
    if (rec && rec.missed > rec.correct) weight += 10;

    // Cooldown penalty for birds practiced in the last few minutes
    if (rec?.lastPracticed) {
      const ageMs = now - rec.lastPracticed;
      if (ageMs < 3 * 60 * 1000) {
        weight *= 0.2;
      } else if (ageMs < 10 * 60 * 1000) {
        weight *= 0.5;
      }
    }

    weight *= 0.75 + Math.random() * 0.5;
    return { bird, weight };
  });

  const selected: BirdSpecies[] = [];
  const pool = [...weighted];
  while (selected.length < count && pool.length > 0) {
    const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
    let r = Math.random() * totalWeight;
    let chosenIdx = 0;
    for (let i = 0; i < pool.length; i++) {
      r -= pool[i].weight;
      if (r <= 0) {
        chosenIdx = i;
        break;
      }
    }
    selected.push(pool[chosenIdx].bird);
    pool.splice(chosenIdx, 1);
  }
  return selected;
}

export function useGuideProgress() {
  const [progress, setProgress] = useState<GuideProgress>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<GuideProgress>;
        setProgress({
          ...DEFAULT_PROGRESS,
          ...parsed,
          birds: parsed.birds ?? {},
          scenariosCompleted: parsed.scenariosCompleted ?? [],
        });
      }
    } catch {
      // ignore corrupted local storage
    }
    setHydrated(true);
  }, []);

  const save = useCallback((updater: (prev: GuideProgress) => GuideProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  }, []);

  const markCardRead = useCallback(
    (birdId: string) => {
      save((prev) => {
        const existing = prev.birds[birdId] ?? {
          correct: 0,
          missed: 0,
          cardRead: false,
          lastPracticed: 0,
        };
        if (existing.cardRead) return prev;
        return {
          ...prev,
          xp: prev.xp + 25,
          birds: {
            ...prev.birds,
            [birdId]: {
              ...existing,
              cardRead: true,
              lastPracticed: Date.now(),
            },
          },
        };
      });
    },
    [save]
  );

  const recordSpotterAnswer = useCallback(
    (birdId: string, isCorrect: boolean, currentStreak: number, usedHint: boolean) => {
      save((prev) => {
        const existing = prev.birds[birdId] ?? {
          correct: 0,
          missed: 0,
          cardRead: false,
          lastPracticed: 0,
        };
        const streakBonus = isCorrect ? Math.min(currentStreak * 5, 25) : 0;
        const baseXp = isCorrect ? (usedHint ? 20 : 35) : 5;
        return {
          ...prev,
          xp: prev.xp + baseXp + streakBonus,
          bestStreak: Math.max(prev.bestStreak, isCorrect ? currentStreak : prev.bestStreak),
          spotterPlayed: prev.spotterPlayed + 1,
          spotterCorrect: prev.spotterCorrect + (isCorrect ? 1 : 0),
          birds: {
            ...prev.birds,
            [birdId]: {
              ...existing,
              correct: existing.correct + (isCorrect ? 1 : 0),
              missed: existing.missed + (isCorrect ? 0 : 1),
              lastPracticed: Date.now(),
            },
          },
        };
      });
    },
    [save]
  );

  const recordScenarioMastered = useCallback(
    (scenarioId: string, birdId: string, firstTry: boolean) => {
      save((prev) => {
        const alreadyDone = prev.scenariosCompleted.includes(scenarioId);
        const existingBird = prev.birds[birdId] ?? {
          correct: 0,
          missed: 0,
          cardRead: false,
          lastPracticed: 0,
        };
        return {
          ...prev,
          xp: alreadyDone ? prev.xp + 10 : prev.xp + (firstTry ? 60 : 35),
          scenariosCompleted: alreadyDone
            ? prev.scenariosCompleted
            : [...prev.scenariosCompleted, scenarioId],
          birds: {
            ...prev.birds,
            [birdId]: {
              ...existingBird,
              correct: existingBird.correct + (alreadyDone ? 0 : 1),
              lastPracticed: Date.now(),
            },
          },
        };
      });
    },
    [save]
  );

  const resetProgress = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    hydrated,
    markCardRead,
    recordSpotterAnswer,
    recordScenarioMastered,
    resetProgress,
  };
}
