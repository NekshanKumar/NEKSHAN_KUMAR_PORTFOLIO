import React from 'react';
import './About.css';
import ME from '../../assets/niks-formal.jpeg';
import SectionHead from '../common/SectionHead';
import Reveal from '../common/Reveal';
import Magnetic from '../common/Magnetic';
import { TEAM_SIZE_WORD } from '../../data/career';

/*
 * Content note: the chatbot is grounded on a mirror of this copy in
 * api/_data/portfolioContext.js — update both when editing text here.
 */
const details = [
  { label: 'Based in', value: 'Jammu & Kashmir, India' },
  { label: 'Leading', value: `A team of ${TEAM_SIZE_WORD}` },
  { label: 'Studied', value: 'B.Tech, Computer Science' },
  { label: 'College', value: 'Model Institute of Engineering and Technology, 2017–2021' },
];

const highlights = [
  <>I work in <b>React.js</b>, <b>Next.js</b> and <b>Angular</b>, and decide how our frontends are put together.</>,
  <>I mentor the team and answer for the quality of the code we ship.</>,
  <>Most of what I build is multi-tenant SaaS: one product, many companies, each with its own roles and permissions.</>,
  <>I have put <b>AI</b> into real products: resume parsing, fraud checks on expense receipts, and automated interviews.</>,
];

const About = () => {
  return (
    <section id='about'>
      <SectionHead title='About Me' />

      <div className="container about_container">
        <Reveal className='about_aside'>
          <div className="about_image">
            <div className="photo_print">
              <img src={ME} alt="Nekshan Kumar" />
            </div>
          </div>

          <dl className="about_details">
            {details.map(({ label, value }) => (
              <div className="about_detail" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className='about_content'>
          <p className='about_lead'>
            I’m <b>Nekshan Kumar</b>, a senior frontend developer and team lead. I started in December 2022, building React apps for a pharmaceutical company. I then spent two and a half years on hiring and expense software at People Central. Since November 2025 I have led the frontend at Wealthmax Financial Advisory.
          </p>

          <ul className='about_list'>
            {highlights.map((text, i) => (
              <li key={i}>
                <span className='about_list-marker'>*</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>

          <p className='text-dim'>
            Need someone to lead a frontend, or to untangle one? Write to me.
          </p>

          <Magnetic className='about_cta-wrap'>
            <a href="#contact" className='btn btn-primary about_cta'>Let's Talk</a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
