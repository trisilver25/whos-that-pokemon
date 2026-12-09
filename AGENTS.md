# AGENTS.md

## Commands
- `npm run dev` — Vite dev server.
- `npm run lint` — Oxlint (`.oxlintrc.json`); no ESLint/Prettier config.
- `npm run build` — runs `tsc -b` (project refs: `tsconfig.app.json` + `tsconfig.node.json`) then `vite build`. This is the typecheck+build check; there is no `test` or separate `typecheck` script.

## Project facts
- Small single-package React 19 + TypeScript SPA (Vite 8). Routes: `/` and `/play` (`src/App.tsx`); entry: `src/main.tsx`.
- Tailwind CSS v4 is wired via `@tailwindcss/vite` and `src/index.css` (`@import 'tailwindcss'`, `@theme` tokens/custom classes). No `tailwind.config.*`.
- Game is Gen 1 only (`POKEMON_COUNT = 151`, `src/lib/pokeapi.ts`). Quiz state is in `src/hooks/useQuiz.ts` (shuffled 1–151 queue, no repeats until exhausted, request-id/init guards, prefetches next Pokémon).
- Scoring/session state also lives in `src/hooks/useQuiz.ts`: `score`, `answeredCount`, and a `missed` list (`id`, `name`, trimmed typed guess). `finish()` marks the session finished and invalidates in-flight loads; unanswered mid-question Pokémon are ignored. Session data is in-memory only (reset on remount/reload).
- Play UI: `src/pages/PlayPage.tsx` shows the top-row `Finish` + `ScorePill`, `RevealPanel` (points chip, `Next`, `Finish`), and `FinalScoreCard` (`X / Y`, rounded %, missed list, perfect-score state, `Done` navigates home).
- Pokémon data/artwork loads from PokéAPI at runtime. `src/lib/pokeapi.ts` uses an in-memory promise cache and `localStorage` (`wtp:detail:v1:<id>`, 30-day TTL); failed requests clear the in-memory entry.
- Guess matching is normalized in `src/lib/normalizeGuess.ts`; accepted aliases (Nidoran♀/♂, Farfetch'd, Mr. Mime) are keyed by Pokédex ID there.

## Gotchas
- Silhouette reveal depends on a CSS mask path (`--silhouette-url` / `.silhouette-mask`) with a filter fallback (`.silhouette-fallback`) in `src/index.css` and `src/components/SilhouetteStage.tsx`; keep both working.
- Reveal/final controls include keyboard helpers: left/right moves focus between reveal `Next`/`Finish`, `ArrowUp` focuses the top `Finish` (and `ArrowDown` returns), and `Enter` triggers `Done` on the final card when focus is not on an interactive control.
- This workspace is a git repo but currently has no CI workflow files.
