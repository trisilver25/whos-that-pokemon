# Who's That Pokémon?

A fan-made silhouette quiz built with React, TypeScript, Vite, and Tailwind CSS. A Generation 1 Pokémon hides in a light-blue spotlight; you get one guess, then the answer is revealed with its official home artwork, types, and a Pokédex fact from [PokéAPI](https://pokeapi.co).

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the Vite dev server         |
| `npm run build`   | Type-check and build for production |
| `npm run preview` | Preview the production build      |
| `npm run lint`    | Run Oxlint                        |

## How it works

- **Home (`/`)** — title-card landing page with Play and an Overview modal.
- **Play (`/play`)** — endless Gen 1 quiz. Each round picks a random Pokémon from the original 151, avoiding repeats until the pool is exhausted.
- **One guess per Pokémon.** The answer, artwork, types, flavor text, and a points chip (`+1 point` / `+0 points`) appear inline. **Next** loads another Pokémon; **Finish** ends the run.
- **Scoring** — the top row shows a running score and a `Finish` button (enabled after the first answered guess). Correct guesses add 1 point; fully wrong guesses are tracked as misses. Skipping isn’t possible, and finishing mid-question ignores the unanswered Pokémon.
- **Results** — finishing shows a final card with `X / Y`, percentage, and a missed list (`You typed: ...`) or a `Pokémon Professor!` perfect-score state. **Done** (or Enter) returns to Home and starts a fresh session.
- Guesses are normalized (case, punctuation, spacing) and a few aliases are accepted for names like Farfetch'd, Mr. Mime, and Nidoran♀/♂.
- Data and artwork come from PokéAPI at runtime and are cached in `localStorage` for 30 days. A background prefetch warms up the next Pokémon.

## Project structure

```
src/
├── components/       # Buttons, logo, modal, stage, guess form, reveal/final score UI
├── hooks/useQuiz.ts  # Quiz/session state machine, scoring, random queue
├── lib/              # PokéAPI cache, guess normalization, type colors
├── pages/            # Home and Play routes
└── types/            # Shared Pokémon types
```

## Notes

- Pokémon and Pokémon character names are trademarks of Nintendo, Game Freak, and The Pokémon Company. This is an unofficial fan project with no affiliation.
- Artwork and data are provided by PokéAPI.
