# Salah Guide

Learn every recitation of Salah step by step — in Arabic, with Bangla and English pronunciation and meaning.

A single-page Astro guide to every recitation in Salah — 2, 3 and 4 rakat prayers, Witr (Dua Qunut), the first and final sittings, short Surahs to choose from, and the adhkar after Salah — plus a rakat chart for the daily prayers. Each recitation shows the Arabic, Bangla and English pronunciation, and Bangla and English meaning, and you can turn each of these on or off. Every card has a "Memorized" checkmark that syncs with the memorization checklist.

## Development

### Requirements

- [Bun](https://bun.sh) 1.x (this project uses Bun, not npm)

### Getting started

```sh
bun install       # install dependencies
bun run dev       # start the dev server at http://localhost:4321
```

### Scripts

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `bun run dev`     | Start the dev server with hot reload           |
| `bun run build`   | Build the static site into `dist/`             |
| `bun run preview` | Serve the built `dist/` folder locally         |

### Stack

- [Astro](https://astro.build) — static site, one `.astro` component per UI piece
- [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite` — theme tokens live in `src/styles/main.css`
- Fonts from Fontsource: Inter (Latin), Noto Sans Bengali (Bangla), Amiri (Arabic)
- TypeScript (strict), with the `@/*` alias pointing to `src/*`

### Project structure

```
src/
  pages/        salah.astro (main guide), surahs.astro; "/" redirects to /salah
  layouts/      Base.astro (html shell, early settings script), Page.astro (header, sidebar, drawers)
  components/   Header, Hero, Sidebar, StepCard, Recitation, Settings, Checklist, …
  data/         all content: steps.ts, recitations.ts, surahs.ts, checklist.ts, tables.ts
  lib/ui.ts     shared Tailwind class strings (buttons, cards, layer-hide helpers)
  styles/       main.css — colour tokens (light/dark), utilities, practice-mode styles
  types/        TypeScript types for content and settings
```

### Editing content

All text lives in `src/data/`. To add or change a recitation, edit `recitations.ts` / `steps.ts` / `surahs.ts`. Each recitation has `ar`, `bnPron`, `enPron`, `bnMean`, `enMean` and an optional `repeat` count. To add something to the memorization checklist, add an item to `checklist.ts` whose `step` matches the card's `id`.

### Saved state

Everything is stored in the browser's `localStorage` — there is no backend:

- `salah:settings` — visible layers, text sizes, theme
- `salah:checklist` — memorized items
- `salah:practice` — practice mode on/off
- `salah:layout` — collapsed sidebar state

### Conventions

- Don't use Python to edit or generate files (see `AGENTS.md`).
- See `PLAN.md` for upcoming feature ideas.
