
import { useRef } from 'react'
import profilePhoto from '../assets/profile.jpeg'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Code2, Mail, MapPin, Sparkles } from 'lucide-react'
import { profile } from '../data/portfoliodata'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons'

const socialItems = [
  {
    name: 'GitHub',
    href: profile.socials.github,
    icon: GitHubIcon,
  },
  {
    name: 'LinkedIn',
    href: profile.socials.linkedin,
    icon: LinkedInIcon,
  },
  {
    name: 'Instagram',
    href: profile.socials.instagram,
    icon: InstagramIcon,
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  // Subtle parallax depth as user scrolls down past the hero
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 20])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden py-16 sm:py-24 lg:flex lg:min-h-[calc(100vh-4rem)] lg:items-center lg:py-20"
    >
      {/* Subtle Ambient Background Effects */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* Soft dot grid */}
        <div
          className="absolute inset-0 opacity-[0.4] dark:opacity-[0.22]"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(99, 102, 241, 0.25) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        {/* Gently drifting radial glow blobs */}
        <motion.div
          animate={{ x: [0, 32, -16, 0], y: [0, 20, -10, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20"
        />
        <motion.div
          animate={{ x: [0, -28, 18, 0], y: [0, -18, 14, 0], scale: [1, 0.94, 1.08, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-1/4 bottom-0 h-64 w-64 rounded-full bg-sky-500/12 blur-3xl dark:bg-sky-500/18"
        />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Introduction & Actions */}
          <motion.div style={{ y: textY }} className="lg:col-span-7">
            {/* Availability Badge */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-xs backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </motion.div>

            {/* Name & Location */}
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-sm text-indigo-600 dark:text-indigo-400"
            >
              <span>Hi, I&apos;m {profile.name}</span>
              <span className="text-zinc-400 dark:text-zinc-600">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
                <MapPin size={14} />
                {profile.location}
              </span>
            </motion.p>

            {/* Main Headline */}
            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl lg:leading-[1.1] dark:text-zinc-50"
            >
              Building{' '}
              <span className="bg-linear-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-sky-400">
                Digital Experiences
              </span>{' '}
              Through Code.
            </motion.h1>

            {/* Short Introduction */}
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400"
            >
              {profile.shortIntro}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="group inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-indigo-400 dark:focus:ring-offset-zinc-950"
              >
                View Projects
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:focus:ring-offset-zinc-950"
              >
                <Mail size={16} />
                Contact Me
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex items-center gap-3"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                Connect
              </span>
              <div className="h-px w-8 bg-zinc-300 dark:bg-zinc-700" />
              <div className="flex items-center gap-2">
                {socialItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${profile.name}'s ${item.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400"
                    >
                      <Icon size={17} />
                    </a>
                  )
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Profile Portrait Card */}
          <motion.div
            style={{ y: portraitY }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:ml-auto lg:mr-0"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
            {/* Delicate slow-rotating orbital arc echoing the DP logo */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 360 440"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -inset-7 -z-10 hidden h-[calc(100%+3.5rem)] w-[calc(100%+3.5rem)] opacity-35 sm:block dark:opacity-45"
            >
              <ellipse
                cx="180"
                cy="220"
                rx="168"
                ry="205"
                fill="none"
                stroke="url(#heroOrbitGrad)"
                strokeWidth="1.25"
                strokeDasharray="6 10"
              />
              <defs>
                <linearGradient id="heroOrbitGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
            </motion.svg>

            {/* Soft ambient halo behind portrait */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-4xl bg-linear-to-tr from-indigo-500/20 via-sky-500/10 to-transparent blur-2xl dark:from-indigo-500/25 dark:via-sky-500/15"
            />

            {/* Outer gradient frame */}
            <div className="relative rounded-3xl bg-linear-to-br from-indigo-500/35 via-sky-500/20 to-zinc-300/30 p-px shadow-xl transition-shadow duration-300 hover:shadow-2xl dark:from-indigo-500/45 dark:via-sky-500/25 dark:to-zinc-800">
              <div className="relative overflow-hidden rounded-[23px] bg-white p-3 dark:bg-zinc-900">
                <img
                  src={profilePhoto}
                  alt={profile.name}
                  className="aspect-4/5 w-full rounded-2xl object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Subtle Floating Accent Chips */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-4 hidden items-center gap-2 rounded-xl border border-zinc-200 bg-white/95 px-3.5 py-2 shadow-md backdrop-blur-sm sm:flex dark:border-zinc-800 dark:bg-zinc-900/95"
            >
              <Code2 size={16} className="text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                Full-Stack Dev
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="absolute -top-4 -right-3 hidden items-center gap-2 rounded-xl border border-zinc-200 bg-white/95 px-3.5 py-2 shadow-md backdrop-blur-sm sm:flex dark:border-zinc-800 dark:bg-zinc-900/95"
            >
              <Sparkles size={16} className="text-sky-500 dark:text-sky-400" />
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                B.Sc. CSIT · AI/ML
              </span>
            </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Hint (desktop only) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 hidden justify-center lg:flex"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 text-xs font-medium text-zinc-500 transition hover:text-indigo-600 dark:text-zinc-500 dark:hover:text-indigo-400"
          >
            <span>Scroll to explore</span>
            <ArrowDown size={15} className="animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}