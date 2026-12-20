import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

/**
 * Scroll-into-view reveal used by every section, so the motion language stays
 * identical site-wide. `delay` staggers siblings, `y` tunes travel.
 *
 * Each block arrives in two beats rather than one fade:
 *   1. WIRE  — a dashed frame snaps around the block and its contents flicker
 *              in, as though the layout had been laid out before it was filled.
 *   2. BUILT — the frame dissolves and the block settles.
 *
 * The frame is an `outline`, not a pseudo-element or a border: outlines don't
 * take part in layout and don't collide with the ::before/::after that several
 * sections already use for their HUD corners.
 */
const Reveal = ({
  children,
  delay = 0,
  y = 24,
  className = '',
  as = 'div',
  build = true,
}) => {
  const MotionTag = motion[as] || motion.div
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  const [phase, setPhase] = useState('idle') // idle | wire | built

  useEffect(() => {
    if (!inView || phase !== 'idle') return undefined

    if (reduced || !build) {
      setPhase('built')
      return undefined
    }

    setPhase('wire')
    const timer = setTimeout(() => setPhase('built'), 520 + delay * 1000)
    return () => clearTimeout(timer)
  }, [inView, phase, reduced, build, delay])

  return (
    <MotionTag
      ref={ref}
      className={`reveal ${phase === 'idle' ? '' : `is-${phase}`} ${className}`.trim()}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  )
}

export default Reveal
