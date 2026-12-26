import { MotionConfig } from 'framer-motion'
import CursorGlow from './components/CursorGlow'
import Navbar from './components/Navbar'
import Hero from './components/hero'
import TechMarquee from './components/TechMarquee'
import About from './components/about'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        {/* Soft desktop cursor-following spotlight */}
        <CursorGlow />

        {/* Keyboard accessibility: lets Tab users jump straight to content */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main id="main-content">
          <Hero />
          <TechMarquee />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
