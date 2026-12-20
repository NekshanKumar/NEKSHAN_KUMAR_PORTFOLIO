import React, { useEffect, useState } from 'react'
import './Header.css'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import CTA from './CTA'
import HeaderSocials from './Headersocials'
import GYM from '../../assets/niks-gym.jpeg'
import SNOW_PEAK from '../../assets/niks-snow-peak.jpeg'
import BRIDGE from '../../assets/niks-bridge.jpeg'
import SNOW_PORTRAIT from '../../assets/niks-snow-portrait.jpeg'
import FORMAL from '../../assets/niks-formal.jpeg'

const portraits = [
  { src: GYM, alt: 'Nekshan Kumar' },
  { src: SNOW_PEAK, alt: 'Nekshan Kumar in the mountains' },
  { src: BRIDGE, alt: 'Nekshan Kumar outdoors' },
  { src: SNOW_PORTRAIT, alt: 'Nekshan Kumar in the snow' },
  { src: FORMAL, alt: 'Nekshan Kumar in formal wear' },
]

const ROTATE_MS = 4500

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

const stats = [
  { value: '3+', label: 'Years' },
  { value: '11+', label: 'Projects' },
  { value: '03', label: 'Companies' },
]

const Header = () => {
  const [frame, setFrame] = useState(0)
  const reduceMotion = useReducedMotion()

  // Auto-advance the portrait, unless the visitor asked for less motion.
  useEffect(() => {
    if (reduceMotion) return undefined
    const id = setInterval(
      () => setFrame((i) => (i + 1) % portraits.length),
      ROTATE_MS
    )
    return () => clearInterval(id)
  }, [reduceMotion])

  return (
    <header id="header" className="header">
      <div className="container header_container">
        <motion.div
          className="header_main"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div className="header_status" variants={item}>
            <span className="header_status-dot" />
            <span className="mono-label">Available for work</span>
          </motion.div>

          <motion.h1 variants={item}>
            Nekshan
            <br />
            <span className="header_name-outline">Kumar</span>
          </motion.h1>

          <motion.div className="header_role" variants={item}>
            <span className="header_role-bracket">[</span>
            Frontend Engineer &amp; Team Lead
            <span className="header_role-bracket">]</span>
          </motion.div>

          <motion.p className="header_blurb" variants={item}>
            I architect and ship multi-tenant SaaS platforms, ATS systems and
            AI-driven products in React, Next.js and Angular — currently leading
            frontend at Wealthmax Financial Advisory.
          </motion.p>

          <motion.div variants={item}>
            <CTA />
          </motion.div>

          <motion.div className="header_stats" variants={item}>
            {stats.map(({ value, label }) => (
              <div className="header_stat" key={label}>
                <strong>{value}</strong>
                <span className="mono-label">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="header_visual"
          initial={reduceMotion
            ? { clipPath: 'inset(0 0 0% 0)' }
            : { clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.05, delay: 0.12, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="header_frame hud-corners">
            <div className="header_frame-stage">
              <AnimatePresence initial={false}>
                <motion.img
                  key={frame}
                  src={portraits[frame].src}
                  alt={portraits[frame].alt}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                />
              </AnimatePresence>
            </div>

            <span className="header_frame-tag mono-label">
              {String(frame + 1).padStart(2, '0')} / {String(portraits.length).padStart(2, '0')}
            </span>

            <div className="header_frame-dots">
              {portraits.map((portrait, i) => (
                <button
                  key={portrait.src}
                  type="button"
                  className={i === frame ? 'is-active' : ''}
                  onClick={() => setFrame(i)}
                  aria-label={`Show photo ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <HeaderSocials />

      <a href="#about" className='scroll_down'>
        <span>Scroll</span>
        <span className="scroll_down-line" />
      </a>
    </header>
  )
}

export default Header
