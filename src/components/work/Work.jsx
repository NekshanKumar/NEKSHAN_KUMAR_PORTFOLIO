import React from 'react'
import './Work.css'
import SectionHead from '../common/SectionHead'
import Reveal from '../common/Reveal'

/*
 * Content note: mirrored in api/_data/portfolioContext.js for the chatbot.
 */
const experiences = [
  {
    company: 'Wealthmax Financial Advisory',
    role: 'Frontend Engineer / Team Lead',
    period: 'Nov 2025 – Present',
    current: true,
    points: [
      'Leading the frontend team, driving architecture decisions and code quality across projects.',
      'Revamped the Wealthmax marketing website in Angular.',
      'Built the Amply Finance website in Next.js for mutual funds, loans, and insurance.',
      'Building a multi-tenant Protection & Mortgage CRM (Angular 21 + Nx) and an AI-powered HRMS.',
    ],
  },
  {
    company: 'People Central Pvt Ltd',
    role: 'Frontend Developer',
    period: 'Jun 2023 – Nov 2025',
    points: [
      'Delivered 5 SaaS products spanning HR, hiring, expense, chatbot, and logistics domains.',
      'Built AI-driven features — resume parsing, JD generation, and automated expense fraud checks.',
      'Developed a no-code chatbot builder and an end-to-end AI hiring platform.',
      'Worked primarily in React.js, with Next.js for the Reme expense platform.',
    ],
  },
  {
    company: 'PharmIT Services',
    role: 'Frontend Developer',
    period: 'Dec 2022 – Jun 2023',
    points: [
      'Built a microservices-based SaaS platform to manage internal operations for pharmaceutical companies.',
      'Developed an ERP system in React to track medical representatives, visits, and product demos with reporting.',
    ],
  },
]

const Work = () => {
  return (
    <section id='work'>
      <SectionHead index='03 / 06' eyebrow='Where I Have Worked' title='Work Experience' />

      <div className="container work_container">
        {experiences.map((exp, index) => (
          <Reveal className='work_item' key={exp.company} delay={index * 0.08}>
            <div className="work_item-rail">
              <span className={exp.current ? 'work_node is-current' : 'work_node'} />
            </div>

            <div className="work_item-meta">
              <span className='mono-label work_period'>{exp.period}</span>
              {exp.current && <span className='work_badge'>Current</span>}
            </div>

            <div className="work_item-content">
              <h3>{exp.company}</h3>
              <h4 className='work_role'>{exp.role}</h4>
              <ul className='work_points'>
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Work
