import { forwardRef } from 'react'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'md' | 'lg'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = 'primary', size = 'md', type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-2xl border-[3px] font-bold tracking-wide transition-[transform,background-color,box-shadow,border-color] duration-150',
        'disabled:pointer-events-none disabled:opacity-60',
        size === 'lg' ? 'px-9 py-4 text-2xl sm:text-3xl' : 'px-5 py-2.5 text-lg',
        variant === 'primary' && [
          'border-ink bg-gold text-ink hover:bg-gold-bright',
          'shadow-[0_6px_0_var(--color-ink)] active:translate-y-[3px] active:shadow-[0_3px_0_var(--color-ink)]',
        ],
        variant === 'secondary' && [
          'border-ink bg-cream text-ink hover:bg-white',
          'shadow-[0_6px_0_var(--color-ink)] active:translate-y-[3px] active:shadow-[0_3px_0_var(--color-ink)]',
        ],
        variant === 'ghost' && [
          'border-cream/70 bg-transparent text-cream hover:border-cream hover:bg-white/10',
          'shadow-none',
        ],
        className,
      )}
      {...props}
    />
  )
})
