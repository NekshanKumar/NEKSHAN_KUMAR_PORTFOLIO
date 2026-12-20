import React, { useState } from 'react'
import './Portfolio.css'
import { motion } from 'framer-motion'
import { HiPlus, HiMinus } from 'react-icons/hi2'
import SectionHead from '../common/SectionHead'
import Reveal from '../common/Reveal'

/*
 * Content note: mirrored in api/_data/portfolioContext.js for the chatbot.
 * `span` drives the bento layout (6-column grid); `featured` enlarges the title.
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
          'A multi-tenant SaaS platform digitising the end-to-end mortgage & protection advisory workflow. Built as a single Angular 21 + Nx monorepo hosting three role-based apps — Client Portal, Adviser CRM, and Superadmin — that share auth, domain, and UI libraries and run behind one Express SSR process using Host-header routing. Pairs server-side rendering on entry/login routes with client-side rendering for authenticated dashboards, RxJS-driven state, a SignalR notification hub with REST fallback, and a reusable component system (CKEditor rich-text, PDF.js preview, postcode lookup) — shipped through an Azure DevOps CI pipeline behind nginx and PM2.',
      },
      {
        title: 'AI-Powered HRMS',
        tech: ['React.js', 'AI'],
        current: true,
        span: 2,
        description:
          'An HR management platform built in React around an AI-driven attendance engine. Implements configurable shift scheduling, independent break tracking, leave workflows, and attendance regularization, enforced through a role-based organizational hierarchy with granular permissions — delivered via a modular component architecture that keeps attendance and approval views in sync.',
      },
      {
        title: 'Amply Finance',
        tech: ['Next.js', 'SSR'],
        span: 3,
        description:
          'A server-rendered marketing and product site built in Next.js for mutual funds, loans, and insurance. Leverages Next.js SSR/SSG for SEO and fast first paint, backed by a modular, fully responsive component architecture and optimised asset delivery.',
      },
      {
        title: 'Wealthmax Website Revamp',
        tech: ['Angular'],
        span: 3,
        description:
          'A ground-up rebuild of the corporate Wealthmax website in Angular, replacing the legacy site with a modular, component-driven architecture, reusable UI primitives, and a responsive, performance-tuned layout.',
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
          'An AI-powered applicant tracking system covering the full hiring lifecycle in React. Integrates resume parsing to extract structured candidate data, AI-generated job descriptions matched against parsed resumes for best-fit scoring, API-driven interview-question generation, and automated bot interviews powered by the Abby Bot engine — all governed by a configurable role and user hierarchy.',
      },
      {
        title: 'Reme',
        tech: ['Next.js', 'AI'],
        span: 2,
        description:
          'An AI-assisted expense and reimbursement platform built in Next.js. Ingests receipts via image upload or WhatsApp, runs them through an AI validation pipeline that classifies each claim as legitimate or potentially fraudulent, and routes approvals through a configurable multi-level organizational hierarchy.',
      },
      {
        title: 'Abby Bot',
        tech: ['React.js'],
        span: 2,
        description:
          'A no-code conversational-AI builder in React featuring a visual, node-based canvas where users compose bot flows by connecting nodes — no development required. The same engine powers the automated interviews inside Hire Central.',
      },
      {
        title: 'NG Terminal',
        tech: ['React.js'],
        span: 2,
        description:
          'A shipment and cargo management system built in React for terminal operations, providing tracking, coordination, and status management across the logistics workflow through data-rich dashboards and reporting.',
      },
      {
        title: 'HRMS',
        tech: ['React.js'],
        span: 2,
        description:
          'A React-based HR management system covering core people operations — employee records, attendance, leave management, and organizational structure — delivered through a modular, responsive component architecture.',
      },
    ],
  },
  {
    company: 'PharmIT Services',
    projects: [
      {
        title: 'Field Force',
        tech: ['React.js', 'Microservices'],
        span: 3,
        description:
          'A microservices-based SaaS platform for pharmaceutical field operations. Handles doctor-to-employee assignment, leave, and attendance at scale, with a React frontend consuming independently deployable backend services.',
      },
      {
        title: 'MR ERP System',
        tech: ['React.js'],
        span: 3,
        description:
          'A React ERP for medical-representative field tracking — scheduling doctor visits, mapping products to each visit, and capturing demo start times and durations — surfaced through analytical reports that give management full visibility into field performance.',
      },
    ],
  },
]

const ProjectCard = ({ project, indexLabel }) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.article
      className={`portfolio_item hud-corners${project.featured ? ' is-featured' : ''}`}
      style={{ gridColumn: `span ${project.span}` }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="portfolio_item-top">
        <span className='portfolio_index'>{indexLabel}</span>
        {project.current && <span className='portfolio_badge'>Current</span>}
      </div>

      <h4>{project.title}</h4>

      <p className={expanded ? 'portfolio_desc' : 'portfolio_desc is-clamped'}>
        {project.description}
      </p>

      <button
        type='button'
        className='portfolio_toggle'
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        {expanded ? <HiMinus /> : <HiPlus />}
        {expanded ? 'Less' : 'Read more'}
      </button>

      <div className="portfolio_tech">
        {project.tech.map((t) => (
          <span className='portfolio_tag' key={t}>{t}</span>
        ))}
      </div>
    </motion.article>
  )
}

const Portfolio = () => {
  let counter = 0

  return (
    <section id='portfolio'>
      <SectionHead index='04 / 06' eyebrow='My Recent Work' title='Projects' />

      <div className="container portfolio_container">
        {projectGroups.map((group) => (
          <div className='portfolio_group' key={group.company}>
            <Reveal className='portfolio_group-head'>
              <h3>{group.company}</h3>
              <span className='mono-label'>
                {String(group.projects.length).padStart(2, '0')} projects
              </span>
            </Reveal>

            <div className="portfolio_grid">
              {group.projects.map((project) => {
                counter += 1
                return (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    indexLabel={String(counter).padStart(2, '0')}
                  />
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Portfolio
