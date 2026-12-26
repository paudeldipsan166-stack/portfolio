import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion'
import { Moon, Sun } from 'lucide-react'

const BASE_CORD_HEIGHT = 64
const MAX_PULL = 64
const TRIGGER_THRESHOLD = 30
const CLICK_MOVE_LIMIT = 8

export default function ThemePullCord({ theme, toggleTheme }) {
  const isDark = theme === 'dark'
  const knobRef = useRef(null)
  const dragState = useRef({
    active: false,
    startY: 0,
    maxDelta: 0,
  })

  const [isDragging, setIsDragging] = useState(false)
  const [isArmed, setIsArmed] = useState(false)

  // Live pull distance (0 when resting, up to MAX_PULL when pulled down)
  const pullY = useMotionValue(0)
  // Gentle pendulum sway angle in degrees
  const sway = useMotionValue(0)
  // Cord stretches smoothly as knob moves downward
  const cordHeight = useTransform(pullY, (v) => BASE_CORD_HEIGHT + v)

  // Gentle welcome pendulum sway on first load (single source of truth via `sway`)
  useEffect(() => {
    const controls = animate(sway, [4.5, -3, 1.7, -0.8, 0], {
      duration: 1.8,
      ease: 'easeOut',
      delay: 0.3,
    })
    return () => controls.stop()
  }, [sway])

  function getKnobCenter() {
    const rect = knobRef.current?.getBoundingClientRect()
    if (!rect) return undefined
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
  }

  function triggerSway(strength = 8) {
    animate(sway, [0, strength, -strength * 0.65, strength * 0.35, -strength * 0.15, 0], {
      duration: 1.15,
      ease: 'easeOut',
    })
  }

  function playClickPullAnimation() {
    animate(pullY, [0, 38, -6, 0], {
      duration: 0.52,
      times: [0, 0.32, 0.72, 1],
      ease: [0.22, 1, 0.36, 1],
    })
    triggerSway(7)
  }

  function springBack() {
    animate(pullY, 0, {
      type: 'spring',
      stiffness: 420,
      damping: 15,
      mass: 0.7,
    })
  }

  function fireToggle() {
    toggleTheme(getKnobCenter())
  }

  function handlePointerDown(event) {
    // Only respond to primary mouse button / touch / pen
    if (event.button !== 0 && event.pointerType === 'mouse') return
    event.preventDefault()

    dragState.current = {
      active: true,
      startY: event.clientY,
      maxDelta: 0,
    }
    setIsDragging(true)

    function handleMove(moveEvent) {
      if (!dragState.current.active) return
      const rawDelta = moveEvent.clientY - dragState.current.startY
      // Slight rubber-band resistance near the bottom
      const clamped =
        rawDelta <= 0
          ? 0
          : rawDelta <= MAX_PULL
            ? rawDelta
            : MAX_PULL + (rawDelta - MAX_PULL) * 0.18

      dragState.current.maxDelta = Math.max(dragState.current.maxDelta, rawDelta)
      pullY.set(Math.min(clamped, MAX_PULL + 14))

      const subtleTilt = Math.max(
        -10,
        Math.min(10, (moveEvent.movementX || 0) * 0.45)
      )
      sway.set(subtleTilt)

      setIsArmed(rawDelta >= TRIGGER_THRESHOLD)
    }

    function handleUp() {
      if (!dragState.current.active) return
      dragState.current.active = false
      setIsDragging(false)
      setIsArmed(false)

      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleUp)
      window.removeEventListener('pointercancel', handleUp)

      const pulled = dragState.current.maxDelta

      if (pulled >= TRIGGER_THRESHOLD) {
        // Real drag pull past threshold
        fireToggle()
        springBack()
        triggerSway(9)
      } else if (pulled <= CLICK_MOVE_LIMIT) {
        // Simple click/tap also pulls the rope smoothly & switches theme
        playClickPullAnimation()
        setTimeout(fireToggle, 140)
      } else {
        // Short pull released before threshold — just bounces back gently
        springBack()
        triggerSway(4)
      }
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handleUp)
    window.addEventListener('pointercancel', handleUp)
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      playClickPullAnimation()
      setTimeout(fireToggle, 140)
    }
  }

  return (
    <div className="pointer-events-none relative z-30 h-16 w-11 shrink-0 overflow-visible">
      {/* Anchor ring seated cleanly at the top edge of the navbar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 z-10 h-1.5 w-4 -translate-x-1/2 rounded-b-full bg-zinc-400 shadow-xs dark:bg-zinc-600"
      />

      {/* Swinging rope + knob assembly */}
      <motion.div
        style={{ rotate: sway, transformOrigin: 'top center' }}
        className="absolute top-0 left-1/2 flex -translate-x-1/2 flex-col items-center"
      >
        {/* Dynamic braided pull-cord SVG */}
        <motion.div
          style={{ height: cordHeight }}
          className="relative w-3 overflow-hidden"
          aria-hidden="true"
        >
          {/* Main rope line */}
          <div className="mx-auto h-full w-[2.5px] rounded-full bg-linear-to-b from-zinc-400 via-zinc-500 to-zinc-600 shadow-xs dark:from-zinc-600 dark:via-zinc-400 dark:to-zinc-300" />
          {/* Subtle twisted bead ticks */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 opacity-40"
            style={{
              backgroundImage:
                'repeating-linear-gradient(180deg, transparent 0px, transparent 5px, rgba(255,255,255,0.85) 5px, rgba(255,255,255,0.85) 7px)',
            }}
          />
        </motion.div>

        {/* Small brass/metallic collar right above the knob */}
        <div
          aria-hidden="true"
          className="h-1.5 w-2.5 rounded-t-sm bg-linear-to-r from-zinc-500 via-zinc-300 to-zinc-500 dark:from-zinc-600 dark:via-zinc-300 dark:to-zinc-600"
        />

        {/* Interactive weighted pull knob (drag down OR click/tap OR Enter/Space) */}
        <button
          ref={knobRef}
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label={`Pull cord to switch to ${isDark ? 'light' : 'dark'} mode`}
          title={`Pull down or click for ${isDark ? 'light' : 'dark'} mode`}
          onPointerDown={handlePointerDown}
          onKeyDown={handleKeyDown}
          className={`pointer-events-auto group relative flex h-9 w-9 touch-none select-none flex-col items-center justify-center rounded-full border shadow-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-950 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          } ${
            isArmed
              ? isDark
                ? 'border-amber-300 bg-amber-400 text-zinc-950 shadow-amber-400/50 shadow-lg'
                : 'border-indigo-400 bg-indigo-600 text-white shadow-indigo-500/50 shadow-lg'
              : isDark
                ? 'border-amber-300/40 bg-zinc-900 text-amber-300 shadow-black/40 hover:border-amber-300/80 hover:shadow-amber-400/25'
                : 'border-zinc-300 bg-white text-indigo-600 shadow-zinc-900/15 hover:border-indigo-400 hover:shadow-indigo-500/20'
          }`}
        >
          {/* Subtle pull glow halo */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-1.5 -z-10 rounded-full blur-md transition-opacity duration-200 ${
              isArmed ? 'opacity-90' : 'opacity-0 group-hover:opacity-60'
            } ${isDark ? 'bg-amber-400/50' : 'bg-indigo-500/40'}`}
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ scale: 0.6, rotate: -60, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.6, rotate: 60, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </motion.span>
          </AnimatePresence>
        </button>

        {/* Tiny helper hint shown only while dragging before trigger */}
        <AnimatePresence>
          {isDragging && (
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="pointer-events-none mt-2 whitespace-nowrap rounded-full border border-zinc-200 bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200"
            >
              {isArmed ? 'Release!' : 'Pull down'}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
