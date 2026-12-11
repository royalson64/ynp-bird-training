import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BIRDS } from '@/data/birds';
import { getBirdTypeSingularLabel } from '@/lib/bird-types';
import BirdSoundButton from '@/components/BirdSoundButton';
import BirdPhotoCarousel from '@/components/BirdPhotoCarousel';
import SlideJumpPicker from '@/components/SlideJumpPicker';

export function generateStaticParams() {
  return BIRDS.map((bird) => ({
    slug: bird.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = BIRDS.findIndex((b) => b.id === slug);
  if (idx === -1) {
    return { title: 'Slide Not Found | Yellowstone Birds' };
  }
  const bird = BIRDS[idx];
  const slideNum = String(idx + 1).padStart(2, '0');
  return {
    title: `Slide #${slideNum}: ${bird.commonName} | Old School`,
    description: `Static study slide for ${bird.commonName} (${bird.scientificName}) in Yellowstone National Park.`,
  };
}

export default async function OldSchoolSpeciesSlidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = BIRDS.findIndex((b) => b.id === slug);
  if (index === -1) {
    notFound();
  }

  const bird = BIRDS[index];
  const slideNum = String(index + 1).padStart(2, '0');
  const totalNum = String(BIRDS.length).padStart(2, '0');
  const prevBird = index > 0 ? BIRDS[index - 1] : null;
  const nextBird = index < BIRDS.length - 1 ? BIRDS[index + 1] : null;
  const groupLabel =
    bird.abundance === 'common'
      ? 'Common'
      : bird.abundance === 'less-common'
      ? 'Less Common'
      : 'Rare';
  const typeLabel = getBirdTypeSingularLabel(bird);

  return (
    <div className="relative min-h-screen genesis-screen text-white flex flex-col overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 genesis-grid" />
      <div className="pointer-events-none fixed inset-0 genesis-scanlines z-10" />

      {/* Top Slide Deck Bar */}
      <header className="relative z-20 app-header sticky top-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Link
              href="/old-school"
              className="genesis-btn app-btn-idle px-3 py-1.5 font-bold uppercase tracking-wider transition"
            >
              <span className="retro-glyph">◄ </span>Index
            </Link>
            <Link
              href="/"
              className="hidden sm:inline-block px-2.5 py-1.5 text-slate-400 hover:text-white uppercase tracking-wider"
            >
              Menu
            </Link>
          </div>

          <div className="font-black uppercase tracking-[0.18em] theme-highlight">
            Slide {slideNum} / {totalNum} · {groupLabel}
          </div>

          <div className="flex items-center gap-2">
            {prevBird ? (
              <Link
                href={`/old-school/${prevBird.id}`}
                className="genesis-btn app-btn-idle px-3 py-1.5 font-bold uppercase tracking-wider transition"
              >
                <span className="retro-glyph">◄ </span>Prev
              </Link>
            ) : (
              <span className="px-3 py-1.5 bg-black/30 border border-white/10 text-slate-600 font-bold uppercase tracking-wider cursor-not-allowed">
                Prev
              </span>
            )}

            {nextBird ? (
              <Link
                href={`/old-school/${nextBird.id}`}
                className="genesis-btn app-btn-active px-3.5 py-1.5 font-black uppercase tracking-wider transition"
              >
                Next<span className="retro-glyph"> ►</span>
              </Link>
            ) : (
              <Link
                href="/old-school"
                className="genesis-btn app-btn-active px-3.5 py-1.5 font-black uppercase tracking-wider transition"
              >
                Index<span className="retro-glyph"> ►</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Static Data Slide */}
      <main className="relative z-20 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pb-16 pt-6 sm:py-9 space-y-6">
        <article className="genesis-panel overflow-hidden">
          <div className="app-panel-header px-5 sm:px-7 py-4 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] theme-accent">
                Slide #{slideNum} · “{bird.nickname}”
              </div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-white mt-0.5">
                {bird.commonName}{' '}
                <span className="text-sm sm:text-base font-normal italic theme-secondary">
                  ({bird.scientificName})
                </span>
              </h1>
            </div>
            <span className="genesis-subpanel px-3 py-1 text-[11px] font-bold uppercase tracking-wider theme-highlight">
              {groupLabel} · {typeLabel} · {bird.seasonBadge}
            </span>
          </div>

          <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
            {/* Left Column: 3-Photo Field Guide Carousel + Call + Quick Stats */}
            <div className="lg:col-span-5 space-y-5">
              <div className="genesis-subpanel p-3">
                <BirdPhotoCarousel
                  birdId={bird.id}
                  commonName={bird.commonName}
                  primaryImage={bird.image}
                  primaryCredit={bird.photoCredit}
                  plateNumber={slideNum}
                  funFactBadge={bird.funFactBadge}
                />
                <div className="pt-3">
                  <BirdSoundButton
                    birdId={bird.id}
                    scientificName={bird.scientificName}
                    label="Hear Bird Call"
                  />
                </div>
              </div>

              <div className="genesis-subpanel divide-y app-divider text-xs overflow-hidden">
                <div className="app-panel-header px-3.5 py-2 font-black uppercase tracking-widest theme-highlight">
                  Field Guide Specs
                </div>
                <div className="p-3 space-y-1">
                  <div className="text-[10px] uppercase tracking-widest theme-accent">Size</div>
                  <div className="text-slate-100 genesis-body-font">{bird.sizeSummary}</div>
                </div>
                <div className="p-3 grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <div className="text-[10px] uppercase tracking-widest theme-accent">
                      Abundance
                    </div>
                    <div className="theme-highlight font-bold uppercase">{groupLabel}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] uppercase tracking-widest theme-accent">
                      Bird Type
                    </div>
                    <div className="text-slate-100 font-bold uppercase">{typeLabel}</div>
                  </div>
                </div>
                <div className="p-3 space-y-1">
                  <div className="text-[10px] uppercase tracking-widest theme-accent">Call</div>
                  <div className="text-slate-100 genesis-body-font">{bird.soundCue}</div>
                </div>
                <div className="p-3 space-y-1">
                  <div className="text-[10px] uppercase tracking-widest theme-accent">
                    Park Corridors
                  </div>
                  <div className="text-slate-100 genesis-body-font">
                    {bird.corridors.join(' · ')}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-7 space-y-5">
              <section className="genesis-subpanel p-4 space-y-1.5">
                <h2 className="text-xs font-black uppercase tracking-[0.14em] theme-highlight">
                  <span className="retro-glyph">► </span>What to Tell Guests on Tour
                </h2>
                <p className="text-sm sm:text-base text-white leading-relaxed genesis-body-font">
                  {bird.guestHook}
                </p>
              </section>

              <section className="genesis-subpanel p-4 space-y-1.5">
                <h2 className="text-xs font-black uppercase tracking-[0.14em] theme-accent">
                  <span className="retro-glyph">► </span>NW Wyoming &amp; Park Lore
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed genesis-body-font">
                  {bird.nwWyomingSecret}
                </p>
              </section>

              <section className="genesis-subpanel p-4 space-y-2">
                <h2 className="text-xs font-black uppercase tracking-[0.14em] theme-accent">
                  <span className="retro-glyph">► </span>3-Second Field ID Marks
                </h2>
                <ul className="space-y-1.5 text-sm text-slate-200 genesis-body-font">
                  {bird.quickIdMarks.map((mark, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="theme-highlight font-bold">{idx + 1}.</span>
                      <span>{mark}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 mt-2 border-t app-divider text-xs theme-secondary genesis-body-font">
                  <strong className="uppercase text-rose-300">Lookalike Trap: </strong>
                  {bird.lookalikeTip}
                </div>
              </section>

              <section className="genesis-subpanel p-4 space-y-1.5">
                <h2 className="text-xs font-black uppercase tracking-[0.14em] theme-accent">
                  <span className="retro-glyph">► </span>Winter Survival Tech
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed genesis-body-font">
                  {bird.winterSurvival}
                </p>
              </section>
            </div>
          </div>

          <div className="app-panel-footer px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-bold uppercase tracking-wider">
            {prevBird ? (
              <Link
                href={`/old-school/${prevBird.id}`}
                className="theme-secondary hover:text-white transition"
              >
                ← #{String(index).padStart(2, '0')} {prevBird.commonName}
              </Link>
            ) : (
              <Link href="/old-school" className="theme-secondary hover:text-white">
                ← Back to Index
              </Link>
            )}

            {nextBird ? (
              <Link
                href={`/old-school/${nextBird.id}`}
                className="theme-highlight hover:text-white transition"
              >
                #{String(index + 2).padStart(2, '0')} {nextBird.commonName} →
              </Link>
            ) : (
              <Link href="/old-school" className="text-emerald-300 hover:text-white">
                Finish · Return to Index →
              </Link>
            )}
          </div>
        </article>

        {/* Grouped Dropdown Slide Selector (Cleanly Handles All 85 Slides) */}
        <div className="genesis-panel p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-[11px] uppercase tracking-widest theme-secondary font-bold">
              Jump to Slide:
            </span>
            <SlideJumpPicker currentSlug={bird.id} />
          </div>

          <Link href="/new-school" className="text-xs font-bold uppercase theme-highlight hover:underline">
            Switch to New School Quiz →
          </Link>
        </div>
      </main>
    </div>
  );
}
