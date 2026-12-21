import React, { useEffect, useState } from 'react'
import './Header.css'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import CTA from './CTA'
import Reveal from '../common/Reveal'
import { YEARS, TEAM_SIZE_WORD, PROJECT_COUNT, COMPANY_COUNT, ROLE } from '../../data/career'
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
const FIRST_PHOTO_MS = 10000 // long enough for the first one to finish printing

const stats = [
  { value: YEARS, label: 'Years' },
  { value: PROJECT_COUNT, label: 'Projects' },
  { value: COMPANY_COUNT, label: 'Companies' },
]

const Header = () => {
  const [frame, setFrame] = useState(0)
  const reduceMotion = useReducedMotion()

  // Auto-advance the portrait, unless the visitor asked for less motion.
  useEffect(() => {
    if (reduceMotion) return undefined
    const advance = () => setFrame((i) => (i + 1) % portraits.length)
    let id = setTimeout(() => {
      advance()
      id = setInterval(advance, ROTATE_MS)
    }, FIRST_PHOTO_MS)
    return () => { clearTimeout(id); clearInterval(id) }
  }, [reduceMotion])

  return (
    <header id="header" className="header">
      <div className="container header_container">
        {/* The delay lets the intro clear before the first key lands. */}
        <Reveal className="header_main" delay={1}>
          <div className="header_status">
            <span className="stamp">Available for work</span>
          </div>

          <h1>
            Nekshan
            <br />
            <span className="header_name-red">Kumar</span>
          </h1>

          <div className="header_role">
            {ROLE}
          </div>

          <p className="header_blurb">
            I lead a team of {TEAM_SIZE_WORD} at Wealthmax Financial Advisory. We build SaaS,
            CRM and HR products in React, Next.js and Angular.
          </p>

          <div>
            <CTA />
          </div>

          <div className="header_stats">
            {stats.map(({ value, label }) => (
              <div className="header_stat" key={label}>
                <strong>{value}</strong>
                <span className="mono-label">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="header_visual">
          <div className="header_frame">
            <div
              className="header_frame-stage photo_print"
              data-printing=""
              style={{ '--print-delay': '1s' }}
            >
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
              Photo {frame + 1} of {portraits.length}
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
        </div>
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
