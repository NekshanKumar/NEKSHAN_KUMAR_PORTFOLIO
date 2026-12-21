import React from 'react'
import './SectionHead.css'
import Reveal from './Reveal'

/** Section title, typed in. The rule beneath it is part of the "form". */
const SectionHead = ({ title }) => (
  <Reveal className='section_head'>
    <h2>{title}</h2>
  </Reveal>
)

export default SectionHead
