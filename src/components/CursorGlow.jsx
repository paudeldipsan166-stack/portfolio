import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Desktop-only soft radial spotlight that tracks the pointer at 60fps
// Uses motion values (no React re-renders on mousemove)
export default function CursorGlow() {
  const mouseX = useMotionValue(-400)
  const mouseY = useMotionValue(-400)

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.4 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) return

    function handleMove(event) {
      mouseX.set(event.clientX)
      mouseY.set(event.clientY)
    }

    function handleLeave() {
      mouseX.set(-400)
      mouseY.set(-400)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('pointerleave', handleLeave)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('pointerleave', handleLeave)
    }
  }, [mouseX, mouseY])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden lg:block"
    >
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="h-[460px] w-[460px] rounded-full bg-indigo-500/[0.06] blur-3xl dark:bg-indigo-400/[0.09]"
      />
    </div>
  )
}
