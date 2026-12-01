# Yellowstone Bird Host · Snowmobile Guide Training

An interactive bird identification, vocalization, and NW Wyoming storytelling web application built for winter snowmobile tour guides in **Yellowstone National Park**.

## Highlights

- **85 Yellowstone Winter Bird Species (Grouped by Park Abundance)**
  - **Common (27 species)** · **Less Common (38 species)** · **Rare (20 species)**
  - Includes `(late March)` early-returning spring vanguards (*Mountain Bluebird*, *Red-winged Blackbird*, *Western Meadowlark*, *Killdeer*, *Sandhill Crane*).
- **Studio-Mastered Bird Calls for All 85 Species**
  - Curated from the **NPS Yellowstone Sound Library**, **Xeno-Canto**, **British Library Wildlife Sound Archive**, and **iNaturalist Research Grade**, loudness-normalized (`-16 LUFS`) for instant playback, with a live `/api/song` fallback route.
- **Old School & New School Learning Modes**
  - **Old School (`/old-school`)**: Filterable 85-species Master Index + 85 dedicated static species reference slides (`/old-school/[slug]`).
  - **New School (`/new-school`)**: Corridor & abundance-filtered Story Cards, **Winter Spotter** visual/lore/audio quiz with spaced repetition, and **Trail Host** guest-question scenarios.
- **3 Global Visual Themes**
  - Discreet theme switcher (`1990s (blue)`, `1990s (purple)`, and `Modern`) persisted across every page.

## Local Development

```bash
npm install
npm run dev
```
