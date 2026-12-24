import { useState } from 'react'
import { Layers } from 'lucide-react'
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
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work & ideas."
            subtitle="Editable sample projects showcasing full-stack web apps, databases, and AI concepts. Add more anytime in portfoliodata.js."
          />

          {/* Interactive Filter Toggle */}
          <div
            role="group"
            aria-label="Filter projects"
            className="mb-12 inline-flex self-start rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-zinc-900 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-900'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Responsive 2-Column Project Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Beginner-friendly reminder on adding projects */}
        <p className="mt-10 flex items-center justify-center gap-2 text-center text-xs text-zinc-500 dark:text-zinc-500">
          <Layers size={14} />
          To add a new project later, append an item to the{' '}
          <code className="font-mono">projects</code> array in{' '}
          <code className="font-mono">src/data/portfoliodata.js</code>.
        </p>
      </div>
    </section>
  )
}