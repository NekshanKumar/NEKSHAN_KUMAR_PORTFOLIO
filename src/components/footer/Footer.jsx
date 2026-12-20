import React from 'react';
import './Footer.css';
import { FiInstagram } from 'react-icons/fi';
import { FaLinkedin } from 'react-icons/fa';
import { BsGithub } from 'react-icons/bs';

const permalinks = [
  { label: 'Home', href: '#header' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#experience' },
  { label: 'Experience', href: '#work' },
  { label: 'Projects', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  {
    label: 'Instagram',
    icon: <FiInstagram />,
    href: 'https://www.instagram.com/niks_rajput_7/profilecard/?igsh=MXcwaGIzdWc1YnB3dA==',
  },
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
];

const Footer = () => {
  return (
    <footer>
      <div className="container footer_container">
        <div className="footer_top">
          <a href="#header" className='footer_logo'>
            Nekshan Kumar
            <span className='footer_logo-dot' />
          </a>

          <ul className='permalinks'>
            {permalinks.map(({ label, href }) => (
              <li key={label}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer_bottom">
          <small className='mono-label footer_copyright'>
            &copy; {new Date().getFullYear()} Nekshan Kumar — All rights reserved
          </small>

          <div className="footer_socials">
            {socials.map(({ label, icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
