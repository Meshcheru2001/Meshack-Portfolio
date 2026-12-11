
import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Menu,
  X,
  Code2,
  Database,
  Layers3,
  MapPin,
  Award,
} from 'lucide-react'

import './styles.css'

const PROFILE = {
  name: 'CHERUIYOT MESHACK',
  initials: 'MC',
  role: 'Software Developer',
  email: '',
  whatsapp: '254743497214',
  location: 'Kenya',
  github: 'https://github.com/Meshcheru2001',
  linkedin: 'https://www.linkedin.com/in/meshackcheru2001',
  cv: '/Meshack-Cheruiyot-CV.pdf',
}

const projects = [
  {
    number: '01',
    name: 'Smart Inventory Management System',
    type: 'Full-stack web application',
    description:
      'An inventory management platform designed to help a retail business organize products, suppliers, users and orders through a centralized system.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    outcome:
      'Built as a final-year software development project for a retail-store use case.',
    github: 'https://github.com/Meshcheru2001/Inventory-MS',
    demo: '',
  },
  {
    number: '02',
    name: 'DUKA Stock Advisor',
    type: 'AI-assisted application',
    description:
      'A project exploring how software and data-driven assistance can help small retail businesses make more informed stock decisions.',
    stack: ['Python', 'AI integration', 'JavaScript'],
    outcome:
      'Developed collaboratively as a practical software project.',
    github: 'https://github.com/Meshcheru2001/Duka-Stock-Advisor',
    demo: '',
  },
  {
    number: '03',
    name: 'JavaScript Number Checker',
    type: 'Interactive JavaScript app',
    description:
      'A browser-based tool for checking a number entered by the user and presenting the result clearly.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    outcome:
      'Practised numeric input handling, DOM interaction and conditional logic.',
    github: 'https://github.com/Meshcheru2001/JavaScript-Number-Checker',
    demo: '',
  },
]

