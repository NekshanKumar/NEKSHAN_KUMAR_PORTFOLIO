import React from 'react';
import './About.css';
import ME from '../../assets/niks.jpeg';
import { FaAward } from 'react-icons/fa';
import { FaBuilding } from 'react-icons/fa';
import { VscFolderLibrary } from 'react-icons/vsc';

const About = () => {
  return (
    <section id='about'>
      <h5>Get To Know</h5>
      <h2>About Me</h2>
      <div className="container about_container">
        <div className="about_me">
          <div className="about_me-image">
            <img src={ME} alt="Nekshan Kumar" />
          </div>
        </div>
        <div className="about_content">
          <div className="about_cards">
            <article className="about_card">
              <FaAward className='about_icon' />
              <h5>Experience</h5>
              <small>3+ Years</small>
            </article>
            <article className="about_card">
              <FaBuilding className='about_icon' />
              <h5>Companies</h5>
              <small>3 Companies</small>
            </article>
            <article className="about_card">
              <VscFolderLibrary className='about_icon' />
              <h5>Projects</h5>
              <small>11+ Projects Completed</small>
            </article>
          </div>
          <p>
            I’m <b>Nekshan Kumar</b>, a Frontend Engineer with 3+ years of experience architecting and delivering scalable, high-performance web applications across the pharmaceutical, HR, and fintech domains. I currently serve as a <b>Team Lead</b> at Wealthmax Financial Advisory, where I drive frontend architecture, mentor developers, and own the delivery of complex, multi-tenant SaaS products.
          </p>
          <ul>
            <li>Built enterprise-grade SaaS platforms and ATS systems using <b>React.js</b>, <b>Next.js</b>, and <b>Angular</b>.</li>
            <li>Architected multi-tenant, microservices-based applications with SSR and real-time capabilities.</li>
            <li>Integrated <b>AI-driven</b> features — resume parsing, expense-fraud detection, and automated interviews.</li>
            <li>Engineered responsive, accessible, and performance-optimised interfaces across all device sizes.</li>
            <li>Led cross-functional teams to translate business requirements into reliable, maintainable products.</li>
          </ul>
          <p>
            I’m passionate about building impactful digital experiences — pairing modern engineering practices with clean, maintainable architecture to solve real-world business challenges at scale.
          </p>
          <a href="#contact" className='btn btn-primary'>Let's Talk</a>
        </div>
      </div>
    </section>
  );
};

export default About;
