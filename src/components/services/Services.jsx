import React from 'react'
import './Services.css'
import SectionHead from '../common/SectionHead'
import Reveal from '../common/Reveal'

/*
 * Content note: mirrored in api/_data/portfolioContext.js for the chatbot.
 */
const services = [
  {
    title: 'Frontend Development',
    items: [
      'New apps in React.js, Next.js or Angular, from first commit to production.',
      'Reusable components your team can keep building on.',
      'Pages that load fast, work on phones and are accessible.',
      'Live data over REST, SignalR or WebSockets.',
    ],
  },
  {
    title: 'SaaS Products',
    items: [
      'Multi-tenant platforms with roles, permissions and company structures.',
      'Nx monorepos, for when several apps share the same code.',
      'Server rendering, for quick first loads and better search results.',
      'Complicated business processes turned into screens people can follow.',
    ],
  },
  {
    title: 'AI and Automation',
    items: [
      'Resume parsing, document checks and fraud detection.',
      'Chatbots, and no-code tools to build them.',
      'Repetitive office work, automated.',
      'AI services connected to the product you already have.',
    ],
  },
]

const Services = () => {
  return (
    <section id='services'>
      <SectionHead title='Services' />

      <div className="container services_container">
        {services.map((service) => (
          <Reveal className='service' key={service.title}>
            <h3 className='service_title'>{service.title}</h3>

            <ul className='service_list'>
              {service.items.map((item) => (
                <li key={item}>
                  <span className='service_bullet' aria-hidden='true'>*</span>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Services
