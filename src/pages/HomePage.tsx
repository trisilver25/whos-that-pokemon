import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { Logo } from '../components/Logo'
import { OverviewModal } from '../components/OverviewModal'
import { PageBackground } from '../components/PageBackground'

export function HomePage() {
  const navigate = useNavigate()
  const [overviewOpen, setOverviewOpen] = useState(false)
  const overviewButtonRef = useRef<HTMLButtonElement>(null)

  const closeOverview = () => {
    setOverviewOpen(false)
    window.requestAnimationFrame(() => overviewButtonRef.current?.focus())
  }

  return (
    <PageBackground>
      <main className="animate-rise-in mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
        <Logo />

        <p className="mt-5 max-w-md text-base font-bold text-balance text-cream/90 sm:mt-7 sm:text-lg">
          Guess the Pokémon hiding in the silhouette. One guess. Endless Pokémon.
        </p>

        <div className="mt-8 flex w-full max-w-xs flex-col gap-4 sm:mt-10 sm:max-w-sm">
          <Button size="lg" onClick={() => navigate('/play')}>
            Play
          </Button>
          <Button
            ref={overviewButtonRef}
            size="lg"
            variant="secondary"
            onClick={() => setOverviewOpen(true)}
          >
            Overview
          </Button>
        </div>

        <p className="mt-10 text-xs font-semibold text-cream/60">
          Generation 1 · Data and artwork from{' '}
          <a
            href="https://pokeapi.co"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-cream/40 underline-offset-2 hover:text-cream"
          >
            PokéAPI
          </a>
        </p>
      </main>

      {overviewOpen && <OverviewModal onClose={closeOverview} />}
    </PageBackground>
  )
}
