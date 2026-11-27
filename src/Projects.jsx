import { ArrowUpRight, ChevronDown, CircleCheck, GraduationCap, Route, Ship, Bus, ClipboardCheck, Clock4 } from 'lucide-react'
import { motion } from 'framer-motion'
import { projects } from './data'
import { Reveal, useTilt } from './motion'

function ShippingArt() {
  return <div className="project-art shipping-art" aria-hidden="true">
    <div className="art-caption"><Ship size={17} /> Maritime route comparison</div>
    <svg className="route-map" viewBox="0 0 520 235" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="map-grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0v25" fill="none" stroke="#be858a" strokeOpacity=".21"/></pattern>
        <radialGradient id="map-halo"><stop stopColor="#f54f60" stopOpacity=".25"/><stop offset="1" stopColor="#f54f60" stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="520" height="235" fill="url(#map-grid)"/>
      <ellipse cx="265" cy="131" rx="230" ry="105" fill="url(#map-halo)"/>
      <g stroke="#89646a" strokeWidth="1" fill="#573c42" fillOpacity=".7">
        <path d="M0 45l45-8 15 15 25 3 17 19 25 1 27 18-10 16-40 12-11 17-27 5-11 24-31 7-24-10z"/>
        <path d="M65 145l24 7 21 25-3 20-22 8-14 30H34l15-19 6-36z"/>
        <path d="M520 37l-41 3-17 17-38 4-13 13-26-1-21 22 6 17 22 7 21-8 18 14 10 23 29 11 22-14 28-3z"/>
        <path d="M520 173l-24 8-23-10-18 10 2 19 21 17-4 18h46z"/>
      </g>
      <g fill="none" strokeWidth="2">
        <path d="M91 124Q254-35 417 112" stroke="#ebaaa5" strokeDasharray="4 7"/>
        <path d="M91 124Q259 253 417 112" stroke="#e2c6c1" strokeDasharray="4 7"/>
        <path d="M91 124C198 174 291 72 417 112" stroke="#ff6b70"/>
      </g>
      <g fill="#ffa09b"><circle cx="91" cy="124" r="5"/><circle cx="417" cy="112" r="5"/></g>
      <g fill="none" stroke="#ffa09b" opacity=".5"><circle cx="91" cy="124" r="10"/><circle cx="417" cy="112" r="10"/></g>
      <g transform="translate(255 122) rotate(-19)"><circle r="17" fill="#ff9c95"/><path d="M-8 4l2 4H6l2-4-8-4zM-4-1v-4h8v4M0-5v-4" fill="none" stroke="#501c25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></g>
    </svg>
    <span className="art-caption art-legend"><Route size={15}/> Direct · Northern · Southern</span>
  </div>
}

function CampusArt() {
  return <div className="project-art campus-art" aria-hidden="true">
    <div className="art-caption"><GraduationCap size={18} /> Campus services</div>
    <div className="campus-diagram">
      <div className="campus-hub"><GraduationCap size={25} /><strong>RMKEC</strong></div>
      <div className="campus-branches">
        {[[Clock4, 'On-Duty'], [CircleCheck, 'Outpass'], [ClipboardCheck, 'Attendance'], [Bus, 'Bus tracking']].map(([Icon, label]) =>
          <div key={label} className="campus-node"><Icon size={19} /><span>{label}</span></div>
        )}
      </div>
    </div>
  </div>
}

function ProjectCard({ project, index }) {
  const tilt = useTilt(4)
  return <Reveal className="project-perspective" delay={index * 0.07}>
    <motion.article className="project-card glass" aria-label={project.fullTitle} style={tilt.style}
      onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.reset}>
      {project.id === 'shipping' ? <ShippingArt /> : <CampusArt />}
      <motion.div className="tilt-sheen project-sheen" style={{ background: tilt.light }} />
      <div className="project-text">
        <div className="project-meta"><span>{project.category}</span>{project.status && <span className="in-progress">{project.status}</span>}</div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="tags flex flex-wrap gap-2" aria-label="Technologies">
          {project.tech.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <details className="project-details">
          <summary>Project details <ChevronDown size={17} aria-hidden="true" /></summary>
          <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        </details>
        {(project.live || project.github) && <div className="project-links">
          {project.live && <a href={project.live}>Live demo <ArrowUpRight size={15} aria-hidden="true" /></a>}
          {project.github && <a href={project.github}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>}
        </div>}
      </div>
    </motion.article>
  </Reveal>
}

export default function Projects() {
  return <section className="section section-anchor" id="projects" aria-labelledby="projects-title">
    <div className="shell">
      <Reveal className="section-heading">
        <p className="section-label">Projects</p>
        <h2 id="projects-title">Selected work</h2>
      </Reveal>
      <div className="projects-grid grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
      </div>
    </div>
  </section>
}
