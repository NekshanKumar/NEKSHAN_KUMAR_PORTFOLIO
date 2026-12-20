import React, { useRef, useState } from 'react'
import './Contact.css'
import { MdOutlineEmail } from 'react-icons/md'
import { FiInstagram } from 'react-icons/fi'
import { BsWhatsapp } from 'react-icons/bs'
import emailjs from 'emailjs-com'
import SectionHead from '../common/SectionHead'
import Reveal from '../common/Reveal'
import Magnetic from '../common/Magnetic'

const channels = [
  {
    icon: <MdOutlineEmail />,
    label: 'Email',
    value: 'nekshan.kumar7@gmail.com',
    action: 'Send a message',
    href: 'mailto:nekshan.kumar7@gmail.com',
  },
  {
    icon: <FiInstagram />,
    label: 'Instagram',
    value: 'Niks Rajput',
    action: 'Send a message',
    href: 'https://m.me/niks_rajput_7/',
  },
  {
    icon: <BsWhatsapp />,
    label: 'WhatsApp',
    value: '+916005086942',
    action: 'Send a message',
    href: 'https://api.whatsapp.com/send?phone=+916005086942',
  },
]

const Contact = () => {
  const form = useRef()
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const sendEmail = (e) => {
    e.preventDefault()
    setStatus('sending')

    emailjs
      .sendForm('service_4ytw5cm', 'template_zlc5afe', form.current, 'tNgyy_SEh6nYfAF-c')
      .then(() => {
        setStatus('sent')
        form.current.reset()
      })
      .catch(() => setStatus('error'))
  }

  return (
    <section id='contact'>
      <SectionHead index='06 / 06' eyebrow='Get In Touch' title='Contact' />

      <div className="container contact_container">
        <Reveal className='contact_options'>
          {channels.map(({ icon, label, value, action, href }) => (
            <article className='contact_option hud-corners' key={label}>
              <span className='contact_option-icon'>{icon}</span>
              <div className="contact_option-body">
                <span className='mono-label'>{label}</span>
                <h4>{value}</h4>
              </div>
              <a href={href} target="_blank" rel="noopener noreferrer" className='contact_option-link'>
                {action} &rarr;
              </a>
            </article>
          ))}
        </Reveal>

        <Reveal className='contact_form-wrap' delay={0.12}>
          <div className="contact_form-head">
            <span className='mono-label'>Direct Message</span>
            <span className='text-dim contact_form-hint'>Replies within 24h</span>
          </div>

          <form ref={form} onSubmit={sendEmail} className='contact_form'>
            <label className='contact_field'>
              <span className='mono-label'>Name</span>
              <input type="text" name='name' placeholder='> your full name' required />
            </label>

            <label className='contact_field'>
              <span className='mono-label'>Email</span>
              <input type="email" name='email' placeholder='> you@company.com' required />
            </label>

            <label className='contact_field'>
              <span className='mono-label'>Message</span>
              <textarea name='message' rows="6" placeholder='> what are you building?' required />
            </label>

            <div className="contact_submit">
              <Magnetic>
                <button
                  type='submit'
                  className='btn btn-primary'
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>
              </Magnetic>

              {status === 'sent' && (
                <span className='contact_status is-ok'>Message sent — thanks for reaching out.</span>
              )}
              {status === 'error' && (
                <span className='contact_status is-error'>
                  Couldn’t send. Email nekshan.kumar7@gmail.com directly.
                </span>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
