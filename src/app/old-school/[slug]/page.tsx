import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BIRDS } from '@/data/birds';
import { ArrowLeft, ArrowRight, Grid, List, Sparkles } from 'lucide-react';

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
    return { title: 'Slide Not Found | Old School Library' };
  }
  const bird = BIRDS[idx];
  const slideNum = String(idx + 1).padStart(2, '0');
  return {
    title: `Slide #${slideNum}: ${bird.commonName} | Old School Guide Manual`,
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
    <div className="min-h-screen bg-[#e9e4d8] text-stone-900 flex flex-col">
      {/* Top Projector Deck Control Bar */}
      <header className="bg-stone-900 text-stone-200 border-b-4 border-amber-700 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <Link
              href="/old-school"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-100 border border-stone-600 font-mono transition"
            >
              <List className="w-3.5 h-3.5 text-amber-400" />
              SPECIES INDEX
            </Link>
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1 text-stone-400 hover:text-white font-mono"
            >
              Mode Select
            </Link>
          </div>

          <div className="font-mono text-amber-400 font-bold tracking-widest">
            SLIDE {slideNum} OF {totalNum}
          </div>

          <div className="flex items-center gap-2">
            {prevBird ? (
              <Link
                href={`/old-school/${prevBird.id}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-100 border border-stone-600 font-mono transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Prev
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-stone-900 text-stone-600 border border-stone-800 font-mono cursor-not-allowed">
                <ArrowLeft className="w-3.5 h-3.5" />
                Prev
              </span>
            )}

            {nextBird ? (
              <Link
                href={`/old-school/${nextBird.id}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white border border-amber-500 font-mono font-bold transition"
              >
                Next Slide
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <Link
                href="/old-school"
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white font-mono font-bold transition"
              >
                Finish Deck → Index
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Static Slide Sheet */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
        {/* The Classroom Slide Frame */}
        <article className="bg-[#fcfaf5] border-2 border-stone-800 shadow-[8px_8px_0px_0px_rgba(41,37,36,0.88)] overflow-hidden">
          {/* Slide Top Title Strip */}
          <div className="bg-stone-800 text-stone-100 px-6 py-4 flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-stone-900">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-amber-400">
                Yellowstone Avian Study Manual · Plate #{slideNum}
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-0.5">
                {bird.commonName}{' '}
                <span className="text-base sm:text-xl font-normal italic text-stone-300">
                  ({bird.scientificName})
                </span>
              </h1>
            </div>
            <span className="px-2.5 py-1 bg-stone-900 border border-stone-600 text-xs font-mono text-stone-200">
              {bird.seasonBadge}
            </span>
          </div>

          {/* Slide 2-Column Body */}
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Photographic Plate + Data Table */}
            <div className="lg:col-span-5 space-y-5">
              <figure className="bg-white border border-stone-400 p-2.5 shadow-sm">
                <div className="aspect-[4/3] bg-stone-200 overflow-hidden border border-stone-300">
                  <img
                    src={bird.image}
                    alt={bird.commonName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="pt-2.5 px-1 flex items-center justify-between gap-2 text-[11px] font-mono text-stone-600">
                  <span>
                    FIG. {slideNum} — {bird.commonName.toUpperCase()}
                  </span>
                  <span>{bird.photoCredit}</span>
                </figcaption>
              </figure>

              {/* Static Reference Data Table */}
              <div className="border border-stone-400 bg-white">
                <div className="bg-stone-200 border-b border-stone-400 px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider text-stone-800">
                  Quick Taxonomic &amp; Field Data
                </div>
                <dl className="divide-y divide-stone-200 text-xs">
                  <div className="p-3 grid grid-cols-3 gap-2">
                    <dt className="font-mono font-bold text-stone-600 uppercase">Colloquial</dt>
                    <dd className="col-span-2 font-serif text-stone-900">“{bird.nickname}”</dd>
                  </div>
                  <div className="p-3 grid grid-cols-3 gap-2">
                    <dt className="font-mono font-bold text-stone-600 uppercase">Dimensions</dt>
                    <dd className="col-span-2 text-stone-800">{bird.sizeSummary}</dd>
                  </div>
                  <div className="p-3 grid grid-cols-3 gap-2">
                    <dt className="font-mono font-bold text-stone-600 uppercase">Winter Odds</dt>
                    <dd className="col-span-2 font-semibold text-stone-900">
                      {bird.winterSpotOdds}
                    </dd>
                  </div>
                  <div className="p-3 grid grid-cols-3 gap-2">
                    <dt className="font-mono font-bold text-stone-600 uppercase">Vocalization</dt>
                    <dd className="col-span-2 text-stone-800">{bird.soundCue}</dd>
                  </div>
                  <div className="p-3 grid grid-cols-3 gap-2">
                    <dt className="font-mono font-bold text-stone-600 uppercase">Park Routes</dt>
                    <dd className="col-span-2 text-stone-800">{bird.corridors.join('; ')}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Column: Structured Lecture Notes */}
            <div className="lg:col-span-7 space-y-6 font-serif">
              {/* Section I */}
              <section className="space-y-2">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-stone-800 border-b border-stone-300 pb-1">
                  I. Diagnostic Field Identification Marks
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-stone-800 leading-relaxed">
                  {bird.quickIdMarks.map((mark, idx) => (
                    <li key={idx}>{mark}</li>
                  ))}
                </ul>
                <div className="mt-2 bg-stone-200/70 border-l-4 border-stone-700 p-3 text-xs sm:text-sm text-stone-800">
                  <strong className="font-mono text-xs uppercase tracking-wide">
                    Similar Species Caution:{' '}
                  </strong>
                  {bird.lookalikeTip}
                </div>
              </section>

              {/* Section II */}
              <section className="space-y-2">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-stone-800 border-b border-stone-300 pb-1">
                  II. Greater Yellowstone &amp; NW Wyoming Regional Notes
                </h2>
                <p className="text-sm sm:text-base text-stone-800 leading-relaxed">
                  {bird.nwWyomingSecret}
                </p>
              </section>

              {/* Section III */}
              <section className="space-y-2">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-stone-800 border-b border-stone-300 pb-1">
                  III. Winter Ecology &amp; Overwintering Strategy
                </h2>
                <p className="text-sm sm:text-base text-stone-800 leading-relaxed">
                  {bird.winterSurvival}
                </p>
              </section>

              {/* Section IV */}
              <section className="space-y-2">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-stone-800 border-b border-stone-300 pb-1">
                  IV. Suggested Tour Interpretive Excerpt
                </h2>
                <blockquote className="bg-amber-50 border border-amber-300 p-4 italic text-sm sm:text-base text-stone-900 leading-relaxed">
                  {bird.guestHook}
                </blockquote>
              </section>
            </div>
          </div>

          {/* Slide Bottom Prev/Next Strip */}
          <div className="bg-stone-200/80 border-t border-stone-300 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div>
              {prevBird ? (
                <Link
                  href={`/old-school/${prevBird.id}`}
                  className="inline-flex items-center gap-1.5 text-stone-800 hover:text-amber-800 font-bold"
                >
                  <ArrowLeft className="w-4 h-4" />
                  SLIDE #{String(index).padStart(2, '0')}: {prevBird.commonName.toUpperCase()}
                </Link>
              ) : (
                <Link
                  href="/old-school"
                  className="inline-flex items-center gap-1.5 text-stone-700 hover:text-stone-900"
                >
                  <ArrowLeft className="w-4 h-4" />
                  RETURN TO MASTER INDEX
                </Link>
              )}
            </div>

            <div>
              {nextBird ? (
                <Link
                  href={`/old-school/${nextBird.id}`}
                  className="inline-flex items-center gap-1.5 text-stone-900 hover:text-amber-800 font-bold"
                >
                  SLIDE #{String(index + 2).padStart(2, '0')}: {nextBird.commonName.toUpperCase()}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <Link
                  href="/old-school"
                  className="inline-flex items-center gap-1.5 text-emerald-800 font-bold"
                >
                  END OF DECK · BACK TO INDEX
                  <Grid className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </article>

        {/* Numbered Slide Jump Bar */}
        <div className="bg-white border border-stone-400 p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-stone-600 uppercase">
            <span>Direct Slide Tray Selector</span>
            <Link href="/old-school" className="underline hover:text-stone-900">
              Full Species Table of Contents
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
                  className={`w-9 h-8 flex items-center justify-center font-mono text-xs border transition ${
                    active
                      ? 'bg-stone-900 text-amber-400 border-stone-900 font-bold'
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border-stone-300'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Contrast Banner Inviting User to Try New School */}
        <div className="bg-stone-900 text-stone-100 border-2 border-stone-950 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="text-xs font-mono uppercase tracking-wider text-amber-400">
              Want to actually test your memory before tour day?
            </div>
            <p className="text-xs sm:text-sm text-stone-300">
              Switch from static slides to <strong>New School Mode</strong> for spaced-repetition
              sighting rounds and guest storytelling scenarios.
            </p>
          </div>
          <Link
            href="/new-school"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-teal-400 hover:bg-teal-300 text-slate-950 font-sans font-bold text-xs sm:text-sm transition shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            Launch New School App →
          </Link>
        </div>
      </main>
    </div>
  );
}
