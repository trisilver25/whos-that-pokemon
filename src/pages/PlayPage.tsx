import { Button } from '../components/Button'
import { GuessForm } from '../components/GuessForm'
import { PageBackground } from '../components/PageBackground'
import { PlayHeader } from '../components/PlayHeader'
import { RevealPanel } from '../components/RevealPanel'
import { SilhouetteStage } from '../components/SilhouetteStage'
import { useQuiz } from '../hooks/useQuiz'

export function PlayPage() {
  const { status, pokemon, isCorrect, errorMessage, submitGuess, playAgain, retry } = useQuiz()

  return (
    <PageBackground>
      <main className="mx-auto flex min-h-dvh w-full max-w-4xl flex-col items-center justify-center px-4 py-14 sm:px-6">
        <h1 className="font-display text-center text-[clamp(1.75rem,6vw,3.5rem)] leading-[1.05] tracking-wide text-balance text-cream drop-shadow-[0_3px_0_rgba(23,24,28,0.55)] md:whitespace-nowrap">
          Who's That Pokémon?
        </h1>

        <div className="mt-4 flex w-full flex-col items-center sm:mt-5">
          <SilhouetteStage
            artwork={pokemon?.artwork}
            name={pokemon?.name}
            loading={status === 'loading'}
            revealed={status === 'revealed'}
            error={status === 'error'}
          />

          <div className="mt-4 flex w-full justify-center sm:mt-5">
            {status === 'revealed' && pokemon ? (
              <RevealPanel
                key={pokemon.id}
                pokemon={pokemon}
                correct={Boolean(isCorrect)}
                onPlayAgain={playAgain}
              />
            ) : status === 'error' ? (
              <div
                role="alert"
                className="animate-rise-in w-full max-w-lg rounded-[1.75rem] border-4 border-ink bg-cream p-6 text-center text-ink shadow-[0_10px_0_var(--color-ink)]"
              >
                <h2 className="text-2xl font-extrabold sm:text-3xl">
                  Couldn't load that Pokémon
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
      </main>

      <PlayHeader />
    </PageBackground>
  )
}
