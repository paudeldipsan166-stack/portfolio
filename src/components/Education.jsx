import { motion } from 'framer-motion'
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react'
import { education } from '../data/portfoliodata'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-zinc-200/80 bg-zinc-100/50 py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-zinc-900/30"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Education"
          title="Academic journey."
          subtitle="My formal foundation in computer science, mathematics, and software engineering."
        />

        {/* Vertical Timeline */}
        <div className="relative ml-3 pl-8 sm:ml-4 sm:pl-10">
          {/* Animated timeline rail drawing downward as you scroll */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 bottom-0 left-0 w-px origin-top bg-linear-to-b from-indigo-500 via-zinc-300 to-transparent dark:from-indigo-400 dark:via-zinc-700"
          />

          <div className="space-y-8">
            {education.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Timeline Circle Icon Node */}
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    type: 'spring',
                    stiffness: 350,
                    damping: 22,
                    delay: index * 0.12 + 0.1,
                  }}
                  className="absolute -left-[48px] top-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-zinc-50 bg-indigo-600 text-white shadow-sm sm:-left-[56px] dark:border-zinc-950 dark:bg-indigo-500"
                >
                  <GraduationCap size={14} />
                </motion.span>

                {/* Education Card */}
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs transition hover:border-indigo-300/80 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500/40">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                        {item.degree}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                        <span className="font-medium text-zinc-800 dark:text-zinc-300">
                          {item.institution}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs">
                          <MapPin size={13} />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
                      <Calendar size={12} />
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>

                  {/* Achievements Placeholder List */}
                  {item.achievements?.length > 0 && (
                    <div className="mt-5 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                      <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                        Highlights &amp; Achievements
                      </p>
                      <ul className="space-y-2">
                        {item.achievements.map((achievement, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                          >
                            <Award
                              size={15}
                              className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400"
                            />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}