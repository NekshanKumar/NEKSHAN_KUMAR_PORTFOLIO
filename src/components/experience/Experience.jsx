import React from 'react'
import './Experience.css'
import SectionHead from '../common/SectionHead'
import Reveal from '../common/Reveal'

/*
 * Content note: mirrored in api/_data/portfolioContext.js for the chatbot.
 */
const skills = [
  'React.js',
  'Next.js',
  'Angular',
  'JavaScript',
  'HTML',
  'CSS',
  'Tailwind CSS',
  'Bootstrap',
  'Semantic UI',
  'jQuery',
]

const alsoUsed = [
  { area: 'Backend', items: 'Node.js, Grails, REST APIs, microservices' },
  { area: 'Architecture', items: 'Nx monorepos, server rendering, RxJS, SignalR' },
  { area: 'Shipping', items: 'Azure DevOps, nginx, PM2, Git, GitHub' },
  { area: 'Planning', items: 'Azure Boards, JIRA, Zoho, agile sprints' },
  { area: 'Domains', items: 'Fintech, HR and hiring, pharmaceutical field teams' },
]

const Experience = () => {
  return (
    <section id='experience'>
      <SectionHead title='Technical Skills' />

      <div className="container experience_container">
        <Reveal className='experience_panel'>
          <div className="experience_panel-head">
            <span className='mono-label'>Frontend</span>
            <span className='text-dim experience_count'>{skills.length} skills</span>
          </div>

          <div className="experience_skills">
            {skills.map((name) => (
              <div className='experience_skill' key={name}>
                <h4>{name}</h4>
                <span className='experience_leader' aria-hidden='true' />
                <span className='experience_level'>Experienced</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className='experience_panel experience_panel-log'>
          <div className="experience_panel-head">
            <span className='mono-label'>What I use around it</span>
          </div>

          <dl className="experience_log">
            {alsoUsed.map(({ area, items }) => (
              <div className='experience_log-row' key={area}>
                <dt>{area}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

export default Experience
