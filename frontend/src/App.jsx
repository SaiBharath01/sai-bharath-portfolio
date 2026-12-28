import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Send,
  Terminal,
  X,
} from 'lucide-react';
import {
  certifications,
  education,
  profile,
  projects,
  skills,
} from './data';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8080';

function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    ['About', 'about'],
    ['Skills', 'skills'],
    ['Projects', 'projects'],
    ['Journey', 'journey'],
    ['Contact', 'contact'],
  ];

  return (
    <header className="header">
      <a className="brand" href="#home">
        SB<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? 'nav nav-open' : 'nav'}>
        {links.map(([label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <a
          className="nav-cta"
          href={`${import.meta.env.BASE_URL}resume.pdf`}
          download
        >
          Download CV ↗
        </a>
      </nav>
    </header>
  );
}

function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('');
  const [photoOpen, setPhotoOpen] = useState(false);
  const [photoTilt, setPhotoTilt] = useState({ x: 0, y: 0 });
  const [sending, setSending] = useState(false);
  const photoRef = useRef(null);

  function movePhoto(e) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const rect = photoRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setPhotoTilt({ x: y * -12, y: x * 14 });
    photoRef.current.style.setProperty(
      '--pointer-x',
      `${(x + 0.5) * 100}%`,
    );
    photoRef.current.style.setProperty(
      '--pointer-y',
      `${(y + 0.5) * 100}%`,
    );
  }

  function resetPhoto() {
    setPhotoTilt({ x: 0, y: 0 });
  }

  function handlePhotoKey(e) {
    if (e.key === 'Escape') {
      setPhotoOpen(false);
    }
  }

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    setStatus('');

    try {
      const res = await fetch(`${API}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error('Request failed');

      setStatus('Thanks! Your message was sent.');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus(
        'Could not connect to the contact service. Please email me directly.',
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <Header />

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse" />
              OPEN TO LEARNING & BUILDING
            </div>

            <h1>
              Hi, I’m <span>Sai Bharath.</span>
              <br />
              I build things for the web.
            </h1>

            <p className="hero-lead">
              Java-focused software developer crafting practical, dependable
              applications with clean code and thoughtful user experiences.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="button secondary" href="#contact">
                Let’s connect <Mail size={16} />
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <MapPin size={15} /> {profile.location}
              </span>
              <span>
                <Code2 size={15} /> Java · Spring Boot · React
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <button
              ref={photoRef}
              type="button"
              className="portrait-frame portrait-interactive"
              style={{
                transform: `perspective(1000px) rotateX(${photoTilt.x}deg) rotateY(${photoTilt.y}deg)`,
              }}
              onPointerMove={movePhoto}
              onPointerLeave={resetPhoto}
              onFocus={() => setPhotoTilt({ x: -3, y: 4 })}
              onBlur={resetPhoto}
              onClick={() => setPhotoOpen(true)}
              aria-label="Enlarge Sai Bharath’s profile photo"
            >
              <img
                src={`${import.meta.env.BASE_URL}profile.webp`}
                alt="Portrait of Sai Bharath Gollavilli"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="portrait-fallback">SB</div>
              <span className="photo-hint">
                VIEW PORTRAIT <ArrowUpRight size={13} />
              </span>
            </button>

            <div className="floating-card">
              <span className="float-icon">
                <Terminal size={17} />
              </span>
              <div>
                <b>Always learning</b>
                <small>Building skills, one project at a time</small>
              </div>
            </div>

            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
          </div>

          <a className="scroll-hint" href="#about">
            <ArrowDown size={15} /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>

          <div className="section-heading">
            <h2>
              Curious mind.
              <br />
              <span>Builder’s mindset.</span>
            </h2>
            <p>{profile.intro}</p>
          </div>

          <div className="about-grid">
            <div className="about-note">
              <span className="quote-mark">“</span>
              <p>
                I enjoy turning ideas into useful applications, understanding how
                systems work, and learning technologies that help me become a
                better engineer.
              </p>
              <span className="note-sign">— Sai Bharath</span>
            </div>

            <div className="quick-facts">
              <div>
                <small>EDUCATION</small>
                <b>MCA — Computer Science</b>
              </div>
              <div>
                <small>FOCUS</small>
                <b>Backend & Full-stack Development</b>
              </div>
              <div>
                <small>CORE STACK</small>
                <b>Java · Spring Boot · MySQL</b>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-kicker">02 / TOOLKIT</div>

          <div className="section-title-row">
            <h2>
              Skills I work with<span>.</span>
            </h2>
            <p>A growing toolkit for solving real-world problems.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, i) => (
              <article className="skill-card" key={skill.group}>
                <div className="skill-index">0{i + 1}</div>
                <h3>{skill.group}</h3>
                <div className="chips">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>

          <div className="section-title-row">
            <h2>
              Projects & practice<span>.</span>
            </h2>
            <p>
              Applications developed as part of my learning and project
              experience.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>

                <div className="project-main">
                  <div className="project-category">
                    {project.category}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="feature-list">
                    {project.features.map((feature) => (
                      <span key={feature}>↗ {feature}</span>
                    ))}
                  </div>

                  <div className="project-stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>

                <div className="project-mark">
                  <ArrowUpRight size={25} />
                </div>
              </article>
            ))}
          </div>

          <p className="project-footnote">
            Project descriptions are based on the experience listed in my resume.
            Repository and live-demo links can be added once the projects are
            published.
          </p>
        </section>

        <section className="section journey-section" id="journey">
          <div className="section-kicker">04 / MY JOURNEY</div>

          <div className="journey-grid">
            <div>
              <h2>
                Education<span>.</span>
              </h2>

              <div className="timeline">
                {education.map((item) => (
                  <div className="timeline-item" key={item.degree}>
                    <div className="timeline-dot" />
                    <small>{item.period}</small>
                    <h3>{item.degree}</h3>
                    <p>{item.school}</p>
                    <b>{item.score}</b>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2>
                Experience &<br />
                certifications<span>.</span>
              </h2>

              <div className="cert-card">
                <BriefcaseBusiness size={21} />
                <h3>Virtual Internship</h3>
                <p>Online Social Network — Vcube Software Solutions</p>
                <span>2 months</span>
              </div>

              {certifications.slice(1).map((certification) => (
                <div className="cert-line" key={certification}>
                  <GraduationCap size={18} />
                  <p>{certification}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-kicker">05 / GET IN TOUCH</div>

          <div className="contact-grid">
            <div>
              <h2>
                Have a project
                <br />
                in mind? <span>Let’s talk.</span>
              </h2>
              <p className="contact-intro">
                I’m always happy to connect, exchange ideas and explore
                opportunities to build something useful.
              </p>

              <a className="contact-email" href={`mailto:${profile.email}`}>
                <Mail size={18} />
                {profile.email}
                <ArrowUpRight size={16} />
              </a>

              <div className="social-links">

                <a
                  href="https://github.com/SaiBharath01"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card"
                >
                  <Github className="social-icon github-icon" />

                  <div className="social-info">
                    <span>GitHub</span>
                    <small>View my code</small>
                  </div>

                  <ArrowUpRight className="social-arrow" />
                </a>

                <a
                  href="https://www.linkedin.com/in/sai-bharath-gollavilli/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card"
                >
                  <Linkedin className="social-icon linkedin-icon" />

                  <div className="social-info">
                    <span>LinkedIn</span>
                    <small>Connect with me</small>
                  </div>

                  <ArrowUpRight className="social-arrow" />
                </a>

              </div>
            </div>

            <form className="contact-form" onSubmit={submit}>
              <label>
                Your name
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Name"
                />
              </label>

              <label>
                Email address
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Your message
                <textarea
                  required
                  rows="4"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell me what you have in mind..."
                />
              </label>

              <button className="button primary" disabled={sending}>
                {sending ? 'Sending...' : 'Send message'}
                <Send size={16} />
              </button>

              {status && (
                <p className="form-status">
                  <CheckCircle2 size={16} />
                  {status}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {photoOpen && (
        <div
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Profile photo enlarged"
          onClick={() => setPhotoOpen(false)}
          onKeyDown={handlePhotoKey}
        >
          <button
            className="photo-close"
            type="button"
            onClick={() => setPhotoOpen(false)}
            aria-label="Close enlarged photo"
          >
            <X size={22} />
          </button>
          <img
            src="/profile.webp"
            alt="Sai Bharath Gollavilli — profile portrait"
            onClick={(e) => e.stopPropagation()}
          />
          <p>Sai Bharath Gollavilli</p>
        </div>
      )}

      <footer>
        <a className="brand" href="#home">
          SB<span>.</span>
        </a>
        <p>
          Designed & built by Sai Bharath Gollavilli · ©{' '}
          {new Date().getFullYear()}
        </p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
