import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Smartphone } from 'lucide-react'
import { profile } from './data'
import { MagneticLink, Mark, useDeviceTilt, useTilt } from './motion'

const rotatingRoles = profile.roles.slice(0, 2)
const stars = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 73 + 19) % 100 + '%',
  top: (i * 37 + 13) % 100 + '%',
  '--delay': -(i % 9) * 0.81 + 's',
  '--size': i % 5 === 0 ? '3px' : '2px',
}))

function RoleText() {
  const reduced = useReducedMotion()
  const [text, setText] = useState(rotatingRoles[0])
  useEffect(() => {
    if (reduced) return
    let index = 0
    let length = rotatingRoles[index].length
    let deleting = true
    let timer = setTimeout(tick, 3400)

    function tick() {
      const role = rotatingRoles[index]
      if (deleting && length === 0) {
        index = (index + 1) % rotatingRoles.length
        deleting = false
        timer = setTimeout(tick, 170)
        return
      }
      length += deleting ? -1 : 1
      setText(role.slice(0, length))
      if (!deleting && length === role.length) {
        deleting = true
        timer = setTimeout(tick, 3200)
      } else {
        timer = setTimeout(tick, deleting ? 31 : 65)
      }
    }
    return () => clearTimeout(timer)
  }, [reduced])
  return (
    <p className="hero-role"><span className="sr-only">{profile.roles.slice(0, 2).join(' and ')}</span>
      <span aria-hidden="true">{reduced ? rotatingRoles[0] : text}<i /></span>
    </p>
  )
}

export default function Hero({ brandRef, flight }) {
  const reduced = useReducedMotion()
  const tilt = useTilt()
  const sensor = useDeviceTilt(tilt.update, tilt.reset)
  const magnetX = useSpring(0, { stiffness: 280, damping: 20 })
  const magnetY = useSpring(0, { stiffness: 280, damping: 20 })
  const [burst, setBurst] = useState(0)
  const [showGreeting, setShowGreeting] = useState(false)

  useEffect(() => {
    if (!burst) return
    const timer = setTimeout(() => setShowGreeting(false), 2500)
    return () => clearTimeout(timer)
  }, [burst])

  return (
    <section id="home" aria-labelledby="hero-title" className="hero section-anchor">
      <div className="hero-atmosphere" aria-hidden="true">
        {stars.map((star) => <i key={star.left} style={star} />)}
      </div>
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker"><span /> Computer Science Engineering Student</p>
          <h1 id="hero-title">Mohamed<br /><span>Riyaz I</span><span className="hero-period" aria-hidden="true">.</span></h1>
          <RoleText />
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions flex flex-wrap items-center gap-3">
            <MagneticLink className="button button-primary" href="#contact">Hire me <ArrowUpRight size={18} aria-hidden="true" /></MagneticLink>
            <MagneticLink className="button button-secondary" href={profile.resume} download>Download résumé <Download size={17} aria-hidden="true" /></MagneticLink>
          </div>
        </div>
        <div className="hero-visual">
          <motion.div className="portrait-parallax" style={reduced ? undefined : { y: flight.parallax }}>
            <div className="portrait-stage" onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.reset}>
              <motion.div className="portrait-tilt" style={tilt.style}>
                <motion.div className="portrait-frame"
                  initial={reduced ? false : { clipPath: 'inset(0 0 100% 0 round 5px)' }}
                  animate={{ clipPath: 'inset(0 0 0% 0 round 5px)' }}
                  transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}>
                  <motion.div className="portrait-image" style={reduced ? undefined : { y: flight.imageY, scale: flight.imageScale }}>
                    <img src={profile.portrait} alt="Mohamed Riyaz I outdoors with his arms folded" width="591" height="810" fetchPriority="high" />
                  </motion.div>
                  <motion.div className="tilt-sheen" style={{ background: tilt.light }} />
                </motion.div>
              </motion.div>
              <div className="hero-mark-position">
                <motion.button ref={brandRef} type="button" className="hero-mark mark-tile" aria-label="Say hello to Mohamed Riyaz I"
                  style={reduced ? undefined : { ...tilt.style, x: magnetX, y: magnetY, opacity: flight.heroOpacity }}
                  onPointerMove={(event) => {
                    if (reduced || event.pointerType !== 'mouse') return
                    const bounds = event.currentTarget.parentElement.getBoundingClientRect()
                    magnetX.set((event.clientX - bounds.left - bounds.width / 2) * .3)
                    magnetY.set((event.clientY - bounds.top - bounds.height / 2) * .3)
                  }}
                  onPointerLeave={() => { magnetX.set(0); magnetY.set(0) }}
                  whileTap={reduced ? undefined : { scale: 0.95 }}
                  onClick={() => { setBurst((value) => value + 1); setShowGreeting(true) }}>
                  <Mark trace />
                  <motion.span aria-hidden="true" className="tilt-sheen mark-sheen" style={{ background: tilt.light }} />
                </motion.button>
                <div role="status" className="greeting-status">
                  <AnimatePresence>
                    {showGreeting && <motion.span className="greeting" initial={reduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0 }}>Hi, I’m {profile.name} 👋</motion.span>}
                  </AnimatePresence>
                </div>
                <AnimatePresence>
                  {showGreeting && !reduced && <div key={burst} className="confetti" aria-hidden="true">
                    {Array.from({ length: 15 }, (_, i) => {
                      const angle = i / 15 * Math.PI * 2
                      return <motion.i key={i} style={{ backgroundColor: ['#ff4f58', '#ffafa7', '#fff4f0'][i % 3] }}
                        initial={{ x: 0, y: 0, opacity: 1 }}
                        animate={{ x: Math.cos(angle) * (60 + i * 4), y: Math.sin(angle) * (62 + i * 3), opacity: 0, rotate: 180 + i * 25 }}
                        transition={{ duration: 0.72, ease: 'easeOut' }} />
                    })}
                  </div>}
                </AnimatePresence>
              </div>
              {sensor.supported && <div className="device-tilt">
                <button type="button" onClick={sensor.toggle} aria-pressed={sensor.enabled}><Smartphone size={16} aria-hidden="true" /> {sensor.enabled ? 'Disable motion tilt' : 'Enable motion tilt'}</button>
                <span role="status">{sensor.status}</span>
              </div>}
            </div>
          </motion.div>
        </div>
        <a className="hero-explore" href="#about"><ArrowDown size={15} aria-hidden="true" /> Explore portfolio</a>
      </div>
    </section>
  )
}
