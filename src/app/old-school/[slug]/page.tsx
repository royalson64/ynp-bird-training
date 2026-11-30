import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BIRDS } from '@/data/birds';
import BirdSoundButton from '@/components/BirdSoundButton';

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

  return (
    <div className="relative min-h-screen genesis-screen text-white flex flex-col overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 genesis-grid" />
      <div className="pointer-events-none fixed inset-0 genesis-scanlines z-10" />

      {/* Top 16-Bit Slide Deck Bar */}
      <header className="relative z-20 border-b-2 border-blue-600 bg-[#05071b]/95 sticky top-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Link
              href="/old-school"
              className="genesis-btn px-3 py-1.5 bg-slate-900 border-2 border-blue-500 hover:border-yellow-300 text-blue-200 hover:text-white font-bold uppercase tracking-wider transition"
            >
              ◄ INDEX
            </Link>
            <Link
              href="/"
              className="hidden sm:inline-block px-2.5 py-1.5 text-slate-400 hover:text-white uppercase tracking-wider"
            >
              MENU
            </Link>
          </div>

          <div className="font-black uppercase tracking-[0.22em] text-yellow-300">
            SLIDE {slideNum} / {totalNum}
          </div>

          <div className="flex items-center gap-2">
            {prevBird ? (
              <Link
                href={`/old-school/${prevBird.id}`}
                className="genesis-btn px-3 py-1.5 bg-slate-900 border-2 border-blue-500 hover:border-yellow-300 text-white font-bold uppercase tracking-wider transition"
              >
                ◄ PREV
              </Link>
            ) : (
              <span className="px-3 py-1.5 bg-slate-950 border-2 border-slate-800 text-slate-600 font-bold uppercase tracking-wider cursor-not-allowed">
                ◄ PREV
              </span>
            )}

            {nextBird ? (
              <Link
                href={`/old-school/${nextBird.id}`}
                className="genesis-btn px-3.5 py-1.5 bg-blue-700 hover:bg-blue-600 border-2 border-yellow-300 text-white font-black uppercase tracking-wider transition"
              >
                NEXT ►
              </Link>
            ) : (
              <Link
                href="/old-school"
                className="genesis-btn px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-600 border-2 border-yellow-300 text-white font-black uppercase tracking-wider transition"
              >
                INDEX ►
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Static Data Slide */}
      <main className="relative z-20 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-9 space-y-6">
        <article className="genesis-panel overflow-hidden">
          {/* Slide Title Header */}
          <div className="bg-blue-950/90 border-b-2 border-blue-600 px-5 sm:px-7 py-4 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-300">
                FILE #{slideNum} · “{bird.nickname.toUpperCase()}”
              </div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-white mt-0.5">
                {bird.commonName}{' '}
                <span className="text-sm sm:text-base font-normal italic text-blue-300">
                  ({bird.scientificName})
                </span>
              </h1>
            </div>
            <span className="px-3 py-1 bg-[#05081c] border-2 border-yellow-400/80 text-[11px] font-bold uppercase tracking-wider text-yellow-300">
              {bird.seasonBadge}
            </span>
          </div>

          {/* 2-Column Static Bio Body */}
          <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
            {/* Left Column: Framed Sprite/Photo + Stat Block */}
            <div className="lg:col-span-5 space-y-5">
              <div className="genesis-subpanel p-2.5">
                <div className="aspect-[4/3] bg-slate-950 overflow-hidden border-2 border-blue-500">
                  <img
                    src={bird.image}
                    alt={bird.commonName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-2 px-1 flex items-center justify-between text-[10px] uppercase tracking-wider text-blue-300">
                  <span>PLATE #{slideNum}</span>
                  <span>{bird.funFactBadge}</span>
                </div>
                <div className="pt-2.5">
                  <BirdSoundButton
                    birdId={bird.id}
                    scientificName={bird.scientificName}
                    label="HEAR BIRD CALL"
                  />
                </div>
              </div>

              {/* 16-Bit Stat Block */}
              <div className="genesis-subpanel divide-y divide-blue-900/80 text-xs">
                <div className="bg-blue-950/80 px-3.5 py-2 font-black uppercase tracking-widest text-yellow-300">
                  SPECIES STATS
                </div>
                <div className="p-3 space-y-1">
                  <div className="text-[10px] uppercase tracking-widest text-cyan-300">SIZE</div>
                  <div className="text-slate-100 genesis-body-font">{bird.sizeSummary}</div>
                </div>
                <div className="p-3 space-y-1">
                  <div className="text-[10px] uppercase tracking-widest text-cyan-300">
                    WINTER SLED ODDS
                  </div>
                  <div className="text-yellow-300 font-bold uppercase">{bird.winterSpotOdds}</div>
                </div>
                <div className="p-3 space-y-1">
                  <div className="text-[10px] uppercase tracking-widest text-cyan-300">CALL</div>
                  <div className="text-slate-100 genesis-body-font">{bird.soundCue}</div>
                </div>
                <div className="p-3 space-y-1">
                  <div className="text-[10px] uppercase tracking-widest text-cyan-300">
                    PARK CORRIDORS
                  </div>
                  <div className="text-slate-100 genesis-body-font">
                    {bird.corridors.join(' · ')}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Static Study Readouts */}
            <div className="lg:col-span-7 space-y-5">
              {/* Tour Quote Highlight */}
              <section className="genesis-subpanel border-yellow-400/70 p-4 space-y-1.5">
                <h2 className="text-xs font-black uppercase tracking-[0.18em] text-yellow-300">
                  ► WHAT TO TELL GUESTS ON TOUR
                </h2>
                <p className="text-sm sm:text-base text-white leading-relaxed genesis-body-font">
                  {bird.guestHook}
                </p>
              </section>

              {/* NW Wyoming Secret */}
              <section className="genesis-subpanel p-4 space-y-1.5">
                <h2 className="text-xs font-black uppercase tracking-[0.18em] text-cyan-300">
                  ► NW WYOMING &amp; PARK LORE
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed genesis-body-font">
                  {bird.nwWyomingSecret}
                </p>
              </section>

              {/* Field Marks */}
              <section className="genesis-subpanel p-4 space-y-2">
                <h2 className="text-xs font-black uppercase tracking-[0.18em] text-cyan-300">
                  ► 3-SECOND FIELD ID MARKS
                </h2>
                <ul className="space-y-1.5 text-sm text-slate-200 genesis-body-font">
                  {bird.quickIdMarks.map((mark, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono text-yellow-300 font-bold">{idx + 1}.</span>
                      <span>{mark}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 mt-2 border-t border-blue-900 text-xs text-blue-200 genesis-body-font">
                  <strong className="font-mono uppercase text-rose-300">LOOKALIKE TRAP: </strong>
                  {bird.lookalikeTip}
                </div>
              </section>

              {/* Winter Survival */}
              <section className="genesis-subpanel p-4 space-y-1.5">
                <h2 className="text-xs font-black uppercase tracking-[0.18em] text-cyan-300">
                  ► WINTER SURVIVAL TECH
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed genesis-body-font">
                  {bird.winterSurvival}
                </p>
              </section>
            </div>
          </div>

          {/* Slide Bottom Prev / Next Bar */}
          <div className="bg-blue-950/90 border-t-2 border-blue-600 px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-bold uppercase tracking-wider">
            {prevBird ? (
              <Link
                href={`/old-school/${prevBird.id}`}
                className="text-blue-200 hover:text-yellow-300 transition"
              >
                ◄ #{String(index).padStart(2, '0')} {prevBird.commonName}
              </Link>
            ) : (
              <Link href="/old-school" className="text-blue-300 hover:text-white">
                ◄ BACK TO INDEX
              </Link>
            )}

            {nextBird ? (
              <Link
                href={`/old-school/${nextBird.id}`}
                className="text-yellow-300 hover:text-white transition"
              >
                #{String(index + 2).padStart(2, '0')} {nextBird.commonName} ►
              </Link>
            ) : (
              <Link href="/old-school" className="text-emerald-300 hover:text-white">
                FINISH · RETURN TO INDEX ►
              </Link>
            )}
          </div>
        </article>

        {/* Compact Numbered Slide Selector */}
        <div className="genesis-panel p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-blue-300 font-bold">
            <span>SELECT SLIDE NUMBER</span>
            <Link href="/new-school" className="text-yellow-300 hover:underline">
              SWITCH TO NEW SCHOOL QUIZ ►
            </Link>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {BIRDS.map((b, i) => {
              const active = i === index;
              return (
                <Link
                  key={b.id}
                  href={`/old-school/${b.id}`}
                  title={b.commonName}
                  className={`w-9 h-8 flex items-center justify-center text-xs font-black border-2 transition ${
                    active
                      ? 'bg-blue-600 border-yellow-300 text-yellow-300'
                      : 'bg-[#05081c] border-blue-800 text-slate-300 hover:border-blue-400 hover:text-white'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
