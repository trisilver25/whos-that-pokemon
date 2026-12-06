import { useEffect, useRef } from 'react'
import { cn } from '../lib/cn'
import { getTypeStyle } from '../lib/typeColors'
import type { PokemonDetail } from '../types/pokemon'
import { Button } from './Button'

type RevealPanelProps = {
  pokemon: PokemonDetail
  correct: boolean
  onPlayAgain: () => void
}

export function RevealPanel({ pokemon, correct, onPlayAgain }: RevealPanelProps) {
  const panelRef = useRef<HTMLElement>(null)
  const playAgainRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Nudge the panel into view on short screens without hiding the artwork above it.
    panelRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
    })
    playAgainRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <section
      ref={panelRef}
      aria-live="polite"
      className="animate-rise-in w-full max-w-xl overflow-hidden rounded-[1.75rem] border-4 border-ink bg-cream text-ink shadow-[0_10px_0_var(--color-ink)]"
    >
      <div
        className={cn(
          'px-5 py-3 text-center text-2xl font-extrabold tracking-wide sm:text-3xl',
          correct ? 'bg-correct text-cream' : 'bg-wrong text-cream',
        )}
      >
        {correct ? 'Correct!' : 'Not quite!'}
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">{pokemon.name}</h2>
          <span className="rounded-full border-2 border-ink/15 bg-ink/5 px-2.5 py-0.5 text-sm font-extrabold text-ink/60">
            #{String(pokemon.id).padStart(3, '0')}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {pokemon.types.map((type) => (
            <span
              key={type}
              style={getTypeStyle(type)}
              className="rounded-full border-2 border-ink/20 px-3 py-1 text-xs font-extrabold tracking-wider uppercase shadow-sm"
            >
              {type}
            </span>
          ))}
        </div>

        <p className="mt-4 text-center text-[0.95rem] leading-relaxed font-semibold text-ink/80 sm:text-base">
          {pokemon.flavorText}
        </p>

        <Button ref={playAgainRef} size="lg" onClick={onPlayAgain} className="mt-5 w-full">
          Play Again
        </Button>
      </div>
    </section>
  )
}
