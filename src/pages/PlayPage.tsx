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
      <PlayHeader />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-4 pt-1 pb-12 sm:px-6 sm:pt-2">
        <h1 className="mt-3 font-display text-[clamp(1.6rem,5.5vw,2.6rem)] tracking-wide text-cream drop-shadow-[0_3px_0_rgba(23,24,28,0.55)] sm:mt-4">
          Who's that Pokémon?
        </h1>

        <div className="flex w-full flex-col items-center lg:mt-4 lg:grid lg:grid-cols-[minmax(0,26rem)_minmax(0,30rem)] lg:items-center lg:justify-center lg:gap-8">
          <SilhouetteStage
            artwork={pokemon?.artwork}
            name={pokemon?.name}
            loading={status === 'loading'}
            revealed={status === 'revealed'}
            error={status === 'error'}
          />

          <div className="mt-3 flex w-full justify-center sm:mt-5 lg:mt-0">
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
                className="animate-rise-in w-full max-w-xl rounded-[1.75rem] border-4 border-ink bg-cream p-6 text-center text-ink shadow-[0_10px_0_var(--color-ink)]"
              >
                <h2 className="font-display text-2xl sm:text-3xl">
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
    </PageBackground>
  )
}
