import React from 'react';
import Link from 'next/link';
import { BIRDS } from '@/data/birds';
import {
  ArrowRight,
  Binoculars,
  BookOpen,
  Check,
  Flame,
  Library,
  MessageSquareQuote,
  MountainSnow,
  Sparkles,
} from 'lucide-react';

export default function LandingChoicePage() {
  const previewBirds = BIRDS.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Top Bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-amber-400 p-0.5">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <MountainSnow className="w-4 h-4 text-teal-300" />
              </div>
            </div>
            <div>
              <span className="text-sm sm:text-base font-extrabold tracking-tight text-white">
                Yellowstone Bird Host
              </span>
              <span className="hidden sm:inline text-xs text-slate-400 ml-2">
                · Snowmobile Guide Field Academy
              </span>
            </div>
          </div>

          <span className="text-xs font-medium text-slate-400">
            20 Greater Yellowstone Species · NW Wyoming Lore
          </span>
        </div>
      </header>

      {/* Main Hero & Dual Choice Cards */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-12">
        {/* Hero Intro */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-semibold text-teal-300">
            <MountainSnow className="w-3.5 h-3.5 text-amber-400" />
            Yellowstone National Park · Winter Tour Guide Training
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Choose How You Want to Learn the Park’s Birds
          </h1>
          <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
            Same 20 Greater Yellowstone species and northwest Wyoming winter insights—pick the
            classic static slide binder or jump into the modern interactive trainer.
          </p>
        </div>

        {/* Two Choice Cards: Old School vs. New School */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* OLD SCHOOL CARD */}
          <Link
            href="/old-school"
            className="group relative rounded-3xl bg-[#f3efe6] text-stone-900 border-2 border-stone-400 hover:border-amber-500 p-6 sm:p-8 shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2 border-b-2 border-stone-800 pb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-stone-900 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
                  <Library className="w-3.5 h-3.5" />
                  Old School
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-stone-600">
                  Manual No. YNP-AV-20
                </span>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                  The Static Slide Deck &amp; Reference Library
                </h2>
                <p className="text-sm sm:text-base font-serif text-stone-700 leading-relaxed">
                  Classic classroom-style learning. Browse a complete Master Species Index and click
                  slide-by-slide through 20 structured static reference pages.
                </p>
              </div>

              {/* Mini Slide Preview Strip */}
              <div className="bg-white border border-stone-300 p-3.5 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-stone-500 uppercase">
                  <span>Sample Syllabus Plates</span>
                  <span>Slides #01 – #20</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm font-serif text-stone-800">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-stone-800 shrink-0 mt-0.5" />
                    <span>
                      <strong>Master Index Page</strong> organizing winter-resident core species and
                      warm-season park icons
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-stone-800 shrink-0 mt-0.5" />
                    <span>
                      <strong>20 Dedicated Static Species Slides</strong> with taxonomy tables,
                      numbered field marks, and sequential Prev / Next controls
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-stone-800 shrink-0 mt-0.5" />
                    <span>
                      Quiet, distraction-free reading—no streaks, XP bars, or quiz rounds
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-stone-300 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-stone-600 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                Index + 20 Static Slides
              </span>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 group-hover:bg-amber-700 text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition">
                Open Slide Library
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </span>
            </div>
          </Link>

          {/* NEW SCHOOL CARD */}
          <Link
            href="/new-school"
            className="group relative rounded-3xl bg-gradient-to-b from-slate-900/95 to-slate-950/95 text-white border-2 border-teal-400/50 hover:border-amber-400 p-6 sm:p-8 shadow-2xl shadow-teal-950/30 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
          >
            {/* Subtle glow accent */}
            <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-teal-400/15 blur-3xl" />

            <div className="relative space-y-5">
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-400/20 border border-teal-400/40 text-teal-200 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  New School
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  Interactive Trainer
                </span>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Interactive Story Cards, Spotter &amp; Trail Host
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Built so training never feels like memorizing high-school chemistry. Learn by
                  playing rapid river-steam sighting rounds and coaching real guest moments.
                </p>
              </div>

              {/* Feature Highlights Box */}
              <div className="bg-slate-950/75 border border-slate-800 rounded-2xl p-4 space-y-2.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
                  3 Interactive Modes Inside
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <Binoculars className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Winter Spotter Arcade:</strong> Photo sightings + reverse local-lore
                      challenges powered by smart spaced repetition
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MessageSquareQuote className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Trail Host Simulator:</strong> Practice answering real guest questions
                      at 10 Yellowstone snowmobile pullouts
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Corridor Story Deck:</strong> Filter by tour route, earn XP &amp;
                      Guide Ranks, and track 3-star mastery on your device
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="relative pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">
                Instant access · Saves locally
              </span>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-400 to-emerald-400 group-hover:from-amber-300 group-hover:to-teal-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-teal-500/20 transition">
                Launch New School App
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </span>
            </div>
          </Link>
        </div>

        {/* Preview Strip of Species Covered */}
        <div className="pt-2 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span className="uppercase tracking-wider font-semibold">
              Featured Greater Yellowstone Species Inside Both Modes
            </span>
            <span>Trumpeter Swan · American Dipper · Great Gray Owl + 17 more</span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {previewBirds.map((bird) => (
              <div
                key={bird.id}
                className="relative h-24 rounded-2xl overflow-hidden border border-slate-800/90 bg-slate-950"
              >
                <img
                  src={bird.image}
                  alt={bird.commonName}
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <span className="absolute bottom-1.5 left-2 right-2 text-[11px] font-bold text-white truncate">
                  {bird.commonName}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800/70 py-5 px-4 sm:px-6 text-xs text-slate-400 text-center">
        Yellowstone National Park Snowmobile Guide Training · Switch freely between Old School and
        New School anytime.
      </footer>
    </div>
  );
}
