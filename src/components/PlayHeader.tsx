import { useNavigate } from 'react-router-dom'
import { Button } from './Button'

export function PlayHeader() {
  const navigate = useNavigate()

  return (
    <header className="absolute top-0 right-0 z-20 p-4 pt-[max(1rem,env(safe-area-inset-top))] pr-[max(1rem,env(safe-area-inset-right))] sm:p-5 sm:pt-[max(1.25rem,env(safe-area-inset-top))] sm:pr-[max(1.25rem,env(safe-area-inset-right))]">
      <Button
        variant="ghost"
        onClick={() => navigate('/')}
        className="px-3 py-2 text-sm"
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
