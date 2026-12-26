import { currentlyLearning, skillCategories } from '../data/portfoliodata'

// Pulls real skills & learning topics from portfoliodata so the ticker stays in sync
const marqueeItems = [
  ...skillCategories.flatMap((category) => category.skills),
  ...currentlyLearning,
]

export default function TechMarquee() {
  // Duplicate items once so the CSS loop wraps seamlessly with zero jump
  const track = [...marqueeItems, ...marqueeItems]

  return (
    <div
      aria-label="Technologies and focus areas"
      className="relative overflow-hidden border-y border-zinc-200/80 bg-white/70 py-4 backdrop-blur-xs dark:border-zinc-800/80 dark:bg-zinc-900/50"
    >
      {/* Left & right soft fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-zinc-50 to-transparent sm:w-28 dark:from-zinc-950"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-zinc-50 to-transparent sm:w-28 dark:from-zinc-950"
      />

      <div className="marquee-track flex w-max items-center gap-8 pr-8 hover:[animation-play-state:paused]">
        {track.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-3 font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 transition-colors hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-indigo-500/70 dark:bg-indigo-400/70"
            />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
