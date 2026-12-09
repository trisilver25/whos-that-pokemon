import type { CSSProperties } from 'react'
import { cn } from '../lib/cn'

type SilhouetteStageProps = {
  artwork?: string | null
  name?: string | null
  loading: boolean
  revealed: boolean
  error: boolean
}

export function SilhouetteStage({
  artwork,
  name,
  loading,
  revealed,
  error,
}: SilhouetteStageProps) {
  return (
    <div className={cn('relative flex items-center justify-center', revealed ? 'py-1 sm:py-2' : 'py-2 sm:py-3')}>
      <div
        aria-hidden
        className={cn(
          'absolute aspect-square rounded-full bg-spotlight-strong/45 blur-2xl',
          revealed
            ? 'w-[min(74vw,34dvh)] sm:w-[min(38dvh,440px)]'
            : 'w-[min(84vw,42dvh)] sm:w-[min(44dvh,500px)]',
        )}
      />

      <div
        className={cn(
          'relative grid aspect-square place-items-center rounded-full',
          revealed
            ? 'w-[min(68vw,30dvh)] sm:w-[min(34dvh,400px)]'
            : 'w-[min(78vw,38dvh)] sm:w-[min(40dvh,460px)]',
          'bg-[radial-gradient(circle_at_50%_38%,#f2fcff_0%,#d7f2ff_45%,#a5ddf6_75%,#7cc7e8_100%)]',
          'ring-4 ring-white/60',
          'shadow-[inset_0_-12px_30px_rgba(30,42,90,0.18),0_18px_40px_rgba(60,5,5,0.35)]',
        )}
      >
        <div
          aria-hidden
          className="absolute inset-3 rounded-full border-2 border-dashed border-white/70"
        />

        {loading && (
          <div role="status" className="flex flex-col items-center gap-2 text-silhouette">
            <span aria-hidden className="animate-pulse text-7xl font-extrabold">
              ?
            </span>
            <span className="text-sm font-extrabold tracking-wide text-silhouette/70">
              Loading Pokémon…
            </span>
          </div>
        )}

        {!loading && error && (
          <span aria-hidden className="text-7xl font-extrabold text-silhouette">
            !
          </span>
        )}

        {!loading && !error && artwork && (
          <div className="relative flex h-[78%] w-[78%] items-center justify-center">
            {revealed ? (
              <img
                key={`reveal-${name}`}
                src={artwork}
                alt={name ? `Official artwork of ${name}` : 'The revealed Pokémon'}
                className="animate-pop-in h-full w-full object-contain drop-shadow-[0_18px_22px_rgba(10,20,50,0.3)]"
              />
            ) : (
              <>
                <div
                  aria-hidden
                  className="silhouette-mask animate-float h-full w-full"
                  style={
                    {
                      '--silhouette-url': `url("${artwork}")`,
                    } as CSSProperties
                  }
                />
                <img
                  aria-hidden
                  src={artwork}
                  alt=""
                  className="silhouette-fallback animate-float h-full w-full object-contain"
                />
                <span className="sr-only">Silhouette of a mystery Pokémon.</span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
