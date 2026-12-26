import { motion } from 'framer-motion'
import { ExternalLink, FolderGit2, Star } from 'lucide-react'
import { GitHubIcon } from './SocialIcons'

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition-[border-color,box-shadow] duration-300 hover:border-indigo-300/80 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500/40"
    >
      {/* Subtle top shimmer accent on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-linear-to-r from-transparent via-indigo-500/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {/* Project Visual Preview Area */}
      <div className="relative aspect-16/10 overflow-hidden border-b border-zinc-200/80 bg-zinc-100 dark:border-zinc-800/80 dark:bg-zinc-950">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          /* Stylized mockup preview shown when no screenshot is set yet */
          <div
            className={`relative flex h-full w-full flex-col justify-between bg-linear-to-br ${project.accent} p-5`}
          >
            {/* Mini browser window dots */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/50 dark:bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/50 dark:bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/50 dark:bg-zinc-600" />
              </div>
              <FolderGit2
                size={18}
                className="text-zinc-500 dark:text-zinc-400"
              />
            </div>

            <div className="rounded-xl border border-white/60 bg-white/75 p-4 backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-[-2px] dark:border-zinc-700/60 dark:bg-zinc-900/75">
              <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Project Preview
              </p>
              <p className="mt-1 font-display text-base font-bold text-zinc-900 dark:text-zinc-100">
                {project.title}
              </p>
            </div>
          </div>
        )}

        {/* Optional Featured Badge */}
        {project.featured && (
          <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full border border-indigo-200/80 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 shadow-xs backdrop-blur-sm dark:border-indigo-500/40 dark:bg-zinc-900/90 dark:text-indigo-300">
            <Star size={11} className="fill-current" />
            Featured
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold tracking-tight text-zinc-900 transition group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-400">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.description}
        </p>

        {/* Technology Tags */}
        <ul className="mt-5 mb-6 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <li
              key={item}
              className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-950/70 dark:text-zinc-300"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Links Footer (mt-auto keeps buttons aligned across cards of different heights) */}
        <div className="mt-auto flex items-center gap-3 border-t border-zinc-100 pt-5 dark:border-zinc-800/80">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
          >
            <GitHubIcon size={14} />
            GitHub
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-indigo-400"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}