import { Link, useNavigate } from 'react-router-dom'
import { Button } from './Button'
import { Logo } from './Logo'

export function PlayHeader() {
  const navigate = useNavigate()

  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-4 pt-4 sm:px-6 sm:pt-6">
      <Link to="/" aria-label="Who's That Pokémon? home" className="min-w-0 rounded-lg">
        <Logo size="sm" />
      </Link>

      <Button
        variant="ghost"
        onClick={() => navigate('/')}
        className="shrink-0 px-3 py-2 text-sm sm:px-4 sm:text-lg"
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4 sm:size-5"
        >
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        Back
      </Button>
    </header>
  )
}
