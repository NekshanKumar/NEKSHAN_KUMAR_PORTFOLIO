import React from 'react'
import Magnetic from '../common/Magnetic'
import { FaLinkedin } from 'react-icons/fa'
import { BsGithub } from 'react-icons/bs'
import { FiInstagram } from 'react-icons/fi'

const socials = [
  {
    label: 'LinkedIn',
    icon: <FaLinkedin />,
    href: 'https://www.linkedin.com/in/nekshan-kumar-33b61614a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  },
  {
    label: 'GitHub',
    icon: <BsGithub />,
    href: 'https://github.com/NekshanKumar',
  },
  {
    label: 'Instagram',
    icon: <FiInstagram />,
    href: 'https://www.instagram.com/niks_rajput_7/profilecard/?igsh=MXcwaGIzdWc1YnB3dA==',
  },
]

const Headersocials = () => {
  return (
    <div className='header_socials'>
      {socials.map(({ label, icon, href }) => (
        <Magnetic key={label} strength={0.45} labelStrength={0.2}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
          >
            {icon}
          </a>
        </Magnetic>
      ))}
    </div>
  )
}

export default Headersocials
