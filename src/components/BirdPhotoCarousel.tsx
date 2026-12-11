'use client';

import React, { useEffect, useRef, useState } from 'react';
import BirdPhoto from '@/components/BirdPhoto';
import photoGalleryData from '@/data/photo-gallery.json';

interface BirdGalleryEntry {
  photos: string[];
  credits: string[];
}

const PHOTO_GALLERY = photoGalleryData as Record<string, BirdGalleryEntry>;

interface BirdPhotoCarouselProps {
  birdId: string;
  commonName: string;
  primaryImage: string;
  primaryCredit: string;
  plateNumber: string;
  funFactBadge: string;
}

export default function BirdPhotoCarousel({
  birdId,
  commonName,
  primaryImage,
  primaryCredit,
  plateNumber,
  funFactBadge,
}: BirdPhotoCarouselProps) {
  const entry = PHOTO_GALLERY[birdId];
  const photos =
    entry?.photos && entry.photos.length > 0
      ? entry.photos
      : [primaryImage, `/birds/${birdId}-2.jpg`, `/birds/${birdId}-3.jpg`];
  const credits =
    entry?.credits && entry.credits.length >= photos.length
      ? entry.credits
      : [primaryCredit, 'iNaturalist Research Grade', 'iNaturalist Research Grade'];

  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveIdx(0);
  }, [birdId]);

  const total = photos.length;
  const goPrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 36) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div className="space-y-2.5">
      {/* Main Carousel Stage */}
      <div
        className="relative group"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <BirdPhoto
          src={photos[activeIdx]}
          alt={`${commonName} — Photo ${activeIdx + 1} of ${total}`}
          className="aspect-[4/3] w-full app-frame"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous bird photo"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-black/70 hover:bg-black/90 border border-white/25 text-white text-lg font-black shadow-lg backdrop-blur-sm transition cursor-pointer"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next bird photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-black/70 hover:bg-black/90 border border-white/25 text-white text-lg font-black shadow-lg backdrop-blur-sm transition cursor-pointer"
            >
              ›
            </button>

            <div className="absolute top-2.5 right-2.5 z-20 px-2.5 py-0.5 rounded-full bg-black/75 border border-white/20 text-[10px] font-black uppercase tracking-widest text-white backdrop-blur-sm">
              Photo {activeIdx + 1} / {total}
            </div>
          </>
        )}
      </div>

      {/* 3-Photo Thumbnail Strip */}
      {total > 1 && (
        <div className="grid grid-cols-3 gap-2">
          {photos.map((photoSrc, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={photoSrc}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`View photo ${idx + 1} of ${commonName}`}
                className={`relative aspect-[4/3] overflow-hidden transition cursor-pointer app-frame ${
                  isSelected
                    ? 'ring-2 ring-emerald-400 opacity-100'
                    : 'opacity-60 hover:opacity-95'
                }`}
              >
                <BirdPhoto
                  src={photoSrc}
                  alt={`${commonName} thumbnail ${idx + 1}`}
                  compact
                  loading="lazy"
                  className="w-full h-full"
                />
                <span className="absolute bottom-1 right-1 z-20 px-1.5 py-0.2 rounded bg-black/75 text-[9px] font-bold text-white">
                  #{idx + 1}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Plate Meta & Photo Attribution */}
      <div className="px-1 space-y-0.5">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-wider theme-secondary">
          <span>Plate #{plateNumber}</span>
          <span className="truncate ml-2">{funFactBadge}</span>
        </div>
        <div className="text-[10px] text-slate-400 truncate">
          Photo {activeIdx + 1}: {credits[activeIdx]}
        </div>
      </div>
    </div>
  );
}
