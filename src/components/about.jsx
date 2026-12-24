import profilePhoto from '../assets/profile.jpeg'
import { motion } from 'framer-motion'
import { Compass, Download, GraduationCap, MapPin } from 'lucide-react'
import { profile } from '../data/portfoliodata'
import SectionHeading from './SectionHeading'

const quickFacts = [
  {
    label: 'Location',
    value: profile.location,
    icon: MapPin,
  },
  {
    label: 'Education',
    value: 'B.Sc. CSIT',
    icon: GraduationCap,
  },
  {
    label: 'Focus',
    value: 'Full-Stack & AI/ML',
    icon: Compass,
  },
]

const interests = [
  'Web Development',
  'Programming',
  'Artificial Intelligence',
  'Machine Learning',
  'Technology',
]

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Curious mind, builder at heart."
          subtitle="A little bit about who I am, how I started coding, and where I’m headed."
        />

        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Photo Placeholder + Quick Facts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <img
                src={profilePhoto}
                alt={profile.name}
                className="aspect-square w-full rounded-xl object-cover object-top"
              />
            </div>

            {/* Quick Facts Row */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {quickFacts.map((fact) => {
                const Icon = fact.icon
                return (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <Icon
                      size={16}
                      className="text-indigo-600 dark:text-indigo-400"
                    />
                    <p className="mt-2 text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                      {fact.label}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {fact.value}
                    </p>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Right Column: Biography, Interests & Download CV */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {profile.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Core Interests */}
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Core Interests
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            {/* Download CV Button */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={profile.cvUrl}
                download
                className="group inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-indigo-400 dark:focus:ring-offset-zinc-950"
              >
                <Download
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5"
                />
                Download CV
              </a>

              <span className="text-xs text-zinc-500 dark:text-zinc-500">
                Place <code className="font-mono">Dipsan-Paudel-CV.pdf</code> inside <code className="font-mono">public/</code>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}