import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

/**
 * Magnetic hover: the element leans toward the cursor while it's nearby and
 * springs back when it leaves.
 *
 * Tracking is bound to the wrapper, not the window, so dozens of these don't
 * each run a listener on every mouse move across the page. The wrapper is
 * padded by `radius` via CSS so the pull begins slightly before the cursor
 * actually reaches the button.
 *
 * Disabled entirely for reduced motion and for coarse pointers — on a
 * touchscreen there is no hover, and a transform that only resolves on tap
 * makes the control feel like it's dodging the finger.
 */
const Magnetic = ({
  children,
  strength = 0.32,
  // How far the label inside travels relative to the button — a smaller
  // secondary move is what separates this from a plain translate.
  labelStrength = 0.14,
  className = '',
}) => {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const lx = useMotionValue(0)
  const ly = useMotionValue(0)

  const spring = { stiffness: 280, damping: 18, mass: 0.45 }
  const sx = useSpring(x, spring)
  const sy = useSpring(y, spring)
  const slx = useSpring(lx, spring)
  const sly = useSpring(ly, spring)

  useEffect(() => {
    if (reduced) {
      setEnabled(false)
      return
    }
    setEnabled(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  }, [reduced])

  const handleMove = useCallback(
    (event) => {
      const node = ref.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      const dx = event.clientX - (rect.left + rect.width / 2)
      const dy = event.clientY - (rect.top + rect.height / 2)
      x.set(dx * strength)
      y.set(dy * strength)
      lx.set(dx * labelStrength)
      ly.set(dy * labelStrength)
    },
    [x, y, lx, ly, strength, labelStrength]
  )

  const handleLeave = useCallback(() => {
    x.set(0)
    y.set(0)
    lx.set(0)
    ly.set(0)
  }, [x, y, lx, ly])

  if (!enabled) {
    return <span className={`magnetic is-static ${className}`.trim()}>{children}</span>
  }

  return (
    <motion.span
      ref={ref}
      className={`magnetic ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
    >
      <motion.span className='magnetic_inner' style={{ x: slx, y: sly }}>
        {children}
      </motion.span>
    </motion.span>
  )
}

export default Magnetic
