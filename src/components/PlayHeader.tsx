import { useNavigate } from 'react-router-dom'
import { Button } from './Button'

export function PlayHeader() {
  const navigate = useNavigate()

  return (
    <header className="absolute top-0 right-0 z-20 p-4 pt-[max(1rem,env(safe-area-inset-top))] pr-[max(1rem,env(safe-area-inset-right))] sm:p-5 sm:pt-[max(1.25rem,env(safe-area-inset-top))] sm:pr-[max(1.25rem,env(safe-area-inset-right))]">
      <Button
        variant="ghost"
        onClick={() => navigate('/')}
        className="relative border-[1.5px] border-cream/55 px-3 py-1.5 text-sm text-cream/90 before:absolute before:top-1/2 before:left-1/2 before:h-11 before:min-w-11 before:-translate-x-1/2 before:-translate-y-1/2 before:content-[''] sm:border-[3px] sm:border-cream/70 sm:px-3 sm:py-2 sm:text-sm sm:text-cream sm:before:hidden"
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        Back
      </Button>
    </header>
  )
}