const skillGroups = [
  {
    icon: Code2,
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    icon: Layers3,
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'PHP', 'REST APIs'],
  },
  {
    icon: Database,
    title: 'Databases & tools',
    items: ['MongoDB', 'MySQL', 'Git', 'GitHub', 'Postman'],
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const nav = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Journey', '#experience'],
    ['Certification', '#certifications'],
    ['Contact', '#contact'],
  ]

  const whatsappLink = `https://wa.me/${PROFILE.whatsapp}?text=Hello%20Meshack%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity.`

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <header className="site-header">
        <nav className="nav-wrap" aria-label="Main navigation">
          <a
            className="brand"
            href="#home"
            onClick={closeMenu}
            aria-label="Cheruiyot Meshack home"
          >
            <span className="brand-mark">CM</span>
            <span>
              Cheruiyot <span className="brand-dot">Meshack</span>
            </span>
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <div
            id="main-navigation"
            className={`nav-links ${menuOpen ? 'nav-open' : ''}`}
          >
            {nav.map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu}>
                {label}
              </a>
            ))}

            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Let's talk <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero section-shell">
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES
            </div>

            <div className="hero-profile">
              <img
                src="/meshack.jpg"
                alt="Cheruiyot Meshack"
                className="profile-photo"
              />
            </div>

            <p className="eyebrow">
              HELLO, I'M {PROFILE.name}
            </p>

            <h1>
              I build thoughtful
              <br />
              <span>digital experiences.</span>
            </h1>

            <p className="hero-description">
              I'm a software development student and aspiring developer
              focused on building practical, responsive web applications
              that solve real problems.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a className="button button-secondary" href="#contact">
                Get in touch <Mail size={16} />
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <MapPin size={15} /> Based in {PROFILE.location}
              </span>
              <span className="meta-divider" />
              <span>Software Development · KCA University</span>
            </div>
          </div>

          {/* SIMPLE PERSONAL MONOGRAM */}
          <div className="hero-art" aria-hidden="true">
            <div className="hero-minimal-card">
              <span className="hero-minimal-index">SOFTWARE DEVELOPMENT</span>
              <div className="hero-monogram">CM</div>
              <span className="hero-minimal-accent" />
              <p className="hero-minimal-role">SOFTWARE DEVELOPER</p>
              <div className="hero-minimal-stack">
                <span>React</span><i />
                <span>Node.js</span><i />
                <span>Python</span><i />
                <span>HTML</span><i />
                <span>CSS</span><i />
                <span>Tailwind CSS</span>
              </div>
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        {/* ABOUT */}
        <section id="about" className="section-shell section-block">
          <div className="section-heading">
            <p className="eyebrow">01 / ABOUT ME</p>
            <h2>
              Developer in progress.
              <br />
              <span>Problem solver by nature.</span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-lead">
              <p className="large-copy">
                I enjoy turning ideas into useful, reliable software — and
                I'm intentional about getting better with every project.
              </p>
            </div>

            <div className="about-text">
              <p>
                I'm pursuing a Bachelor of Science in Software Development
                at KCA University. My interests are in frontend and
                full-stack development, where thoughtful design meets
                solid engineering.
              </p>

              <p>
                I learn by building: breaking problems down, exploring
                solutions, writing code, testing, and improving the result.
                I'm currently looking for an opportunity to contribute to
                a development team, learn from experienced engineers, and
                grow through real-world work.
              </p>

              <a className="text-link" href="#contact">
                Let's connect <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="stat-row">
            <div>
              <strong>React</strong>
              <span>UI development</span>
            </div>
            <div>
              <strong>Node.js</strong>
              <span>Server-side development</span>
            </div>
            <div>
              <strong>MongoDB</strong>
              <span>Data management</span>
            </div>
            <div>
              <strong>Always learning</strong>
              <span>Growth mindset</span>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="skills-section">
          <div className="section-shell section-block">
            <div className="section-heading">
              <p className="eyebrow">02 / TOOLKIT</p>
              <h2>
                Technologies I work with<span>.</span>
              </h2>
              <p className="section-intro">
                Tools and technologies I've used in coursework, personal
                projects and collaborative development.
              </p>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group) => {
                const Icon = group.icon

                return (
                  <article className="skill-card" key={group.title}>
                    <div className="skill-icon">
                      <Icon size={21} />
                    </div>

                    <h3>{group.title}</h3>

                    <div className="skill-tags">
                      {group.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section-shell section-block">
          <div className="section-heading project-heading">
            <div>
              <p className="eyebrow">03 / SELECTED WORK</p>
              <h2>
                Projects that make
                <br />
                <span>ideas practical.</span>
              </h2>
            </div>

            <p className="section-intro">
              A selection of projects that reflect my learning,
              problem-solving and hands-on development experience.
            </p>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-visual" aria-hidden="true">
                  <span className="project-visual-index">SELECTED WORK</span>
                  <span className="project-visual-number">{project.number}</span>
                  <span className="project-visual-accent" />
                </div>

                <div className="project-info">
                  <div className="project-topline">
                    <span>{project.number} / PROJECT</span>
                    <span>{project.type}</span>
                  </div>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <p className="project-outcome">
                    <strong>Focus:</strong> {project.outcome}
                  </p>

                  <div className="project-stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Source code <ArrowUpRight size={15} />
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live preview <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="project-note">
            Live demos will be added as projects are deployed.
          </p>
        </section>

        {/* EDUCATION AND JOURNEY */}
        <section id="experience" className="experience-section">
          <div className="section-shell section-block">
            <div className="section-heading">
              <p className="eyebrow">04 / MY JOURNEY</p>
              <h2>
                Learning, building<span>, growing.</span>
              </h2>
            </div>

            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-date">2022 – PRESENT</div>
                <div className="timeline-marker" />

                <div className="timeline-content">
                  <span className="timeline-type">EDUCATION</span>

                  <h3>BSc Software Development</h3>

                  <p className="timeline-place">
                    KCA University · School of Technology
                  </p>

                  <p>
                    Building a foundation in software engineering,
                    programming, databases, web development and system
                    design.
                  </p>
                </div>
              </article>

              <article className="timeline-item">
                <div className="timeline-date">ONGOING</div>
                <div className="timeline-marker" />

                <div className="timeline-content">
                  <span className="timeline-type">PRACTICAL DEVELOPMENT</span>

                  <h3>Personal and collaborative projects</h3>

                  <p className="timeline-place">
                    Software development and continuous learning
                  </p>

                  <p>
                    Applying programming concepts through practical
                    applications, GitHub collaboration, frontend
                    development and backend integration.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="section-shell section-block">
          <div className="section-heading">
            <p className="eyebrow">05 / CERTIFICATIONS</p>
            <h2>
              Growing my skills<span>.</span>
            </h2>
            <p className="section-intro">
              Professional learning and certifications that support my
              software development journey.
            </p>
          </div>

          <div className="skills-grid certification-grid">
            <article className="skill-card">
              <div className="skill-icon">
                <Award size={21} />
              </div>

              <h3>Responsive Web Design</h3>

              <p>FreeCodeCamp</p>

              <div className="skill-tags">
                <span>HTML</span>
                <span>CSS</span>
                <span>Responsive Design</span>
                <span>Accessibility</span>
              </div>

              <p className="project-outcome">
                Currently completing the certification curriculum.
              </p>

              <span className="certification-status">In Progress</span>

              <a
                className="text-link"
                href="https://www.freecodecamp.org/learn/2022/responsive-web-design/"
                target="_blank"
                rel="noopener noreferrer"
              >
                View curriculum <ArrowUpRight size={16} />
              </a>
            </article>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section-shell contact-section">
          <div className="contact-panel">
            <div>
              <p className="eyebrow">06 / CONTACT</p>

              <h2>
                Have a role or a
                <br />
                <span>good problem to solve?</span>
              </h2>

              <p className="contact-copy">
                I'm open to junior software developer roles, internships
                and opportunities to learn and contribute. I'd be glad to
                hear from you.
              </p>

              <div className="hero-actions">
                {PROFILE.email && (
                  <a
                    className="button button-light"
                    href={`mailto:${PROFILE.email}?subject=Software%20Development%20Opportunity`}
                  >
                    Send me an email <ArrowUpRight size={17} />
                  </a>
                )}

                <a
                  className="button button-light"
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp <ArrowUpRight size={17} />
                </a>
              </div>
            </div>

            <div className="contact-aside">
              {PROFILE.email && (
                <>
                  <span className="contact-label">EMAIL</span>
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </>
              )}

              <span className="contact-label">WHATSAPP</span>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                +254 743 497 214
              </a>

              <span className="contact-label">LOCATION</span>
              <p>Kenya</p>

              <span className="contact-label">ELSEWHERE</span>

              <div className="social-links">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <ArrowUpRight size={15} />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">CM</span>
          <span>
            Cheruiyot Meshack<span className="brand-dot">.</span>
          </span>
        </a>

        <p>Designed & built by {PROFILE.name}.</p>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
