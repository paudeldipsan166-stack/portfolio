import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

function getInitialTheme() {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function applyThemeClass(nextTheme) {
  const root = document.documentElement
  if (nextTheme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme) {
    metaTheme.setAttribute('content', nextTheme === 'dark' ? '#09090b' : '#fafafa')
  }
  localStorage.setItem('theme', nextTheme)
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)
  const fallbackTimerRef = useRef(null)

  // Sync initial class/meta and keep in sync across renders
  useEffect(() => {
    applyThemeClass(theme)
  }, [theme])

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current)
      }
    }
  }, [])

  function toggleTheme(origin) {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    // Use native View Transitions API for a silky, perfectly synced radial wipe
    // originating from the pull knob / button (zero mismatched element timings)
    if (
      !prefersReducedMotion &&
      typeof document.startViewTransition === 'function'
    ) {
      let x = window.innerWidth - 48
      let y = 64

      if (typeof origin?.x === 'number' && typeof origin?.y === 'number') {
        x = origin.x
        y = origin.y
      } else if (origin?.currentTarget?.getBoundingClientRect) {
        const rect = origin.currentTarget.getBoundingClientRect()
        x = rect.left + rect.width / 2
        y = rect.top + rect.height / 2
      }

      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      )

      document.documentElement.style.setProperty('--theme-x', `${x}px`)
      document.documentElement.style.setProperty('--theme-y', `${y}px`)
      document.documentElement.style.setProperty('--theme-r', `${maxRadius}px`)

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme)
        })
        applyThemeClass(nextTheme)
      })

      transition.finished.finally(() => {
        document.documentElement.style.removeProperty('--theme-x')
        document.documentElement.style.removeProperty('--theme-y')
        document.documentElement.style.removeProperty('--theme-r')
      })
      return
    }

    // Synchronized CSS fallback for older browsers or reduced-motion mode
    const root = document.documentElement
    root.classList.add('theme-switching')
    setTheme(nextTheme)

    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current)
    }
    fallbackTimerRef.current = setTimeout(() => {
      root.classList.remove('theme-switching')
    }, 460)
  }

  return { theme, toggleTheme }
}
