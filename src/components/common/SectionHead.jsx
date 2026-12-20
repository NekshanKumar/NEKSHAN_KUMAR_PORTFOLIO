import React from 'react'
import './SectionHead.css'
import Reveal from './Reveal'

/**
 * Shared section masthead: monospace index number + eyebrow on one rule,
 * display title beneath. Keeps the HUD chrome consistent across sections.
 */
const SectionHead = ({ index, eyebrow, title }) => (
  <Reveal className='section_head'>
    <div className="section_head-meta">
      <span className="section_head-index">{index}</span>
      <span className="section_head-rule" />
      <span className="mono-label">{eyebrow}</span>
    </div>
    <h2>{title}</h2>
  </Reveal>
)

export default SectionHead
