import React, { useState } from 'react'
import './Portfolio.css'
import { HiPlus, HiMinus } from 'react-icons/hi2'
import SectionHead from '../common/SectionHead'
import Reveal from '../common/Reveal'

/*
 * Content note: mirrored in api/_data/portfolioContext.js for the chatbot.
 * `span` drives the layout (6-column grid); `featured` enlarges the title.
 * `more` is optional detail behind the "Read more" button.
 */
const projectGroups = [
  {
    company: 'Wealthmax Financial Advisory',
    projects: [
      {
        title: 'Protection & Mortgage CRM',
        tech: ['Angular 21', 'Nx', 'SSR', 'SignalR'],
        current: true,
        featured: true,
        span: 4,
        description:
          'Takes mortgage and protection advice from first enquiry to paperwork, all online. Three apps, for clients, advisers and admins, live in one codebase.',
        more:
          'The three apps share auth, domain and UI libraries in an Nx monorepo, and run behind one Express process that routes by host name. Login pages are server rendered and dashboards render in the browser. SignalR sends live notifications, with REST as the fallback. It ships through Azure DevOps to nginx and PM2.',
      },
      {
        title: 'AI-Powered HRMS',
        tech: ['React.js', 'AI'],
        current: true,
        span: 2,
        description:
          'Shifts, breaks, leave and attendance in one place, built around an AI attendance engine.',
        more:
          'Managers set shift patterns and approve corrections. What each person can see and change follows the company’s org chart.',
      },
      {
        title: 'Amply Finance',
        tech: ['Next.js', 'SSR'],
        span: 3,
        description:
          'Product site for mutual funds, loans and insurance. Server rendered, so it loads fast and search engines can read it.',
      },
      {
        title: 'Wealthmax Website',
        tech: ['Angular'],
        span: 3,
        description:
          'The company website, rebuilt from scratch in Angular with reusable components in place of the old site.',
      },
    ],
  },
  {
    company: 'People Central Pvt Ltd',
    projects: [
      {
        title: 'Hire Central',
        tech: ['React.js', 'AI'],
        featured: true,
        span: 4,
        description:
          'Hiring software that covers the whole process. It writes the job description, reads the resumes, scores how well each one fits, and runs a first interview.',
        more:
          'Interviews are run by a bot built on the Abby Bot engine, with questions generated for each role. Companies set up their own roles and user hierarchy.',
      },
      {
        title: 'Reme',
        tech: ['Next.js', 'AI'],
        span: 2,
        description:
          'Expense claims by photo or WhatsApp. AI checks each receipt and flags the ones that look fraudulent.',
        more:
          'Claims then go through as many levels of approval as the company needs.',
      },
      {
        title: 'Abby Bot',
        tech: ['React.js'],
        span: 3,
        description:
          'A chatbot builder for people who don’t code. You connect blocks on a canvas and the bot follows them.',
      },
      {
        title: 'NG Terminal',
        tech: ['React.js'],
        span: 3,
        description:
          'Shipment and cargo tracking for terminal operators, with dashboards and reports on what is where.',
      },
      {
        title: 'HRMS',
        tech: ['React.js'],
        span: 3,
        description:
          'Employee records, attendance, leave and company structure in one HR system.',
      },
      {
        title: 'JK CarMart Directory',
        tech: [],
        span: 3,
        description:
          'A directory of car service providers. Search by location, then read or leave feedback.',
      },
    ],
  },
  {
    company: 'PharmIT Services',
    projects: [
      {
        title: 'Field Force',
        tech: ['React.js', 'Microservices'],
        span: 2,
        description:
          'For pharmaceutical sales teams: which doctors each person covers, live location, routes, leave and attendance.',
      },
      {
        title: 'MR ERP System',
        tech: ['React.js'],
        span: 2,
        description:
          'Plans doctor visits, records which products were shown and for how long, and reports it all to managers.',
      },
      {
        title: 'PharmIT EVA',
        tech: [],
        span: 2,
        description:
          'A sales tool for visits: digital presentations, video from YouTube and location tracking.',
      },
    ],
  },
]

const ProjectCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <Reveal
      as='article'
     
      className={`portfolio_item${project.featured ? ' is-featured' : ''}`}
      style={{ gridColumn: `span ${project.span}` }}
    >
      <div className="portfolio_item-top">
        <h4>{project.title}</h4>
        {project.current && <span className='stamp'>Current</span>}
      </div>

      <p className='portfolio_desc'>{project.description}</p>

      {expanded && <p className='portfolio_desc'>{project.more}</p>}

      {project.more && (
        <button
          type='button'
          className='portfolio_toggle'
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
        >
          {expanded ? <HiMinus /> : <HiPlus />}
          {expanded ? 'Read less' : 'Read more'}
        </button>
      )}

      {project.tech.length > 0 && (
        <div className="portfolio_tech">
          {project.tech.map((t) => (
            <span className='portfolio_tag' key={t}>{t}</span>
          ))}
        </div>
      )}
    </Reveal>
  )
}

const Portfolio = () => {
  return (
    <section id='portfolio'>
      <SectionHead title='Projects' />

      <div className="container portfolio_container">
        {projectGroups.map((group) => (
          <div className='portfolio_group' key={group.company}>
            <Reveal className='portfolio_group-head'>
              <h3>{group.company}</h3>
              <span className='mono-label'>
                {group.projects.length} projects
              </span>
            </Reveal>

            <div className="portfolio_grid">
              {group.projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Portfolio
