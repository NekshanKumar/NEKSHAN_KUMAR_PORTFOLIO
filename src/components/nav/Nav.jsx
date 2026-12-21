import React, { useState, useEffect } from 'react'
import './nav.css'
import { motion } from 'framer-motion'
import { AiOutlineHome, AiOutlineUser, AiOutlineFundProjectionScreen } from 'react-icons/ai'
import { BiBook, BiMessageSquareDetail } from 'react-icons/bi'
import { FaBriefcase } from 'react-icons/fa'
import { RiServiceLine } from 'react-icons/ri'

const navItems = [
  { id: '#', label: 'Home', icon: <AiOutlineHome /> },
  { id: '#about', label: 'About', icon: <AiOutlineUser /> },
  { id: '#experience', label: 'Skills', icon: <BiBook /> },
  { id: '#work', label: 'Work', icon: <FaBriefcase /> },
  { id: '#portfolio', label: 'Projects', icon: <AiOutlineFundProjectionScreen /> },
  { id: '#services', label: 'Services', icon: <RiServiceLine /> },
  { id: '#contact', label: 'Contact', icon: <BiMessageSquareDetail /> },
]

const Nav = () => {
  const [activeNav, setActiveNav] = useState('#')

  useEffect(() => {
    const handleScroll = () => {
      // Activation line at one-third down the viewport.
      const scrollPos = window.scrollY + window.innerHeight / 3
      let current = '#'

      navItems.forEach(({ id }) => {
        if (id === '#') return
        const section = document.querySelector(id)
        if (section && section.offsetTop <= scrollPos) {
          current = id
        }
      })

      // Snap to the last item once we hit the bottom of the page.
      // While the page is held at the typing, its end isn't the real one.
      const held = document.documentElement.hasAttribute('data-held')
      if (!held && window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
        current = navItems[navItems.length - 1].id
      }

      setActiveNav(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className='nav'>
      {navItems.map(({ id, label, icon }) => (
        <a
          key={id}
          href={id}
          className={activeNav === id ? 'nav_item active' : 'nav_item'}
          aria-label={label}
        >
          {activeNav === id && (
            <motion.span
              className='nav_indicator'
              layoutId='nav-indicator'
              transition={{ type: 'tween', duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
          <span className='nav_icon'>{icon}</span>
          <span className='nav_label'>{label}</span>
        </a>
      ))}
    </nav>
  )
}

export default Nav
