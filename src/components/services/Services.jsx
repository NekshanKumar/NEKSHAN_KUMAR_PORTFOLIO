import React from 'react'
import './Services.css'
import SectionHead from '../common/SectionHead'
import Reveal from '../common/Reveal'

/*
 * Content note: mirrored in api/_data/portfolioContext.js for the chatbot.
 */
const services = [
  {
    title: 'Frontend Engineering',
    items: [
      'Building scalable, production-grade web applications in React.js, Next.js, and Angular.',
      'Designing modular, component-driven architectures that stay maintainable as products grow.',
      'Delivering responsive, accessible, and performance-optimised interfaces across every device.',
      'Integrating RESTful APIs and real-time data (SignalR / WebSockets) for live, dynamic experiences.',
    ],
  },
  {
    title: 'SaaS Product Development',
    items: [
      'Architecting multi-tenant SaaS platforms with role-based access and organizational hierarchies.',
      'Building on microservices and monorepo (Nx) foundations for scalable, independently deployable systems.',
      'Implementing SSR/SSG for fast first paint, SEO, and improved perceived performance.',
      'Translating complex business workflows into reliable, end-to-end product experiences.',
    ],
  },
  {
    title: 'AI Integration & Automation',
    items: [
      'Embedding AI-driven features such as resume parsing, document validation, and fraud detection.',
      'Building no-code, node-based tools and automated conversational bot workflows.',
      'Automating manual processes to reduce operational overhead and human error.',
      'Connecting AI services and APIs seamlessly into existing product experiences.',
    ],
  },
]

const Services = () => {
  return (
    <section id='services'>
      <SectionHead index='05 / 06' eyebrow='What I Offer' title='Services' />

      <div className="container services_container">
        {services.map((service, index) => (
          <Reveal className='service hud-corners' key={service.title} delay={index * 0.1}>
            <span className='service_number'>
              SERVICE_{String(index + 1).padStart(2, '0')}
            </span>

            <h3 className='service_title'>{service.title}</h3>

            <ul className='service_list'>
              {service.items.map((item) => (
                <li key={item}>
                  <span className='service_bullet' />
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
