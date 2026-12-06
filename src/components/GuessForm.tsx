import { useEffect, useRef, useState } from 'react'
import { Button } from './Button'

type GuessFormProps = {
  disabled: boolean
  onGuess: (guess: string) => void
}

export function GuessForm({ disabled, onGuess }: GuessFormProps) {
  const [guess, setGuess] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true })

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }, [])

  const canSubmit = guess.trim().length > 0 && !disabled

  return (
    <form
      className="w-full max-w-xl"
      onSubmit={(event) => {
        event.preventDefault()
        if (!canSubmit) return
        onGuess(guess)
      }}
    >
      <label htmlFor="guess" className="sr-only">
        Pokémon name
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          ref={inputRef}
          id="guess"
          name="guess"
          type="text"
          value={guess}
          onChange={(event) => setGuess(event.target.value)}
          disabled={disabled}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          placeholder="Type the Pokémon's name…"
          aria-describedby="guess-hint"
          className="min-w-0 flex-1 rounded-2xl border-[3px] border-ink bg-cream px-5 py-3.5 text-lg font-bold text-ink shadow-[inset_0_3px_0_rgba(0,0,0,0.08)] placeholder:font-semibold placeholder:text-ink/40 focus:ring-4 focus:ring-gold/70 focus:outline-none disabled:opacity-60"
        />
        <Button type="submit" disabled={!canSubmit} className="sm:min-w-32">
          Guess
        </Button>
      </div>

      <p id="guess-hint" className="mt-3 text-center text-sm font-semibold text-cream/80">
        One guess per Pokémon — spelling is forgiving.
      </p>
    </form>
  )
}
