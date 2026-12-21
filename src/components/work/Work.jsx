import React from 'react'
import './Work.css'
import SectionHead from '../common/SectionHead'
import Reveal from '../common/Reveal'
import { TEAM_SIZE_WORD, ROLE } from '../../data/career'

/*
 * Content note: mirrored in api/_data/portfolioContext.js for the chatbot.
 */
const experiences = [
  {
    company: 'Wealthmax Financial Advisory',
    role: ROLE,
    period: 'Nov 2025 – Present',
    current: true,
    points: [
      `Lead and mentor a team of ${TEAM_SIZE_WORD}, and own the frontend architecture.`,
      'Building the Protection & Mortgage CRM, a multi-tenant platform in Angular 21 and Nx.',
      'Building an AI-powered HRMS with shifts, break timers, calendars and holiday planning.',
      'Built employee-to-customer mapping, so sales work goes to the right person.',
      'Rebuilt the Wealthmax website in Angular, and built Amply Finance in Next.js.',
    ],
  },
  {
    company: 'People Central Pvt Ltd',
    role: 'Frontend Developer',
    period: 'Jun 2023 – Nov 2025',
    points: [
      'Worked on five SaaS products: hiring, expenses, HR, chatbots and logistics.',
      'Hire Central: AI job descriptions, resume matching and candidate screening.',
      'Reme: expense claims sent by photo or WhatsApp, checked for fraud by AI.',
      'Built a no-code chatbot builder, and JK CarMart, a directory of car service providers.',
    ],
  },
  {
    company: 'PharmIT Services',
    role: 'Software Engineer',
    period: 'Dec 2022 – Jun 2023',
    points: [
      'Built React and jQuery screens for pharmaceutical field teams.',
      'Field Force: live location tracking, route maps and access by seniority.',
      'PharmIT EVA: a sales tool for presenting to clients on location.',
      'Built an ERP that tracks medical representatives, their visits and product demos.',
    ],
  },
]

const Work = () => {
  return (
    <section id='work'>
      <SectionHead title='Work Experience' />

      <div className="container work_container">
        {experiences.map((exp) => (
          <Reveal className='work_item' key={exp.company}>
            <div className="work_item-rail">
              <span className={exp.current ? 'work_node is-current' : 'work_node'} />
            </div>

            <div className="work_item-meta">
              <span className='mono-label work_period'>{exp.period}</span>
              {exp.current && <span className='stamp'>Current</span>}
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
