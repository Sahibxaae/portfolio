import { Link } from 'react-router-dom';
import './portfolio.css';

const github = 'https://github.com/Sahibxaae';
const email = 'mailto:mohamedsahib.xaae@gmail.com';
const linkedin = 'https://www.linkedin.com/in/mohamed-sahib/';

const projects = [
  { name: 'VibeMingle', kind: 'Real-time communication', repo: 'vibe-mingle', description: 'One-to-one video and text chat with WebRTC media and Socket.IO messaging.', stack: ['React', 'TypeScript', 'Socket.IO', 'WebRTC', 'Express'] },
  { name: 'Crowdfunding Transparency', kind: 'Full-stack platform', repo: 'crowdfunding', description: 'Makes campaign finances easier to follow by showing income and expenses in one place.', stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Recharts'] },
  { name: 'Finance Tracker', kind: 'Personal finance', repo: 'Finance-tracker', description: 'Tracks personal finances and visualizes activity with charts.', stack: ['React', 'Recharts', 'Vite'] },
  { name: 'Developer Portfolio', kind: 'Personal website', repo: 'portfolio', description: 'A responsive portfolio of my development work, technical skills, and current learning.', stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
];

const skills = [
  ['Frontend', 'React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML, CSS'],
  ['Backend', 'Node.js, Express, REST APIs'],
  ['Data', 'MongoDB, Mongoose, Supabase'],
  ['Real-time', 'Socket.IO, WebRTC'],
  ['Tooling', 'Git, GitHub, Vite, Postman'],
];

export default function PortfolioHome() {
  return (
    <div className="sahib-site" id="top">
      <a className="sahib-skip" href="#main">Skip to content</a>
      <header className="sahib-header sahib-wrap">
        <a className="sahib-brand" href="#top"><span aria-hidden="true">MS</span> Mohamed Sahib</a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="main" className="sahib-wrap">
        <section className="sahib-hero" aria-labelledby="intro">
          <div>
            <p className="sahib-label">Full-stack web developer</p>
            <h1 id="intro">I build web apps<br /> that connect people<br /> and data.</h1>
            <p className="sahib-intro">I’m Mohamed Sahib, a developer from Tamil Nadu, India. I build responsive interfaces, reliable APIs, and real-time applications.</p>
            <div className="sahib-actions">
              <a className="sahib-button" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="sahib-text-link" href={github}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <aside className="sahib-focus">
            <p className="sahib-label">Currently learning</p>
            <h2>Artificial intelligence</h2>
            <p>I’m studying LLM fundamentals and exploring how AI APIs can support practical features in full-stack applications.</p>
          </aside>
        </section>
        <section id="work" className="sahib-section">
          <h2>Selected work</h2>
          <div className="sahib-grid">
            {projects.map((project) => (
              <article className="sahib-project" key={project.repo}>
                <p className="sahib-label">{project.kind}</p>
                <h3><a href={github + '/' + project.repo}>{project.name} <span aria-hidden="true">↗</span></a></h3>
                <p>{project.description}</p>
                <ul aria-label="Technologies">
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="sahib-section sahib-about">
          <div>
            <h2>About me</h2>
            <p>I enjoy turning ideas into useful products, from designing an interaction in React to building the API that supports it. My recent projects span live video and messaging, campaign finance, and data visualization.</p>
          </div>
          <dl>
            {skills.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>
        <section id="contact" className="sahib-contact">
          <h2>Let’s work together.</h2>
          <p>I’m open to developer opportunities and collaborations.</p>
          <div className="sahib-actions">
            <a className="sahib-button" href={email}>Email me <span aria-hidden="true">↗</span></a>
            <a className="sahib-text-link" href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <footer className="sahib-footer sahib-wrap">
        <span>Mohamed Sahib</span><Link to="/login">Admin login</Link><a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
