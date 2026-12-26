import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../data/portfoliodata'
import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

const filters = [
  { id: 'all', label: 'All Projects' },
  { id: 'featured', label: 'Featured' },
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')

  // Filter the projects array whenever activeFilter changes
  const visibleProjects =
    activeFilter === 'featured'
      ? projects.filter((project) => project.featured)
      : projects

  return (
    <section
      id="projects"
      className="border-t border-zinc-200/80 bg-zinc-100/55 py-20 sm:py-24 lg:py-28 dark:border-zinc-800/80 dark:bg-zinc-900/35"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work & ideas."
            subtitle="A collection of projects spanning web development, software fundamentals, and problem solving."
            className="mb-0"
          />

          {/* Interactive Filter Toggle */}
          <div
            role="group"
            aria-label="Filter projects"
            className="inline-flex shrink-0 self-start rounded-xl border border-zinc-200 bg-white p-1 shadow-xs sm:self-end dark:border-zinc-800 dark:bg-zinc-900"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'text-white dark:text-zinc-900'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-zinc-900 shadow-xs dark:bg-zinc-100"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Responsive 2-Column Project Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}