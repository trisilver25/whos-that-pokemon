import { useRef } from 'react'
import type { KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { FinalScoreCard } from '../components/FinalScoreCard'
import { GuessForm } from '../components/GuessForm'
import { PageBackground } from '../components/PageBackground'
import { RevealPanel } from '../components/RevealPanel'
import { ScorePill } from '../components/ScorePill'
import { SilhouetteStage } from '../components/SilhouetteStage'
import { useQuiz } from '../hooks/useQuiz'

export function PlayPage() {
  const {
    status,
    pokemon,
    isCorrect,
    errorMessage,
    score,
    answeredCount,
    missed,
    submitGuess,
    nextPokemon,
    finish,
    retry,
  } = useQuiz()
  const navigate = useNavigate()
  const topFinishRef = useRef<HTMLButtonElement>(null)
  const lastFocusRef = useRef<HTMLElement | null>(null)

  const canFinish = answeredCount > 0 && status !== 'finished'

  const handlePageKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const target = event.target
    if (!(target instanceof HTMLElement)) return

    if (event.key === 'ArrowUp') {
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) return
      if (!canFinish || !topFinishRef.current) return
      if (target === topFinishRef.current) return

      lastFocusRef.current = target
      event.preventDefault()
      topFinishRef.current.focus()
      return
    }

    if (event.key === 'ArrowDown') {
      if (document.activeElement !== topFinishRef.current) return
      const previous = lastFocusRef.current
      if (!previous || !previous.isConnected) return

      event.preventDefault()
      previous.focus()
    }
  }

  return (
    <PageBackground>
      <main className="mx-auto flex min-h-dvh w-full max-w-4xl flex-col px-4 py-5 sm:px-6 sm:py-8" onKeyDown={handlePageKeyDown}>
        {status !== 'finished' && (
          <div className="flex w-full items-center justify-between gap-4">
            <Button
              ref={topFinishRef}
              variant="ghost"
              disabled={!canFinish}
              onClick={finish}
              className="border-[3px] border-cream/70 px-4 py-2 text-base"
            >
              Finish
            </Button>
            <ScorePill score={score} />
          </div>
        )}

        <div className="flex w-full flex-1 flex-col items-center justify-center py-6">
          {status === 'finished' ? (
            <FinalScoreCard
              score={score}
              answeredCount={answeredCount}
              missed={missed}
              onDone={() => navigate('/')}
            />
          ) : (
            <>
              <h1
                className={`font-display text-center text-[clamp(2.25rem,10vw,2.75rem)] leading-[1.05] tracking-wide text-cream drop-shadow-[0_3px_0_rgba(23,24,28,0.55)] sm:whitespace-nowrap sm:text-[clamp(2.5rem,5vw,3.5rem)] ${status === 'revealed' ? 'hidden sm:block' : ''}`}
              >
                <span className="block sm:inline">Who&apos;s That </span>
                <span className="block sm:inline">Pokémon?</span>
              </h1>

              <div className={`flex w-full flex-col items-center ${status === 'revealed' ? 'mt-2 sm:mt-4' : 'mt-3 sm:mt-5'}`}>
                <SilhouetteStage
                  artwork={pokemon?.artwork}
                  name={pokemon?.name}
                  loading={status === 'loading'}
                  revealed={status === 'revealed'}
                  error={status === 'error'}
                />

                <div className={`flex w-full justify-center ${status === 'revealed' ? 'mt-2 sm:mt-4' : 'mt-3 sm:mt-5'}`}>
                  {status === 'revealed' && pokemon ? (
                    <RevealPanel
                      key={pokemon.id}
                      pokemon={pokemon}
                      correct={Boolean(isCorrect)}
                      onNext={nextPokemon}
                      onFinish={finish}
                    />
                  ) : status === 'error' ? (
                    <div
                      role="alert"
                      className="animate-rise-in w-full max-w-lg rounded-[1.75rem] border-4 border-ink bg-cream p-6 text-center text-ink shadow-[0_10px_0_var(--color-ink)]"
                    >
                      <h2 className="text-2xl font-extrabold sm:text-3xl">
                        Couldn&apos;t load that Pokémon
                      </h2>
                      <p className="mt-2 text-sm font-semibold text-ink/70">
                        {errorMessage ?? 'Check your connection and try again.'}
                      </p>
                      <Button onClick={retry} className="mt-4">
                        Try Again
                      </Button>
                    </div>
                  ) : (
                    <GuessForm
                      key={pokemon?.id ?? 'loading'}
                      disabled={status !== 'guessing'}
                      onGuess={submitGuess}
                    />
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </PageBackground>
  )
}
