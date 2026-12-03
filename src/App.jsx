import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, MoveUpRight } from 'lucide-react'
import { useState } from 'react'
import { experience, profile, projects, skills } from './data'

function SectionLabel({ children, number }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  )
}

function ProjectVisual({ type }) {
  return (
    <div className={`project-visual visual-${type}`} aria-hidden="true">
      <div className="visual-top"><span /><span /><span /><i /></div>
      {type === 'libbi' && (
        // <div className="libbi-layout">
        //   <div className="mock-sidebar"><b /><span /><span /><span /><span /></div>
        //   <div className="mock-main"><div className="mock-heading" /><div className="mock-cards"><i /><i /><i /></div><div className="mock-chart"><b /><b /><b /><b /><b /><b /><b /></div></div>
        // </div>
        <img src="/libbi.png" alt="Libbi Home" />
      )}
      {type === 'haifin' && (
        <img src="/haifin.png" alt="Haifin Home" />
      )}
      {type === 'consonance' && (
        <img src="/consonance.png" alt="Consonance Home" />
      )}
      {type === 'fragments' && (
        <img src="/fragments.png" alt="Fragments Home" />
      )}
      {type === 'commerce' && (
        <img src="/directmacro.png" alt="DirectMacro Home" />
      )}
      {type === 'corporate' && (
        <img src="/avanza.png" alt="Avanza Home" />
      )}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu}><span className="brand-mark">M.</span><span>Mehr Abbas</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-resume" href={profile.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="availability-dot" /> FRONTEND DEVELOPER <span className="eyebrow-divider">/</span> {profile.location.toUpperCase()}</div>
            <h1>{profile.headline.split('thoughtful')[0]}<em>thoughtful</em> digital experiences.</h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowDownRight size={17} /></a>
              <a className="text-link" href="#contact">Let's talk <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="hero-art">
            <div className="art-grid" />
            <div className="art-card">
              <img src='/hero-image.webp' alt='Hero image' />
            </div>
          </div>
        </section>

        <section id="work" className="section-wrap work-section">
          <div className="section-heading">
            <SectionLabel number="01">Selected work</SectionLabel>
            <p>A selection of interfaces and products I've helped bring to life.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.featured ? 'project-featured' : ''}`} key={project.number}>
                <a className="project-image-link" href={project.link || '#contact'} target={project.link ? '_blank' : undefined} rel="noreferrer" aria-label={`Open ${project.name}`}>
                  <ProjectVisual type={project.visual} />
                  <span className="project-open"><MoveUpRight size={17} /></span>
                </a>
                <div className="project-meta"><span>{project.number} / {project.type}</span><span>SELECTED PROJECT</span></div>
                <div className="project-title-row"><h3>{project.name}</h3>{project.link && <a href={project.link} target="_blank" rel="noreferrer" className="project-external">{project.linkLabel} <ArrowUpRight size={14} /></a>}</div>
                <p className="project-description">{project.description}</p>
                <p className="project-contribution"><strong>Contribution</strong> {project.contribution}</p>
                <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="section-wrap about-grid">
            <div><SectionLabel number="02">A little about me</SectionLabel>

              <div class="mt-50">
                <SectionLabel >Education:</SectionLabel>
                <div class="experience-list"><article class="experience-item mt-50">
                  <div class="experience-number">a)</div>
                  <div class="experience-details"><h3>BS Computer Science</h3><div class="company-line">NFC-Institute of Engineering &
                    Technology, Multan </div> </div><div class="experience-period">Oct 2017 - Sep 2021</div></article>
                </div>
                <div class="experience-list"><article class="experience-item mt-50">
                  <div class="experience-number">b)</div>
                  <div class="experience-details"><h3>F.Sc</h3><div class="company-line">Fazaia Degree College MRF, Kamra </div> </div><div class="experience-period">April 2014 - Aug 2016
                  </div></article>
                </div>
              </div>
            </div>
            <div className="about-content">
              <h2>Good interfaces make complex things feel simple.</h2>
              <p className="about-lead">I'm Mehr, a frontend developer with 4+ years of experience turning ideas and designs into dependable web experiences.</p>
              <p>I enjoy working at the intersection of design and engineering — building reusable components, thoughtful interactions and responsive interfaces that work well for real people. I've contributed to projects across SaaS, fintech, e-commerce and content-managed websites.</p>
              <div className="about-note"><span>MY APPROACH</span><p>Stay curious. Sweat the details. Keep the code maintainable.</p></div>
            </div>
          </div>
        </section>

        <section id="experience" className="section-wrap experience-section">
          <div className="section-heading">
            <SectionLabel number="03">Experience & skills</SectionLabel>
            <p>Where I've worked and the tools I use to make things.</p>
          </div>
          <div className="experience-grid">
            <div className="experience-list">
              {experience.map((job, index) => (
                <article className="experience-item" key={job.company}>
                  <div className="experience-number">0{index + 1}</div>
                  <div className="experience-details"><h3>{job.role}</h3><div className="company-line">{job.company} <span>·</span> {job.location}</div><p>{job.description}</p><div className="tag-list">{job.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
                  <div className="experience-period">{job.period}</div>
                </article>
              ))}
            </div>
            <div className="skills-panel">
              <span className="panel-kicker">TOOLKIT</span>
              {skills.map((group) => <div className="skill-group" key={group.group}><h4>{group.group}</h4><div className="skill-pills">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}
              <div className="skills-foot">Always learning, always refining.</div>
            </div>
          </div>
        </section>

        <section className="statement-section">
          <div className="section-wrap statement-inner"><span className="statement-kicker">WHAT I CARE ABOUT</span><h2>Clarity in the interface.<br /><em>Craft in the details.</em></h2><span className="statement-index">M.A. — FRONTEND ENGINEERING</span></div>
        </section>

        <section id="contact" className="section-wrap contact-section">
          <SectionLabel number="04">Get in touch</SectionLabel>
          <div className="contact-grid">
            <div><h2>Have a good project in mind?</h2><p>I'm open to frontend engineering opportunities and conversations about building useful digital products.</p><a className="button button-dark" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={17} /></a></div>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}><span><Mail size={17} /> Email</span><ArrowUpRight size={16} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><span><Linkedin size={17} /> LinkedIn</span><ArrowUpRight size={16} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><span><Github size={17} /> GitHub</span><ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-brand"><span className="brand-mark">M.</span><span>Mehr Abbas</span></div><span>Designed & built with care.</span><span>© {new Date().getFullYear()} MEHR ABBAS</span><a href="#top">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
