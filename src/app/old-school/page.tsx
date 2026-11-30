import React from 'react';
import Link from 'next/link';
import { BIRDS, BirdSpecies } from '@/data/birds';
import { ArrowLeft, ArrowRight, BookOpen, FileText, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Old School Slide Library · Index | Yellowstone Bird Training',
  description:
    'Static slide-deck reference library and species index for Yellowstone National Park snowmobile tour guides.',
};

function SlideIndexTable({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: { bird: BirdSpecies; slideNumber: number }[];
}) {
  return (
    <section className="space-y-4">
      <div className="border-b-2 border-stone-800 pb-2 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-serif font-bold text-stone-900 tracking-tight">{title}</h2>
        <span className="text-xs font-mono uppercase tracking-wider text-stone-600">
          {subtitle}
        </span>
      </div>

      <div className="bg-white border border-stone-300 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-200/80 border-b border-stone-300 text-[11px] font-mono uppercase tracking-wider text-stone-700">
              <th className="py-2.5 px-3 sm:px-4 w-20">Slide</th>
              <th className="py-2.5 px-3 sm:px-4">Species &amp; Binomial</th>
              <th className="py-2.5 px-3 sm:px-4 hidden md:table-cell">Seasonal Status</th>
              <th className="py-2.5 px-3 sm:px-4 hidden lg:table-cell">Primary Corridors</th>
              <th className="py-2.5 px-3 sm:px-4 text-right">Reference</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200 text-sm">
            {items.map(({ bird, slideNumber }) => {
              const padded = String(slideNumber).padStart(2, '0');
              return (
                <tr key={bird.id} className="hover:bg-amber-50/60 transition">
                  <td className="py-3 px-3 sm:px-4 font-mono text-xs font-bold text-stone-600 align-middle">
                    #{padded}
                  </td>
                  <td className="py-3 px-3 sm:px-4 align-middle">
                    <Link
                      href={`/old-school/${bird.id}`}
                      className="flex items-center gap-3 group"
                    >
                      <img
                        src={bird.image}
                        alt={bird.commonName}
                        className="w-12 h-9 object-cover border border-stone-300 shrink-0 bg-stone-100"
                      />
                      <div>
                        <div className="font-serif font-bold text-stone-900 group-hover:text-amber-800 group-hover:underline">
                          {bird.commonName}
                        </div>
                        <div className="text-xs italic text-stone-600">{bird.scientificName}</div>
                      </div>
                    </Link>
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-xs text-stone-700 hidden md:table-cell align-middle">
                    {bird.seasonBadge}
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-xs text-stone-600 hidden lg:table-cell align-middle">
                    {bird.corridors.slice(0, 2).join(' · ')}
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-right align-middle">
                    <Link
                      href={`/old-school/${bird.id}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-100 hover:bg-stone-800 text-stone-800 hover:text-white border border-stone-300 text-xs font-mono transition"
                    >
                      Open Slide
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function OldSchoolIndexPage() {
  const numberedBirds = BIRDS.map((bird, index) => ({
    bird,
    slideNumber: index + 1,
  }));

  const winterCore = numberedBirds.filter(
    ({ bird }) => bird.seasonCategory !== 'warm-season-icon'
  );
  const warmSeasonIcons = numberedBirds.filter(
    ({ bird }) => bird.seasonCategory === 'warm-season-icon'
  );

  return (
    <div className="min-h-screen bg-[#f3efe6] text-stone-900 flex flex-col">
      {/* Top Binder Utility Bar */}
      <header className="bg-stone-900 text-stone-200 border-b-4 border-amber-700">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-stone-300 hover:text-white font-mono"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            BACK TO LANDING PAGE
          </Link>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline font-mono text-amber-400 uppercase tracking-wider">
              Course Manual · Static Edition
            </span>
            <Link
              href="/new-school"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-teal-500 hover:bg-teal-400 text-slate-950 font-sans font-bold transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Jump to New School App →
            </Link>
          </div>
        </div>
      </header>

      {/* Main Syllabus Index Sheet */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        {/* Classic Lecture Cover Banner */}
        <div className="bg-white border-2 border-stone-800 p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(41,37,36,0.9)] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-300 pb-3 text-xs font-mono text-stone-600 uppercase tracking-widest">
            <span>Dept. of Winter Guide Instruction · NW Wyoming</span>
            <span> Manual No. YNP-AV-20 · 20 Reference Slides</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 leading-tight">
              Yellowstone Avian Study Deck: Master Species Index
            </h1>
            <p className="text-sm sm:text-base text-stone-700 max-w-3xl leading-relaxed font-serif">
              Welcome to the <strong>Old School Static Slide Library</strong>. Review each bird
              species sequentially like a traditional classroom slide lecture, or select any
              individual species plate from the index below for static taxonomy, field marks, and
              regional notes.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href={`/old-school/${BIRDS[0].id}`}
              className="inline-flex items-center gap-2 px-5 py-3 bg-stone-900 hover:bg-stone-800 text-white font-mono text-xs sm:text-sm uppercase tracking-wider transition shadow"
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              Start Linear Slide Deck (Slide #01: {BIRDS[0].commonName})
              <ArrowRight className="w-4 h-4" />
            </Link>

            <span className="text-xs font-mono text-stone-500 flex items-center gap-1.5">
              <FileText className="w-4 h-4" />
              Static reference pages · No timers, XP, or quizzes
            </span>
          </div>
        </div>

        {/* Part I Table */}
        <SlideIndexTable
          title="Part I. Winter Snowmobile-Season Core Species"
          subtitle="Slides #01 – #15 · Active Dec–Mar Residents & Arctic Visitors"
          items={winterCore}
        />

        {/* Part II Table */}
        <SlideIndexTable
          title="Part II. Warm-Season Park Icons Frequently Asked About on Tour"
          subtitle="Slides #16 – #20 · Nests & Regional Lore Referenced in Winter"
          items={warmSeasonIcons}
        />

        {/* Thumbnail Slide Contact Sheet */}
        <section className="space-y-4 pt-2">
          <div className="border-b-2 border-stone-800 pb-2 flex items-baseline justify-between">
            <h2 className="text-xl font-serif font-bold text-stone-900">
              Visual Slide Carousel Sheet (All 20 Plates)
            </h2>
            <span className="text-xs font-mono text-stone-600 uppercase">Click any slide frame</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {numberedBirds.map(({ bird, slideNumber }) => (
              <Link
                key={bird.id}
                href={`/old-school/${bird.id}`}
                className="group bg-white border border-stone-400 p-2 shadow-sm hover:border-stone-900 hover:shadow transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-stone-500 mb-1">
                    <span>SLIDE {String(slideNumber).padStart(2, '0')}</span>
                    <span>35MM</span>
                  </div>
                  <div className="aspect-[4/3] bg-stone-200 overflow-hidden border border-stone-300">
                    <img
                      src={bird.image}
                      alt={bird.commonName}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                </div>
                <div className="pt-2">
                  <div className="text-xs font-serif font-bold text-stone-900 truncate group-hover:underline">
                    {bird.commonName}
                  </div>
                  <div className="text-[10px] italic text-stone-600 truncate">
                    {bird.scientificName}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-300 bg-stone-200/70 py-5 px-4 sm:px-6 text-xs font-mono text-stone-600">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>YNP SNOWMOBILE GUIDE TRAINING · STATIC SLIDE ARCHIVE (20 PLATES)</span>
          <Link href="/new-school" className="text-stone-900 underline hover:text-amber-800">
            Prefer interactive games &amp; scenarios? Open New School Mode →
          </Link>
        </div>
      </footer>
    </div>
  );
}
