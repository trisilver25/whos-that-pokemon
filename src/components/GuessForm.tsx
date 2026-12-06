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
    const canHover = window.matchMedia('(hover: hover)').matches
    if (canHover) {
      inputRef.current?.focus({ preventScroll: true })
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }, [])

  const handleFocus = () => {
    const input = inputRef.current
    if (!input) return

    window.requestAnimationFrame(() => {
      const rect = input.getBoundingClientRect()
      const fullyVisible = rect.top >= 0 && rect.bottom <= window.innerHeight
      if (fullyVisible) return

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      input.scrollIntoView({
        block: 'center',
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
    })
  }

  const canSubmit = guess.trim().length > 0 && !disabled

  return (
    <form
      className="w-full max-w-md"
      onSubmit={(event) => {
        event.preventDefault()
        if (!canSubmit) return
        onGuess(guess)
      }}
    >
      <label htmlFor="guess" className="sr-only">
        Pokémon name
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <input
          ref={inputRef}
          id="guess"
          name="guess"
          type="text"
          value={guess}
          onChange={(event) => setGuess(event.target.value)}
          onFocus={handleFocus}
          disabled={disabled}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          placeholder="Type the Pokémon's name…"
          aria-label="Pokémon name"
          aria-describedby="guess-hint"
          className="h-14 w-full min-w-0 rounded-2xl border-[3px] border-ink bg-cream px-5 text-base font-bold text-ink shadow-[inset_0_3px_0_rgba(0,0,0,0.08)] placeholder:font-medium placeholder:text-[#6b5f58] focus:ring-4 focus:ring-gold/70 focus:outline-none disabled:opacity-60 sm:flex-1"
        />
        <Button type="submit" disabled={!canSubmit} className="h-14 w-full sm:w-auto sm:min-w-32">
          Guess
        </Button>
      </div>

      <p id="guess-hint" className="mt-3 text-center text-sm font-medium text-cream">
        One guess per Pokémon — spelling is forgiving.
      </p>
    </form>
  )
}
