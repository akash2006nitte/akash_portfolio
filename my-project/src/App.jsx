import { useState, useEffect } from 'react'
import './App.css'

const initialProjects = [
  {
    title: 'Hybrid Cryptography for Secure IoT Communication',
    description:
      'Developed a hybrid cryptography framework using ECDH (SECP256R1) and AES-256-CBC on ESP32 devices to enable low-latency encrypted communication for embedded sensors.',
    tech: 'ESP32 · ECDH · AES-256 · C/C++ · Secure IoT',
  },
  {
    title: 'Proton Event Hub',
    description:
      'Built a responsive full-stack event management dashboard using React, Tailwind CSS and Node.js to manage college events, registrations, and attendee communication.',
    tech: 'React · Tailwind CSS · Node.js · MongoDB · Event Management',
  },
]

const initialCertificates = [
  {
    title: 'OWASP Web Security Fundamentals',
    issuer: 'TryHackMe',
    year: '2025',
  },
  {
    title: 'Network Security Essentials',
    issuer: 'TryHackMe',
    year: '2025',
  },
]

const skills = [
  'OWASP Top 10',
  'Nmap',
  'Burp Suite',
  'Vulnerability Assessment',
  'HTML5 & CSS3',
  'JavaScript (ES6+)',
  'React.js',
  'Tailwind CSS',
  'Bootstrap',
  'Node.js',
  'MongoDB',
  'Python',
]

const experience = [
  {
    role: 'Cyber Security & Web Development Intern',
    company: 'Corizo',
    date: 'Aug 2025 – Nov 2025',
    details: [
      'Performed network scanning using Nmap and web vulnerability testing with Burp Suite.',
      'Applied OWASP Top 10 practices to identify and mitigate phishing and web threats.',
      'Built responsive MERN-style applications with secure coding practices.',
    ],
  },
]

