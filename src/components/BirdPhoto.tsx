import React from 'react';

interface BirdPhotoProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  compact?: boolean;
}

/**
 * Renders any bird photograph (portrait 2:3 woodpecker, 1:1 chickadee,
 * 4:5 flying eagle, or 3:2 waterfowl) without ever cropping beaks, crowns,
 * wingtips, or tails, using a soft color-matched ambient backdrop.
 */
export default function BirdPhoto({
  src,
  alt,
  className = '',
  loading,
  compact = false,
}: BirdPhotoProps) {
  return (
    <div className={`relative overflow-hidden bg-slate-950 select-none ${className}`}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading={loading}
        className={`pointer-events-none absolute inset-0 w-full h-full object-cover scale-125 opacity-45 saturate-125 ${
          compact ? 'blur-md' : 'blur-xl'
        }`}
      />
      <div className="pointer-events-none absolute inset-0 bg-slate-950/30" />
      <img
        src={src}
        alt={alt}
        loading={loading}
        className="relative z-10 w-full h-full object-contain"
      />
    </div>
  );
}
