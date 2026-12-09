type ScorePillProps = {
  score: number
}

export function ScorePill({ score }: ScorePillProps) {
  return (
    <div className="shrink-0">
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Score: {score}
      </p>
      <div
        aria-hidden="true"
        className="inline-flex items-center gap-2.5 rounded-2xl border-[3px] border-gold bg-silhouette px-4 py-2 shadow-[0_4px_0_rgba(23,24,28,0.35)]"
      >
        <span className="text-xs font-extrabold tracking-[0.18em] text-cream/80 uppercase">
          Score
        </span>
        <span className="min-w-[1ch] text-center text-2xl leading-none font-extrabold text-gold sm:text-3xl">
          {score}
        </span>
      </div>
    </div>
  )
}
