# Yellowstone Bird Host · Snowmobile Guide Training

An interactive field training and storytelling web application designed for snowmobile tour guides operating in **Yellowstone National Park** and **Northwest Wyoming**.

Instead of dry textbook memorization, **Yellowstone Bird Host** trains guides on memorable local wildlife stories, 3-second winter river-steam identification cues, and engaging ways to answer real guest questions along park snowmobile corridors.

## Features

- **20 Greater Yellowstone Bird Species (Winter-First)**
  - **15 Core Winter Sled-Season Species** guides actually spot Dec–Mar (Trumpeter Swan, American Dipper, Barrow's Goldeneye, Common Raven, Bald Eagle, Clark's Nutcracker, Canada Jay, Black-billed Magpie, Great Gray Owl, Rough-legged Hawk, Golden Eagle, Mountain Chickadee, Townsend's Solitaire, Bufflehead, Pine Grosbeak).
  - **5 Iconic Warm-Season Species Guests Always Ask About** in winter (Osprey canyon pinnacle nests, Sandhill Crane, American White Pelican on Molly Islands, Harlequin Duck at LeHardy's Rapids, Peregrine Falcon).
- **Interactive Story Cards & Corridor Explorer**
  - Filter by snowmobile route (*Madison & Firehole*, *Old Faithful*, *Hayden & Lake*, *Canyon & Passes*, *Mammoth & North*).
  - Ready-to-use *"What to Tell Your Guests"* hooks, NW Wyoming insider lore, winter survival superpowers, and lookalike traps.
- **Winter Spotter Arcade Quiz**
  - Mixes visual photo sightings and reverse *"match the local lore to the bird"* rounds.
  - Smart spaced repetition prioritizes unseen and previously missed winter species, with streak bonuses and optional Binocular Hints.
- **Trail Host Scenario Simulator**
  - 10 realistic snowmobile tour pullouts where guests ask wildlife questions—guides practice choosing engaging, accurate storytelling over dry jargon or common tourist myths.
- **Zero-Friction Device Progress**
  - XP, Guide Rank progression (*Rookie Trail Guide* -> *Master Yellowstone Host*), streaks, and 3-star species mastery save automatically in `localStorage` with no login required.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deploying to Vercel

This Next.js project deploys to **Vercel** with zero configuration:
1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Click **Deploy**—all bird photographs are bundled locally under `public/birds/` for fast, offline-resilient loading in gateway towns.
