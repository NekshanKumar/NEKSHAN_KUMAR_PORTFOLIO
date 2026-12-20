import React from 'react'
import './Experience.css'
import SectionHead from '../common/SectionHead'
import Reveal from '../common/Reveal'

/*
 * Content note: mirrored in api/_data/portfolioContext.js for the chatbot.
 * Proficiency drives the segment meter — 'Experienced' lights 3, 'Intermediate' 2.
 */
const skills = [
  { name: 'HTML', level: 'Experienced' },
  { name: 'CSS', level: 'Experienced' },
  { name: 'Bootstrap', level: 'Experienced' },
  { name: 'Semantic UI', level: 'Intermediate' },
  { name: 'Tailwind', level: 'Experienced' },
  { name: 'Javascript', level: 'Experienced' },
  { name: 'Reactjs', level: 'Experienced' },
  { name: 'Nextjs', level: 'Experienced' },
  { name: 'Angular', level: 'Experienced' },
  { name: 'Jquery', level: 'Intermediate' },
]

const highlights = [
  'Built scalable, user-centric web applications using modern frontend technologies.',
  'Integrated microservices and AI-driven features to enhance product functionality.',
  'Designed and implemented mobile-first, responsive interfaces for diverse user bases.',
  'Collaborated with cross-functional teams to deliver high-performance solutions.',
]

const SEGMENTS = 3

const Meter = ({ level }) => {
  const lit = level === 'Experienced' ? 3 : 2

  return (
    <span className='experience_meter' aria-hidden='true'>
      {Array.from({ length: SEGMENTS }, (_, i) => (
        <span
          key={i}
          className={i < lit ? 'experience_segment is-lit' : 'experience_segment'}
        />
      ))}
    </span>
  )
}

const Experience = () => {
  return (
    <section id='experience'>
      <SectionHead index='02 / 06' eyebrow='What Skills I Have' title='Technical Skills' />

      <div className="container experience_container">
        <Reveal className='experience_panel'>
          <div className="experience_panel-head">
            <span className='mono-label'>Frontend Development</span>
            <span className='text-dim experience_count'>{skills.length} tracked</span>
          </div>

          <div className="experience_skills">
            {skills.map(({ name, level }) => (
              <div className='experience_skill' key={name}>
                <h4>{name}</h4>
                <div className="experience_skill-meta">
                  <small className='mono-label experience_level'>{level}</small>
                  <Meter level={level} />
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className='experience_panel experience_panel-log' delay={0.12}>
          <div className="experience_panel-head">
            <span className='mono-label'>Experience Description</span>
          </div>

          <div className="experience_log">
            <p>
              Experienced Frontend Developer with 3+ years in building SaaS platforms, ATS systems, and microservices-based products. Proficient in React.js, Next.js, and Angular, with expertise in creating adaptive and responsive designs for seamless user experiences across devices.
            </p>

            <span className='mono-label experience_log-title'>Key Highlights</span>

            <ul>
              {highlights.map((text) => (
                <li key={text}>
                  <span className='experience_log-caret'>&gt;</span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <p className='text-dim'>
              Passionate about crafting innovative, efficient, and impactful digital products with a focus on usability and performance.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Experience
