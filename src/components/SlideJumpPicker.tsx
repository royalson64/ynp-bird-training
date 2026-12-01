'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ABUNDANCE_GROUPS, BIRDS } from '@/data/birds';

interface SlideJumpPickerProps {
  currentSlug: string;
}

export default function SlideJumpPicker({ currentSlug }: SlideJumpPickerProps) {
  const router = useRouter();

  return (
    <select
      aria-label="Jump to species slide"
      value={currentSlug}
      onChange={(e) => router.push(`/old-school/${e.target.value}`)}
      className="genesis-select w-full sm:w-80 px-3 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer"
    >
      {ABUNDANCE_GROUPS.map((group) => {
        const groupBirds = BIRDS.map((bird, idx) => ({ bird, slideNum: idx + 1 })).filter(
          ({ bird }) => bird.abundance === group.id
        );
        return (
          <optgroup key={group.id} label={`${group.label} (${group.count})`}>
            {groupBirds.map(({ bird, slideNum }) => (
              <option key={bird.id} value={bird.id}>
                #{String(slideNum).padStart(2, '0')} · {bird.commonName}
              </option>
            ))}
          </optgroup>
        );
      })}
    </select>
  );
}
