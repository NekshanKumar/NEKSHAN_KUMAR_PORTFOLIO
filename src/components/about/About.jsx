import React from 'react';
import './About.css';
import ME from '../../assets/niks-formal.jpeg';
import SectionHead from '../common/SectionHead';
import Reveal from '../common/Reveal';
import Magnetic from '../common/Magnetic';

/*
 * Content note: the chatbot is grounded on a mirror of this copy in
 * api/_data/portfolioContext.js — update both when editing text here.
 */
const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '03', label: 'Companies' },
  { value: '11+', label: 'Projects Shipped' },
];

const highlights = [
  <>Built enterprise-grade SaaS platforms and ATS systems using <b>React.js</b>, <b>Next.js</b>, and <b>Angular</b>.</>,
  <>Architected multi-tenant, microservices-based applications with SSR and real-time capabilities.</>,
  <>Integrated <b>AI-driven</b> features — resume parsing, expense-fraud detection, and automated interviews.</>,
  <>Engineered responsive, accessible, and performance-optimised interfaces across all device sizes.</>,
  <>Led cross-functional teams to translate business requirements into reliable, maintainable products.</>,
];

const About = () => {
  return (
    <section id='about'>
      <SectionHead index='01 / 06' eyebrow='Get To Know' title='About Me' />

      <div className="container about_container">
        <Reveal className='about_aside'>
          <div className="about_image hud-corners">
            <img src={ME} alt="Nekshan Kumar" />
          </div>

          <div className="about_stats">
            {stats.map(({ value, label }) => (
              <div className="about_stat" key={label}>
                <strong>{value}</strong>
                <span className="mono-label">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className='about_content' delay={0.12}>
          <p className='about_lead'>
            I’m <b>Nekshan Kumar</b>, a Frontend Engineer with 3+ years of experience architecting and delivering scalable, high-performance web applications across the pharmaceutical, HR, and fintech domains. I currently serve as a <b>Team Lead</b> at Wealthmax Financial Advisory, where I drive frontend architecture, mentor developers, and own the delivery of complex, multi-tenant SaaS products.
          </p>

          <ul className='about_list'>
            {highlights.map((text, i) => (
              <li key={i}>
                <span className='about_list-marker'>{String(i + 1).padStart(2, '0')}</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>

          <p className='text-dim'>
            I’m passionate about building impactful digital experiences — pairing modern engineering practices with clean, maintainable architecture to solve real-world business challenges at scale.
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
