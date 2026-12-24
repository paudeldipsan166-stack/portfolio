import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { navLinks, profile } from '../data/portfoliodata'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons'

const socialItems = [
  { name: 'GitHub', href: profile.socials.github, icon: GitHubIcon },
  { name: 'LinkedIn', href: profile.socials.linkedin, icon: LinkedInIcon },
  { name: 'Instagram', href: profile.socials.instagram, icon: InstagramIcon },
]

const currentYear = new Date().getFullYear()

export default function Footer() {
  const [showFloatingTop, setShowFloatingTop] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setShowFloatingTop(window.scrollY > 450)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <footer className="border-t border-zinc-200/80 bg-zinc-100/50 dark:border-zinc-800/80 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            {/* Brand */}
            <div>
              <a
                href="#home"
                className="group inline-flex items-center gap-2.5 focus:outline-none"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 font-display text-xs font-bold tracking-wider text-white transition group-hover:bg-indigo-600 dark:bg-zinc-100 dark:text-zinc-900 dark:group-hover:bg-indigo-400">
                  {profile.initials}
                </span>
                <span className="font-display text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {profile.name}
                </span>
              </a>
              <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {profile.role} · Based in {profile.location}.
              </p>
            </div>

            {/* Quick Navigation */}
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm font-medium text-zinc-600 transition hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Social Links */}
            <div className="flex items-center gap-2">
              {socialItems.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${profile.name} on ${item.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Bottom Bar: Copyright & Back to Top */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-zinc-200/80 pt-6 sm:flex-row dark:border-zinc-800/80">
            <p className="text-xs text-zinc-500 dark:text-zinc-500">
              &copy; {currentYear} {profile.name}. All rights reserved.
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
            >
              Back to top
              <ArrowUp
                size={13}
                className="transition-transform group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Button (appears after scrolling down) */}
      <AnimatePresence>
        {showFloatingTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed right-5 bottom-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white/90 text-zinc-800 shadow-lg backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}