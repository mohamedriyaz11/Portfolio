import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUp, ArrowUpRight, Award, BriefcaseBusiness, Code2, GraduationCap, Layers3, Mail, Menu, Moon, Phone, Server, Sun, Users, X } from 'lucide-react'
import { credentials, education, experience, profile, projects, skills } from './data'
import Hero from './Hero'
import { Counter, MagneticLink, Mark, Reveal } from './motion'
import Projects from './Projects'

const links = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'],
  ['projects', 'Projects'], ['certifications', 'Certifications'], ['contact', 'Contact'],
]

function useActiveSection() {
  const [active, setActive] = useState(window.location.hash.slice(1) || 'home')
  useEffect(() => {
    let frame = 0
    function sync() {
      const line = Math.min(window.innerHeight * 0.34, 240)
      let current = 'home'
      for (const [id] of links) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    function schedule() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(sync)
    }
    sync()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  return active
}

function useBrandFlight(heroRef, navRef) {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const geometry = useMotionValue({ fromX: 0, fromY: 0, toX: 0, toY: 0, size: 70, endSize: 36 })
  const compactHero = useMotionValue(matchMedia('(max-width: 767px)').matches)
  // The frame and the photo pan at different rates while the hero leaves the viewport.
  const parallax = useTransform(() => Math.min(1, Math.max(0, scrollY.get() / 730)) * (compactHero.get() ? 42 : 112))
  const imageY = useTransform(scrollY, [0, 720], ['0%', '8%'])
  const imageScale = useTransform(scrollY, [0, 720], [1.01, 1.13])
  const progress = useTransform(scrollY, () => {
    const { fromY, toY } = geometry.get()
    const distance = Math.max(110, fromY - toY)
    const t = Math.min(1, Math.max(0, (scrollY.get() - 48) / distance))
    return t * t * (3 - 2 * t)
  })
  const x = useTransform(() => {
    const { fromX, toX } = geometry.get()
    return fromX + (toX - fromX) * progress.get()
  })
  const y = useTransform(() => {
    const { fromY, toY } = geometry.get()
    const start = fromY - scrollY.get() + parallax.get()
    return start + (toY - start) * progress.get()
  })
  const size = useTransform(() => geometry.get().size)
  const scale = useTransform(() => {
    const { size, endSize } = geometry.get()
    return 1 + (endSize / size - 1) * progress.get()
  })
  const opacity = useTransform(scrollY, [48, 72], [0, 1])
  const heroOpacity = useTransform(scrollY, [48, 72], [1, 0])

  useEffect(() => {
    if (reduced) return
    function measure() {
      const hero = heroRef.current
      const nav = navRef.current
      if (!hero || !nav) return
      const start = hero.parentElement.getBoundingClientRect()
      const end = nav.getBoundingClientRect()
      const renderedTransform = getComputedStyle(hero.closest('.portrait-parallax')).transform
      const renderedOffset = renderedTransform === 'none' ? 0 : new DOMMatrixReadOnly(renderedTransform).m42
      compactHero.set(matchMedia('(max-width: 767px)').matches)
      geometry.set({
        fromX: start.left, fromY: start.top + window.scrollY - renderedOffset,
        toX: end.left, toY: end.top, size: start.width, endSize: end.width,
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(document.getElementById('home'))
    window.addEventListener('resize', measure)
    return () => { observer.disconnect(); window.removeEventListener('resize', measure) }
  }, [compactHero, geometry, heroRef, navRef, reduced])

  return { parallax, imageY, imageScale, heroOpacity, style: { x, y, width: size, height: size, scale, opacity } }
}

function Header({ active, navRef, flight }) {
  const reduced = useReducedMotion()
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0d0c0e' : '#fbf5f4'
    try { localStorage.setItem('riyaz-theme', theme) } catch {}
  }, [theme])

  return <header className="site-header" onKeyDown={(event) => {
    if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current.focus() }
  }}>
    <div className="shell nav-inner">
      <a href="#home" className="nav-brand" aria-label="Mohamed Riyaz I — home" onClick={() => setMenuOpen(false)}>
        <span ref={navRef} className="nav-mark-slot mark-tile"><Mark /></span>
        <span>Riyaz<span className="nav-brand-dot">.</span></span>
      </a>
      {!reduced && <motion.div className="flying-mark mark-tile" aria-hidden="true" style={flight.style}><Mark /></motion.div>}
      <nav id="site-navigation" aria-label="Main navigation" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
        {links.map(([id, label]) =>
          <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}>{label}</a>
        )}
      </nav>
      <div className="nav-controls">
        <button type="button" className="icon-button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          onClick={() => setTheme((value) => value === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>
        <button ref={menuButton} type="button" className="icon-button menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
    </div>
  </header>
}

function Intro() {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(!reduced && document.documentElement.dataset.intro === 'pending')
  useEffect(() => {
    if (!visible) return
    const dismiss = () => {
      setVisible(false)
      try { sessionStorage.setItem('riyaz-intro', 'seen') } catch {}
    }
    if (reduced) { dismiss(); return }
    const timer = setTimeout(dismiss, 760)
    return () => clearTimeout(timer)
  }, [visible, reduced])
  return <AnimatePresence>
    {visible && <motion.div className="intro" aria-hidden="true" exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
      <div className="intro-mark mark-tile"><Mark trace /></div>
    </motion.div>}
  </AnimatePresence>
}

function CursorGlow() {
  const reduced = useReducedMotion()
  const element = useRef(null)
  useEffect(() => {
    if (reduced || !matchMedia('(pointer: fine)').matches) return
    const layer = element.current
    function move(event) {
      if (event.pointerType !== 'mouse') return
      layer.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`
      layer.style.opacity = '1'
    }
    const hide = () => { layer.style.opacity = '0' }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', hide)
      hide()
    }
  }, [reduced])
  return <div className="cursor-glow" ref={element} aria-hidden="true" />
}

function About() {
  const stats = [
    [experience.length, 'Internships'],
    [projects.length, 'Featured projects'],
    [skills.slice(0, 3).flatMap((group) => group.items).length, 'Technologies'],
    [2026 - 2025 + 1, 'Calendar years in internships'],
  ]
  return <section className="section section-anchor about-section" id="about" aria-labelledby="about-title">
    <div className="shell">
      <div className="about-grid">
        <Reveal className="section-heading">
          <p className="section-label">About</p>
          <h2 id="about-title">From web apps<br />to applied AI.</h2>
        </Reveal>
        <Reveal delay={0.08} className="about-copy">{profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</Reveal>
      </div>
      <Reveal className="stats-grid grid grid-cols-2 md:grid-cols-4">
        {stats.map(([number, label]) => <div className="stat" key={label}>
          <strong><Counter value={number} /></strong><span>{label}</span>
        </div>)}
      </Reveal>
    </div>
  </section>
}

function Skills() {
  const icons = [Code2, Layers3, Server, Users]
  return <section className="section section-anchor skills-section" id="skills" aria-labelledby="skills-title">
    <div className="shell">
      <Reveal className="section-heading">
        <p className="section-label">Skills</p>
        <h2 id="skills-title">My toolkit</h2>
      </Reveal>
      <div className="skills-grid">
        {skills.map((group, index) => {
          const Icon = icons[index]
          return <Reveal as="article" className="skill-group glass" delay={index * 0.045} key={group.label}>
            <h3><span className="skill-icon"><Icon size={21} aria-hidden="true" /></span>{group.label}</h3>
            <ul className="skill-items flex flex-wrap gap-2">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </Reveal>
        })}
      </div>
    </div>
  </section>
}

function Journey() {
  return <section className="section section-anchor" id="experience" aria-labelledby="experience-title">
    <div className="shell journey-grid">
      <Reveal className="section-heading">
        <p className="section-label">Experience & education</p>
        <h2 id="experience-title">My journey</h2>
      </Reveal>
      <ol className="timeline">
        {experience.map((job, index) => <Reveal as="li" className="timeline-entry" delay={index * 0.035} key={job.place}>
          <span className="timeline-icon" aria-hidden="true"><BriefcaseBusiness size={17}/></span>
          <p className={job.current ? 'timeline-date current-date' : 'timeline-date'}>{job.date}</p>
          <h3>{job.title}</h3>
          <p className="timeline-place">{job.place}</p>
          <ul>{job.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        </Reveal>)}
        <Reveal as="li" className="timeline-entry">
          <span className="timeline-icon" aria-hidden="true"><GraduationCap size={18}/></span>
          <p className="timeline-date">Education</p>
          <h3>{education.title}</h3>
          <p className="timeline-place">{education.place} <span>· CGPA {education.grade}</span></p>
          <p className="coursework">Coursework includes {education.coursework.join(', ')}.</p>
        </Reveal>
      </ol>
    </div>
  </section>
}

function Certifications() {
  return <section className="section section-anchor certifications-section" id="certifications" aria-labelledby="certifications-title">
    <div className="shell">
      <Reveal className="section-heading"><p className="section-label">Certifications</p><h2 id="certifications-title">Courses & credentials</h2></Reveal>
      <div className="credential-wall">
        {credentials.map(({ issuer, items }, index) => <Reveal as="article" className="credential-group" delay={index * 0.06} key={issuer}>
          <h3>{issuer}</h3>
          <ul>{items.map((item) => <li key={item}><Award size={19} aria-hidden="true" /><span>{item}</span></li>)}</ul>
        </Reveal>)}
      </div>
    </div>
  </section>
}

function Contact() {
  const [status, setStatus] = useState('')
  function openEmail(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = fields.get('name').trim()
    const email = fields.get('email').trim()
    const message = fields.get('message').trim()
    if (!name || !message) {
      setStatus('Enter your name and a message to continue.')
      event.currentTarget.elements.namedItem(name ? 'message' : 'name').focus()
      return
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`Hi Riyaz,\n\n${message}\n\n${name}\n${email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('Your email app can open the draft. You can also email me directly using the address on this page.')
  }
  return <section className="section section-anchor contact-section" id="contact" aria-labelledby="contact-title">
    <div className="shell contact-grid">
      <Reveal className="contact-copy">
        <p className="section-label">Contact</p>
        <h2 id="contact-title">Let’s work<br />together.</h2>
        <p>Hiring for a development role or have a project in mind? I’d love to hear from you.</p>
        <address>
          <a href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" />{profile.email}</a>
          <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={18} aria-hidden="true" />{profile.phone}</a>
          <a href={profile.linkedin}>LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
          {profile.github && <a href={profile.github}>GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>}
        </address>
      </Reveal>
      <Reveal delay={0.09}>
        <form className="contact-form glass" onSubmit={openEmail}>
          <div className="form-fields">
            <label>Your name<input name="name" autoComplete="name" required maxLength={120} placeholder="Jane Smith" /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="jane@example.com" /></label>
            <label className="message-field">Message<textarea name="message" rows="5" required maxLength={1400} placeholder="Tell me what you have in mind" /></label>
          </div>
          <div className="form-actions"><button type="submit" className="button button-primary">Open email draft <ArrowRight size={18} aria-hidden="true" /></button>
            <p>Opens in your preferred email app.</p>
          </div>
          <p role="status" className="form-status">{status}</p>
        </form>
      </Reveal>
    </div>
  </section>
}

export default function App() {
  const active = useActiveSection()
  const brandRef = useRef(null)
  const navRef = useRef(null)
  const flight = useBrandFlight(brandRef, navRef)
  return <MotionConfig reducedMotion="user">
    <a href="#main-content" className="skip-link">Skip to content</a>
    <Intro />
    <CursorGlow />
    <Header active={active} navRef={navRef} flight={flight} />
    <main id="main-content" tabIndex={-1}>
      <Hero brandRef={brandRef} flight={flight} />
      <About />
      <Skills />
      <Journey />
      <Projects />
      <Certifications />
      <Contact />
    </main>
    <footer className="site-footer">
      <div className="shell footer-top">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <MagneticLink href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></MagneticLink>
      </div>
      <div className="shell footer-name" aria-hidden="true">{profile.name}<span>.</span></div>
    </footer>
  </MotionConfig>
}
