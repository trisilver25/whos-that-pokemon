import { cn } from '../lib/cn'

type LogoProps = {
  size?: 'sm' | 'lg'
  className?: string
}

export function Logo({ size = 'lg', className }: LogoProps) {
  if (size === 'sm') {
    return (
      <span
        className={cn(
          'logo-outline font-display whitespace-nowrap text-base tracking-wide sm:text-2xl',
          className,
        )}
      >
        Who's That Pokémon?
      </span>
    )
  }

  return (
    <h1
      aria-label="Who's That Pokémon?"
      className={cn('font-display text-center leading-[1.05] tracking-wide', className)}
    >
      <span className="logo-outline inline-block text-[clamp(2.6rem,7.2vw,4.75rem)]">
        Who's That
      </span>{' '}
      <span className="logo-outline inline-block text-[clamp(2.6rem,7.2vw,4.75rem)]">
        Pokémon?
      </span>
    </h1>
  )
}
