import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

type PageBackgroundProps = {
  children: ReactNode
  className?: string
}

export function PageBackground({ children, className }: PageBackgroundProps) {
  return (
    <div
      className={cn(
        'relative flex min-h-dvh flex-col overflow-hidden bg-title-red text-cream',
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,#ea4b3d_0%,#d62828_42%,#a41919_72%,#7a0f0f_100%)]"
      />
      <div aria-hidden className="bg-rays pointer-events-none absolute inset-0 opacity-70" />
      <div aria-hidden className="bg-halftone pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-title-red-dark/60 to-transparent"
      />
      <div className="relative z-10 flex min-h-dvh flex-col">{children}</div>
    </div>
  )
}
