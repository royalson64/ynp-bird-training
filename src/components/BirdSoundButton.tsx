'use client';

import React, { useEffect, useState } from 'react';
import audioCreditsData from '@/data/audio-credits.json';

const AUDIO_CREDITS: Record<string, string> = audioCreditsData;

let activeAudio: HTMLAudioElement | null = null;
let activeStopCallback: (() => void) | null = null;

function stopGlobalAudio() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (activeStopCallback) {
    const cb = activeStopCallback;
    activeStopCallback = null;
    cb();
  }
}

interface BirdSoundButtonProps {
  birdId: string;
  scientificName: string;
  label?: string;
  compact?: boolean;
  showCredit?: boolean;
}

export default function BirdSoundButton({
  birdId,
  scientificName,
  label = 'Hear Bird Call',
  compact = false,
  showCredit = true,
}: BirdSoundButtonProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing' | 'error'>('idle');
  const credit = AUDIO_CREDITS[birdId];

  useEffect(() => {
    setStatus('idle');
    return () => {
      if (activeAudio && activeAudio.dataset.birdId === birdId) {
        stopGlobalAudio();
      }
    };
  }, [birdId]);

  const playFromUrl = async (url: string) => {
    const audio = new Audio(url);
    audio.dataset.birdId = birdId;
    activeAudio = audio;
    activeStopCallback = () => setStatus('idle');

    audio.onended = () => {
      if (activeAudio === audio) {
        activeAudio = null;
        activeStopCallback = null;
      }
      setStatus('idle');
    };

    await audio.play();
    setStatus('playing');
  };

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (status === 'playing' || status === 'loading') {
      stopGlobalAudio();
      setStatus('idle');
      return;
    }

    stopGlobalAudio();
    setStatus('loading');

    try {
      await playFromUrl(`/sounds/${birdId}.mp3`);
      return;
    } catch {
      try {
        const res = await fetch(`/api/song?sci=${encodeURIComponent(scientificName)}`);
        const data = await res.json();
        if (data?.found && data.url) {
          await playFromUrl(data.url);
          return;
        }
      } catch {
        // fall through
      }
    }

    setStatus('error');
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleToggle}
        title={credit ? `Audio: ${credit}` : `Play ${scientificName} call`}
        className={`genesis-btn px-2.5 py-1 text-[11px] font-black uppercase tracking-wider transition cursor-pointer shrink-0 ${
          status === 'playing'
            ? 'bg-amber-400 border border-white text-slate-950'
            : 'app-btn-sound'
        }`}
      >
        {status === 'playing' ? '■ Stop' : status === 'loading' ? '...' : '♪ Call'}
      </button>
    );
  }

  return (
    <div className="space-y-1">
      <button
        type="button"
        onClick={handleToggle}
        className={`genesis-btn w-full px-4 py-2.5 text-xs font-black uppercase tracking-[0.14em] transition flex items-center justify-center gap-2 cursor-pointer ${
          status === 'playing'
            ? 'bg-amber-400 border border-white text-slate-950'
            : status === 'error'
            ? 'bg-rose-950 border border-rose-400 text-rose-200'
            : 'app-btn-sound'
        }`}
      >
        {status === 'playing' && (
          <>
            <span className="genesis-blink">▮▮</span>
            <span>Playing Call · Stop</span>
          </>
        )}
        {status === 'loading' && <span>Loading Audio...</span>}
        {status === 'error' && <span>Call Unavailable</span>}
        {status === 'idle' && (
          <>
            <span className="theme-highlight">♪</span>
            <span>{label}</span>
          </>
        )}
      </button>
      {showCredit && credit && (
        <div className="text-[10px] theme-secondary opacity-80 truncate text-center uppercase tracking-wider">
          Audio: {credit}
        </div>
      )}
    </div>
  );
}