function App() {
  const [projects, setProjects] = useState(initialProjects)
  const [certificates, setCertificates] = useState(initialCertificates)
  const [newProject, setNewProject] = useState({ title: '', description: '', tech: '' })
  const [newCertificate, setNewCertificate] = useState({ title: '', issuer: '' })
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('theme')
      if (saved) return saved
    } catch (e) {
      // ignore
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }
    return 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch (e) {
      // ignore
    }
  }, [theme])

  const handleThemeToggle = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  const handleProjectSubmit = (event) => {
    event.preventDefault()
    if (!newProject.title.trim()) return

    setProjects((current) => [{ ...newProject, year: '2026' }, ...current])
    setNewProject({ title: '', description: '', tech: '' })
  }

  const handleCertificateSubmit = (event) => {
    event.preventDefault()
    if (!newCertificate.title.trim()) return

    setCertificates((current) => [{ ...newCertificate, year: '2026' }, ...current])
    setNewCertificate({ title: '', issuer: '' })
  }

  return (
    <div className="portfolio">
      <header className="topbar">
        <div className="brand">Akash K Shetty</div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>
        <button type="button" className="btn theme-toggle" onClick={handleThemeToggle}>
          Toggle {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </header>

      <main className="page-content">
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <span className="eyebrow">Cyber Security Engineer & Front-End Developer</span>
            <h1>Building secure web experiences with modern design and polished engineering.</h1>
            <p>
              Aspiring Cyber Security Engineer and Front-End Developer pursuing B.Tech in Computer Science (Cyber Security).
              Hands-on in network scanning, penetration testing labs, secure web development, and responsive UI design.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">View Projects</a>
              <a className="btn btn-secondary" href="#contact">Get in Touch</a>
            </div>
          </div>
          <div className="hero-panel">
            <div className="panel-card pulse-card">
              <p className="panel-title">Fast, secure web apps</p>
              <p>Responsive React interfaces with security-first development practices.</p>
            </div>
            <div className="panel-card panel-card-alt">
              <p className="panel-title">Practical cyber skills</p>
              <p>Nmap scanning, Burp Suite analysis, and OWASP mitigation across real environments.</p>
            </div>
          </div>
        </section>

        <section className="section-grid" id="about">
          <div className="section-card shine-card">
            <h2>About Me</h2>
            <p>
              I am a student of Computer Science (Cyber Security) with a passion for building secure and beautiful web applications.
              I combine practical vulnerability analysis with clean UI design to deliver projects that are user-friendly and resilient.
            </p>
            <p>
              I enjoy working on secure IoT communication, event management platforms, and web security solutions that solve real problems.
            </p>
          </div>
          <div className="section-card">
            <h2>Contact</h2>
            <p>
              Karkala, Karnataka · +91 81977 14026
            </p>
            <p>
              Email: <a href="mailto:akashshetty0901@gmail.com">akashshetty0901@gmail.com</a>
            </p>
            <p>
              GitHub: <a href="https://github.com/akash2006nitte" target="_blank" rel="noreferrer">github.com/akash2006nitte</a>
            </p>
            <p>
              LinkedIn: linkedin.com/in/akash-k-shetty-62259a2a5
            </p>
            <p>
              TryHackMe: tryhackme.com/p/akashshetty0901
            </p>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-heading">
            <span>Skills</span>
            <h2>Technical strengths</h2>
            <p>Security and development skills that power modern applications.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div key={skill} className="skill-pill">
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-heading">
            <span>Experience</span>
            <h2>Professional training</h2>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article key={item.role} className="timeline-card">
                <div className="timeline-dot" />
                <div>
                  <h3>{item.role}</h3>
                  <p className="meta">{item.company} · {item.date}</p>
                  <ul>
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-heading">
            <span>Projects</span>
            <h2>Recent work</h2>
            <p>Projects are stored in a flexible section so new work can be added instantly.</p>
          </div>
          <div className="cards-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p className="project-tech">{project.tech}</p>
              </article>
            ))}
          </div>

          <div className="form-panel">
            <div className="form-text">
              <h3>Add a new project</h3>
              <p>Use this form to keep the project section updated as your portfolio grows.</p>
            </div>
            <form className="project-form" onSubmit={handleProjectSubmit}>
              <label>
                Project title
                <input
                  value={newProject.title}
                  onChange={(event) => setNewProject({ ...newProject, title: event.target.value })}
                  placeholder="Secure web app, dashboard, or research project"
                />
              </label>
              <label>
                Short description
                <textarea
                  value={newProject.description}
                  onChange={(event) => setNewProject({ ...newProject, description: event.target.value })}
                  placeholder="What did the project solve?"
                />
              </label>
              <label>
                Tech stack
                <input
                  value={newProject.tech}
                  onChange={(event) => setNewProject({ ...newProject, tech: event.target.value })}
                  placeholder="React · Node.js · Security · IoT"
                />
              </label>
              <button type="submit" className="btn btn-primary">Add project</button>
            </form>
          </div>
        </section>

        <section className="certificates-section" id="certificates">
          <div className="section-heading">
            <span>Certificates</span>
            <h2>Professional recognition</h2>
            <p>Highlight certificates with the ability to add new achievements whenever you earn them.</p>
          </div>
          <div className="certificates-grid">
            {certificates.map((certificate) => (
              <article key={`${certificate.title}-${certificate.issuer}`} className="certificate-card">
                <h3>{certificate.title}</h3>
                <p>{certificate.issuer} · {certificate.year}</p>
              </article>
            ))}
          </div>
          <form className="certificate-form" onSubmit={handleCertificateSubmit}>
            <label>
              Certificate name
              <input
                value={newCertificate.title}
                onChange={(event) => setNewCertificate({ ...newCertificate, title: event.target.value })}
                placeholder="Security certification or training"
              />
            </label>
            <label>
              Issued by
              <input
                value={newCertificate.issuer}
                onChange={(event) => setNewCertificate({ ...newCertificate, issuer: event.target.value })}
                placeholder="TryHackMe, Coursera, etc."
              />
            </label>
            <button type="submit" className="btn btn-secondary">Add certificate</button>
          </form>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-heading">
            <span>Contact</span>
            <h2>Let’s connect</h2>
            <p>Ready to collaborate on secure front-end projects, cyber security work, or campus technology initiatives.</p>
          </div>
          <div className="contact-card">
            <p>Email: <a href="mailto:akashshetty0901@gmail.com">akashshetty0901@gmail.com</a></p>
            <p>Phone: +91 81977 14026</p>
            <p>Location: Karkala, Karnataka</p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
