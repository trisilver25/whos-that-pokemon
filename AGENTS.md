# AGENTS.md

## Commands
- `npm run dev` — Vite dev server.
- `npm run lint` — Oxlint (`.oxlintrc.json`); no ESLint/Prettier config.
- `npm run build` — runs `tsc -b` (project refs: `tsconfig.app.json` + `tsconfig.node.json`) then `vite build`. This is the typecheck+build check; there is no `test` or separate `typecheck` script.

## Project facts
- Small single-package React 19 + TypeScript SPA (Vite 8). Routes: `/` and `/play` (`src/App.tsx`); entry: `src/main.tsx`.
- Tailwind CSS v4 is wired via `@tailwindcss/vite` and `src/index.css` (`@import 'tailwindcss'`, `@theme` tokens/custom classes). No `tailwind.config.*`.
- Game is Gen 1 only (`POKEMON_COUNT = 151`, `src/lib/pokeapi.ts`). Quiz state is in `src/hooks/useQuiz.ts` (shuffled 1–151 queue, no repeats until exhausted, request-id/init guards, prefetches next Pokémon).
- Scoring/session state also lives in `src/hooks/useQuiz.ts`: `score`, `answeredCount`, and a `missed` list (`id`, `name`, trimmed typed guess). `submitGuess` is the only place score/answered/missed change. `finish()` marks the session finished and bumps the request id so in-flight loads can't overwrite the finished screen; a Pokémon on screen with no guess is ignored. Session data is in-memory only.
- Session reset: `Done` navigates to `/`, which unmounts `PlayPage`/`useQuiz`, so score/missed reset naturally. There is no persistence (no `localStorage` for session data) and no confirm dialog.
- Play UI (`src/pages/PlayPage.tsx`): game screen shows a top row with outlined `Finish` (left, disabled until `answeredCount > 0`) and `ScorePill` (right); the top row is hidden on the final card. Rules UI is `GuessForm` → `RevealPanel` → `FinalScoreCard`.
- `src/components/RevealPanel.tsx`: result header, name/number, type chips, flavor text, then the points chip (navy fill, gold text, `+1 point` / `+0 points`), then side-by-side `Next`/`Finish`.
- `src/components/FinalScoreCard.tsx`: `Nice run!` header (gold text on navy bar) with `X / Y` and rounded `% correct`; missed list (`Missed (N)` in red, rows right-align `You typed:` with only the typed value in red, separators under the heading and rows except the last); perfect state swaps the missed list for a gold-rule banner reading `★ You're a Pokémon Professor! ★` and the header becomes `Perfect Score!`; `Done` button + Enter-to-finish.
- `src/components/ScorePill.tsx`: visual pill is `aria-hidden`; a `sr-only` polite live region announces `Score: N` on changes.
- Pokémon data/artwork loads from PokéAPI at runtime. `src/lib/pokeapi.ts` uses an in-memory promise cache and `localStorage` (`wtp:detail:v1:<id>`, 30-day TTL); failed requests clear the in-memory entry.
- Guess matching is normalized in `src/lib/normalizeGuess.ts`; accepted aliases (Nidoran♀/♂, Farfetch'd, Mr. Mime) are keyed by Pokédex ID there.

## Keyboard behavior (keep in sync with UI)
- Reveal panel action row: `ArrowLeft`/`ArrowRight` move focus between `Next` and `Finish` (wraps).
- Play screen: `ArrowUp` (outside text inputs) focuses the top-row `Finish` only when it's enabled; `ArrowDown` from that button restores focus to where the user came from.
- Final card: focus moves to the card heading on open; `Enter` triggers `Done` unless focus is on a `button`, `a`, `input`, `textarea`, or contenteditable element.

## Gotchas
- Silhouette reveal depends on a CSS mask path (`--silhouette-url` / `.silhouette-mask`) with a filter fallback (`.silhouette-fallback`) in `src/index.css` and `src/components/SilhouetteStage.tsx`; keep both working.
- The reveal state is height-constrained on purpose: `SilhouetteStage` shrinks when `revealed`, `PlayPage` tightens spacing, and `RevealPanel` uses side-by-side actions. Avoid adding vertical bulk to the revealed view.
- CI/deploy lives in `.github/workflows/deploy.yml`: on push to `main` (and manual dispatch) it runs `npm ci`, `npm run build`, copies `dist/index.html` to `dist/404.html` as the GitHub Pages SPA fallback (needed for deep links like `/play`), then deploys Pages. Any build break on `main` breaks the deploy.
- Formatting is inconsistent: most of `src/` uses no semicolons + single quotes, but `src/components/FinalScoreCard.tsx` currently uses semicolons + double quotes. No Prettier config exists; match the surrounding file rather than reformatting.
