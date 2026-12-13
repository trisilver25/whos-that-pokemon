import { useEffect, useRef } from "react";
import type { MissedEntry } from "../hooks/useQuiz";
import { Button } from "./Button";

type FinalScoreCardProps = {
  score: number;
  answeredCount: number;
  missed: MissedEntry[];
  onDone: () => void;
};

export function FinalScoreCard({
  score,
  answeredCount,
  missed,
  onDone,
}: FinalScoreCardProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    cardRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "nearest",
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Enter") return;
      const target = event.target;
      if (target instanceof HTMLElement) {
        if (
          target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable
        ) {
          return;
        }
      }
      onDone();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onDone]);

  const percentage =
    answeredCount > 0 ? Math.round((score / answeredCount) * 100) : 0;
  const isPerfect = answeredCount > 0 && score === answeredCount;

  return (
    <section
      ref={cardRef}
      aria-labelledby="final-score-heading"
      className="animate-rise-in w-full max-w-xl overflow-hidden rounded-[1.75rem] border-4 border-ink bg-cream text-ink shadow-[0_10px_0_var(--color-ink)]"
    >
      <div className="bg-silhouette px-5 py-3 text-center text-gold">
        <h2
          id="final-score-heading"
          ref={headingRef}
          tabIndex={-1}
          className="text-2xl font-extrabold tracking-wide outline-none sm:text-3xl"
        >
          {isPerfect ? "Perfect Score!" : "Nice run!"}
        </h2>
      </div>

      <div className="p-5 sm:p-6">
        <div className="text-center">
          <p className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {score} / {answeredCount}
          </p>
          <p className="mt-1 text-base font-bold text-ink/70">
            {percentage}% correct
          </p>
        </div>

        {isPerfect ? (
          <div className="mt-6 px-1 py-2">
            <div className="border-t-2 border-gold" />
            <p className="my-3 text-center text-lg font-extrabold tracking-[0.18em] text-silhouette uppercase sm:text-xl">
              <span aria-hidden="true" className="text-gold">
                ★{" "}
              </span>
              You're a Pokémon Professor!
              <span aria-hidden="true" className="text-gold">
                {" "}
                ★
              </span>
            </p>
            <div className="border-t-2 border-gold" />
          </div>
        ) : (
          <div className="mt-6">
            <h3 className="border-b border-ink/15 pb-2 text-sm font-extrabold tracking-wide text-title-red-deep uppercase">
              Missed ({missed.length})
            </h3>
            <ul className="max-h-52 overflow-y-auto pr-1 sm:max-h-60">
              {missed.map((entry, index) => (
                <li
                  key={`${entry.id}-${index}`}
                  className="flex items-baseline gap-x-2 gap-y-0.5 border-b border-ink/15 py-2 text-sm last:border-b-0 sm:text-base"
                >
                  <span className="w-12 shrink-0 font-bold text-ink/50">
                    #{String(entry.id).padStart(3, "0")}
                  </span>
                  <span className="min-w-0 shrink-0 font-bold text-ink">
                    {entry.name}
                  </span>
                  <span className="ml-auto min-w-0 truncate text-right text-ink">
                    You typed:{" "}
                    <span className="text-title-red-deep">
                      {entry.typed || "(no answer)"}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Button size="lg" onClick={onDone} className="mt-6 w-full">
          Done
        </Button>
      </div>
    </section>
  );
}
