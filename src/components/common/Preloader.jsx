import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import INTRO_IMAGE from '../../assets/niks-gym.jpeg'
import { ROLE } from '../../data/career'
import './Preloader.css'

/**
 * Full-screen photographic intro with a bold editorial title. The image and
 * title reveal first; the entire intro then wipes away to hand off to the page.
 */
const DURATION_MS = 1500

const Preloader = ({ onDone }) => {
  const reduced = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(true)
  const doneRef = useRef(false)

  useEffect(() => {
    // Reduced motion gets the page immediately rather than a shorter show.
    if (reduced) {
      onDone()
      setOpen(false)
      return undefined
    }

    const started = performance.now()
    let frame

    const tick = (now) => {
      const ratio = Math.min((now - started) / DURATION_MS, 1)
      // Ease-out so the count decelerates into 100 instead of snapping.
      setProgress(Math.round((1 - (1 - ratio) ** 2) * 100))

      if (ratio < 1) {
        frame = requestAnimationFrame(tick)
        return
      }
      if (!doneRef.current) {
        doneRef.current = true
        // Mount the page as the full-screen mask begins to wipe away.
        onDone()
        setOpen(false)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduced, onDone])

  if (reduced) return null

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className='preloader'
          role='status'
          aria-live='polite'
          aria-label='Introducing Nekshan Kumar'
          exit={{ clipPath: 'inset(0 0 0 100%)' }}
          transition={{ duration: 0.95, ease: 'easeInOut' }}
        >
          <img
            className='preloader_photo-backdrop'
            src={INTRO_IMAGE}
            alt=''
            aria-hidden='true'
          />
          <motion.img
            className='preloader_photo'
            src={INTRO_IMAGE}
            alt=''
            aria-hidden='true'
            initial={{ opacity: 0.75 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
          />
          <div className='preloader_shade' aria-hidden='true' />

          <div className='preloader_inner'>
            <p className='preloader_name mono-label'>Portfolio</p>
            <motion.h1
              className='preloader_title'
              style={{ '--title-image': `url(${INTRO_IMAGE})` }}
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0 0 0)' }}
              transition={{ duration: 0.95, delay: 0.15, ease: 'easeInOut' }}
            >
              <span>Nekshan</span>
              <span>Kumar<span className='preloader_period'>.</span></span>
            </motion.h1>

            <div className='preloader_footer'>
              <div className='preloader_log'>
                <span>{ROLE}</span>
                <span className='preloader_pct'>{String(progress).padStart(3, '0')}</span>
              </div>
              <div className='preloader_meter'>
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Preloader
