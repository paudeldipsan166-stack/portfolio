import { motion } from 'framer-motion'
import {
  BookOpen,
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react'
import { currentlyLearning, skillCategories } from '../data/portfoliodata'
import SectionHeading from './SectionHeading'

// Object lookup map: links each category title to its matching Lucide icon
const categoryIcons = {
  Frontend: Layout,
  Backend: Server,
  Programming: Terminal,
  Database: Database,
  Tools: Wrench,
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-zinc-200/80 bg-zinc-100/50 py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-zinc-900/30"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills & Stack"
          title="Technologies I work with."
          subtitle="Core tools and languages I use to build projects, grouped by area—always growing through hands-on learning."
        />

        {/* Balanced 3x2 grid on desktop: 5 skill categories + 1 Currently Learning card */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.title] || Code2

            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs transition-[border-color,box-shadow] duration-300 hover:border-indigo-300/80 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500/40"
              >
                {/* Subtle top highlight sheen on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-indigo-500/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 transition group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:bg-zinc-800 dark:text-zinc-300 dark:group-hover:bg-indigo-500/15 dark:group-hover:text-indigo-400">
                    <Icon size={19} />
                  </div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    {category.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {category.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs font-medium text-zinc-800 dark:border-zinc-700/80 dark:bg-zinc-950/70 dark:text-zinc-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}

          {/* 6th Card: Currently Learning (visually highlighted) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: skillCategories.length * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-2xl border border-indigo-200 bg-linear-to-br from-indigo-50 via-white to-sky-50/70 p-6 shadow-xs transition-shadow hover:shadow-md dark:border-indigo-500/30 dark:from-indigo-950/40 dark:via-zinc-900 dark:to-sky-950/20"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-500/25 dark:bg-indigo-500">
                <BookOpen size={19} />
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                  Currently Learning
                </h3>
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Topics I’m actively practicing and exploring right now.
            </p>

            <ul className="mt-5 space-y-2.5">
              {currentlyLearning.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <Sparkles
                    size={14}
                    className="mt-1 shrink-0 text-indigo-600 dark:text-indigo-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  )
}