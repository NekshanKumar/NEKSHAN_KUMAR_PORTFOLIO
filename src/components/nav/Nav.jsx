import React, { useState, useEffect } from 'react'
import './nav.css'
import { AiOutlineHome, AiOutlineUser, AiOutlineFundProjectionScreen } from 'react-icons/ai'
import { BiBook, BiMessageSquareDetail } from 'react-icons/bi'
import { FaBriefcase } from 'react-icons/fa'
import { RiServiceLine } from 'react-icons/ri'

const navItems = [
  { id: '#', icon: <AiOutlineHome /> },
  { id: '#about', icon: <AiOutlineUser /> },
  { id: '#experience', icon: <BiBook /> },
  { id: '#work', icon: <FaBriefcase /> },
  { id: '#portfolio', icon: <AiOutlineFundProjectionScreen /> },
  { id: '#services', icon: <RiServiceLine /> },
  { id: '#contact', icon: <BiMessageSquareDetail /> },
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
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
        current = navItems[navItems.length - 1].id
      }

      setActiveNav(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className='nav'>
      {navItems.map(({ id, icon }) => (
        <a
          key={id}
          href={id}
          onClick={() => setActiveNav(id)}
          className={activeNav === id ? 'active' : ''}
        >
          {icon}
        </a>
      ))}
    </div>
  )
}

export default Nav
