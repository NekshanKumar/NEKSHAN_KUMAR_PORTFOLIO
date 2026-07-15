import React from 'react'
import './Services.css'
import {BiCheck} from 'react-icons/bi'
const Services = () => {
  return (
    <section id='services'>
      <h5>What I Offer</h5>
      <h2>Services</h2>

      <div className="services_container">

      {/*-----FRONTEND ENGINEERING------*/}

        <article className="service">
          <div className="service_head">
            <h3>Frontend Engineering</h3>
          </div>
          <ul className='service_list'>
            <li>
              <BiCheck className='service_list-icon' />
              <p>Building scalable, production-grade web applications in React.js, Next.js, and Angular.</p>
            </li>

            <li>
              <BiCheck className='service_list-icon' />
              <p>Designing modular, component-driven architectures that stay maintainable as products grow.</p>
            </li>

            <li>
              <BiCheck className='service_list-icon' />
              <p>Delivering responsive, accessible, and performance-optimised interfaces across every device.</p>
            </li>

            <li>
              <BiCheck className='service_list-icon' />
              <p>Integrating RESTful APIs and real-time data (SignalR / WebSockets) for live, dynamic experiences.</p>
            </li>
          </ul>
        </article>

        {/*-----SAAS PRODUCT DEVELOPMENT------*/}
        <article className="service">
          <div className="service_head">
            <h3>SaaS Product Development</h3>
          </div>
          <ul className='service_list'>
            <li>
              <BiCheck className='service_list-icon' />
              <p>Architecting multi-tenant SaaS platforms with role-based access and organizational hierarchies.</p>
            </li>

            <li>
              <BiCheck className='service_list-icon' />
              <p>Building on microservices and monorepo (Nx) foundations for scalable, independently deployable systems.</p>
            </li>

            <li>
              <BiCheck className='service_list-icon' />
              <p>Implementing SSR/SSG for fast first paint, SEO, and improved perceived performance.</p>
            </li>

            <li>
              <BiCheck className='service_list-icon' />
              <p>Translating complex business workflows into reliable, end-to-end product experiences.</p>
            </li>
          </ul>
        </article>

        {/*-----AI INTEGRATION & AUTOMATION------*/}
        <article className="service">
          <div className="service_head">
            <h3>AI Integration &amp; Automation</h3>
          </div>
          <ul className='service_list'>
            <li>
              <BiCheck className='service_list-icon' />
              <p>Embedding AI-driven features such as resume parsing, document validation, and fraud detection.</p>
            </li>

            <li>
              <BiCheck className='service_list-icon' />
              <p>Building no-code, node-based tools and automated conversational bot workflows.</p>
            </li>

            <li>
              <BiCheck className='service_list-icon' />
              <p>Automating manual processes to reduce operational overhead and human error.</p>
            </li>

            <li>
              <BiCheck className='service_list-icon' />
              <p>Connecting AI services and APIs seamlessly into existing product experiences.</p>
            </li>
          </ul>
        </article>

      </div>
    </section>
  )
}

export default Services