import React from 'react'
import { HiArrowDownTray, HiArrowUpRight } from 'react-icons/hi2'
import Magnetic from '../common/Magnetic'
import CV from '../../assets/Resume-nekshan_resume_.pdf'

const CTA = () => {
  return (
    <div className='cta' data-always>
      <Magnetic>
        <a href={CV} download className='btn btn-primary'>
          Download CV <HiArrowDownTray />
        </a>
      </Magnetic>
      <Magnetic>
        <a href="#contact" className='btn'>
          Let's Talk <HiArrowUpRight />
        </a>
      </Magnetic>
    </div>
  )
}

export default CTA
