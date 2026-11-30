'use client';

import React, { useEffect, useState } from 'react';

const AUDIO_CREDITS: Record<string, string> = {
  'trumpeter-swan': 'Xeno-Canto XC413784',
  'american-dipper': 'Rachel Hudson · Xeno-Canto XC1090380',
  'common-raven': 'NPS Yellowstone Sound Library',
  'barrows-goldeneye': 'Stanislas Wroza · Xeno-Canto XC488132',
  'bald-eagle': 'NPS Yellowstone Sound Library',
  'clarks-nutcracker': 'NPS Yellowstone Sound Library',
  'canada-jay': 'Greg Irving · Xeno-Canto XC1071848',
  'black-billed-magpie': 'NPS Yellowstone Sound Library',
  'great-gray-owl': 'iNaturalist Research Grade',
  'rough-legged-hawk': 'Stanislas Wroza · Xeno-Canto XC1167685',
  'golden-eagle': 'British Library Wildlife Archive',
  'mountain-chickadee': 'Scott Olmstead · Xeno-Canto XC1187243',
  'townsends-solitaire': 'Xeno-Canto XC123505',
  bufflehead: 'iNaturalist Research Grade',
  'pine-grosbeak': 'Lars Edenius · Xeno-Canto XC1074059',
  osprey: 'British Library Wildlife Archive',
  'sandhill-crane': 'NPS Yellowstone Sound Library',
  'american-white-pelican': 'Andrew Spencer · Xeno-Canto',
  'harlequin-duck': 'Stein Ø. Nilsen · Xeno-Canto XC651974',
  'peregrine-falcon': 'R. & J. Souriou · Xeno-Canto XC1083277',
};

// Shared singleton audio instance (modeled on royalson64/plumage) so only one bird vocalizes at a time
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
  label = 'HEAR BIRD CALL',
  compact = false,
  showCredit = true,
}: BirdSoundButtonProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing' | 'error'>('idle');
  const credit = AUDIO_CREDITS[birdId];

  // Stop audio automatically if the user switches to a different bird or unmounts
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

    // Primary: Instant studio-mastered 192kbps local MP3
    try {
      await playFromUrl(`/sounds/${birdId}.mp3`);
      return;
    } catch {
      // Fallback: Dynamic iNaturalist lookup via /api/song (same pattern as Plumage)
      try {
        const res = await fetch(`/api/song?sci=${encodeURIComponent(scientificName)}`);
        const data = await res.json();
        if (data?.found && data.url) {
          await playFromUrl(data.url);
          return;
        }
      } catch {
        // fall through to error state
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
        className={`genesis-btn px-2.5 py-1 border-2 text-[11px] font-black uppercase tracking-wider transition cursor-pointer shrink-0 ${
          status === 'playing'
            ? 'bg-amber-400 border-white text-slate-950'
            : 'bg-slate-900 border-cyan-400 hover:border-yellow-300 text-cyan-300 hover:text-white'
        }`}
      >
        {status === 'playing' ? '■ STOP' : status === 'loading' ? '...' : '♪ CALL'}
      </button>
    );
  }

  return (
    <div className="space-y-1">
      <button
        type="button"
        onClick={handleToggle}
        className={`genesis-btn w-full px-4 py-2.5 border-2 text-xs font-black uppercase tracking-[0.16em] transition flex items-center justify-center gap-2 cursor-pointer ${
          status === 'playing'
            ? 'bg-amber-400 border-white text-slate-950'
            : status === 'error'
            ? 'bg-rose-950 border-rose-400 text-rose-200'
            : 'bg-indigo-900/90 hover:bg-blue-700 border-cyan-400 hover:border-yellow-300 text-cyan-200 hover:text-white'
        }`}
      >
        {status === 'playing' && (
          <>
            <span className="genesis-blink">▮▮</span>
            <span>PLAYING CALL · CLICK TO STOP</span>
          </>
        )}
        {status === 'loading' && <span>LOADING AUDIO...</span>}
        {status === 'error' && <span>CALL UNAVAILABLE</span>}
        {status === 'idle' && (
          <>
            <span className="text-yellow-300">♪</span>
            <span>{label}</span>
          </>
        )}
      </button>
      {showCredit && credit && (
        <div className="text-[10px] text-blue-300/80 truncate text-center uppercase tracking-wider">
          AUDIO: {credit}
        </div>
      )}
    </div>
  );
}
