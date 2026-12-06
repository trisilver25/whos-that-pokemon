import { useEffect, useRef } from 'react'
import { Button } from './Button'

type OverviewModalProps = {
  onClose: () => void
}

const STEPS = [
  {
    title: 'Study the silhouette',
    body: 'A Generation 1 Pokémon is hiding in the spotlight. Look closely — no hints.',
  },
  {
    title: 'Type your guess',
    body: 'Enter the name and hit Guess. Spelling is forgiving, so don’t sweat the apostrophes.',
  },
  {
    title: 'One guess only',
    body: 'Right or wrong, the answer is revealed with its official artwork and a Pokédex fact.',
  },
  {
    title: 'Play again',
    body: 'Hit Play Again for another random Pokémon. The quiz never ends — keep going as long as you like.',
  },
]

export function OverviewModal({ onClose }: OverviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="overview-title"
      onCancel={onClose}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-auto w-[min(92vw,34rem)] rounded-[2rem] border-4 border-ink bg-cream p-0 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
    >
      <div className="animate-rise-in relative p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close overview"
          className="absolute top-3 right-3 grid size-10 place-items-center rounded-full border-2 border-ink bg-white/70 text-xl leading-none font-bold transition hover:bg-white"
        >
          ✕
        </button>

        <p className="text-sm font-extrabold tracking-widest text-title-red uppercase">Overview</p>
        <h2 id="overview-title" className="mt-1 text-3xl font-extrabold sm:text-4xl">
          How to play
        </h2>

        <ol className="mt-6 space-y-4">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-gold text-base font-extrabold">
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg leading-tight font-extrabold">{step.title}</h3>
                <p className="mt-0.5 text-sm leading-relaxed font-semibold text-ink/70">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 rounded-2xl border-2 border-ink/15 bg-ink/5 px-4 py-3 text-sm font-semibold text-ink/70">
          Generation 1 · 151 Pokémon · Data and artwork from{' '}
          <a
            href="https://pokeapi.co"
            target="_blank"
            rel="noreferrer"
            className="text-title-red underline decoration-title-red/30 underline-offset-2 hover:decoration-title-red"
          >
            PokéAPI
          </a>
        </div>

        <Button onClick={onClose} className="mt-5 w-full">
          Got it
        </Button>
      </div>
    </dialog>
  )
}
