import { useCallback, useEffect, useId, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const spring = { stiffness: 230, damping: 24, mass: 0.45 }
const markPath = 'M8 45V19l9 15 9-15v26m8 0V19h8a7 7 0 0 1 0 14h-8m7 0 10 12m6-26v26'

export function Mark({ trace = false }) {
  const id = useId()
  const reduced = useReducedMotion()
  return (
    <svg viewBox="0 0 65 64" aria-hidden="true" className="mark-svg">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop stopColor="#fff0ed" />
          <stop offset=".5" stopColor="#ffaaa5" />
          <stop offset="1" stopColor="#ff464d" />
        </linearGradient>
      </defs>
      <motion.path
        d={markPath} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
        initial={trace && !reduced ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.65, ease: 'easeInOut' }}
      />
      <motion.path
        d={markPath} fill="none" stroke={`url(#${id})`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        initial={trace && !reduced ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ delay: trace && !reduced ? 0.53 : 0, duration: reduced ? 0 : 0.28 }}
      />
    </svg>
  )
}

export function Reveal({ children, className, delay = 0, as = 'div' }) {
  const reduced = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag className={className} initial={reduced ? false : { opacity: 0.88, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduced ? 0 : 0.52, delay: reduced ? 0 : delay, ease: 'easeOut' }}>
      {children}
    </Tag>
  )
}

export function MagneticLink({ children, ...props }) {
  const reduced = useReducedMotion()
  const x = useSpring(0, spring)
  const y = useSpring(0, spring)
  return (
    <motion.a {...props} style={{ x, y }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== 'mouse') return
        const bounds = event.currentTarget.getBoundingClientRect()
        x.set((event.clientX - bounds.left - bounds.width / 2) * 0.14)
        y.set((event.clientY - bounds.top - bounds.height / 2) * 0.2)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}>
      {children}
    </motion.a>
  )
}

export function useTilt(strength = 8) {
  const reduced = useReducedMotion()
  const x = useSpring(0, spring)
  const y = useSpring(0, spring)
  const lightX = useMotionValue(50)
  const lightY = useMotionValue(50)
  const light = useMotionTemplate`radial-gradient(ellipse at ${lightX}% ${lightY}%, rgba(251,244,255,.32), transparent 64%)`
  const update = useCallback((horizontal, vertical) => {
    if (reduced) return
    x.set(-vertical * strength)
    y.set(horizontal * strength)
    lightX.set(50 + horizontal * 45)
    lightY.set(50 + vertical * 45)
  }, [reduced, strength, x, y, lightX, lightY])
  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    update((event.clientX - rect.left) / rect.width * 2 - 1, (event.clientY - rect.top) / rect.height * 2 - 1)
  }
  return { style: { rotateX: x, rotateY: y }, onPointerMove, reset: () => update(0, 0), update, light }
}

export function useDeviceTilt(update, reset) {
  const reduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [status, setStatus] = useState('')
  const [supported, setSupported] = useState(false)

  useEffect(() => {
    const pointer = matchMedia('(pointer: coarse)')
    const sync = () => setSupported(pointer.matches && window.isSecureContext && Boolean(window.DeviceOrientationEvent))
    sync()
    pointer.addEventListener('change', sync)
    return () => pointer.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!enabled || reduced) return
    let origin
    const onOrientation = ({ beta, gamma }) => {
      if (beta === null || gamma === null) return
      origin ??= { beta, gamma }
      const clamp = (value) => Math.max(-1, Math.min(1, value))
      update(clamp((gamma - origin.gamma) / 25), clamp((beta - origin.beta) / 25))
    }
    window.addEventListener('deviceorientation', onOrientation)
    return () => window.removeEventListener('deviceorientation', onOrientation)
  }, [enabled, reduced, update])

  async function toggle() {
    if (enabled) {
      setEnabled(false)
      setStatus('')
      reset()
      return
    }
    try {
      const request = window.DeviceOrientationEvent?.requestPermission
      if (request && await window.DeviceOrientationEvent.requestPermission() !== 'granted') {
        setStatus('Motion access is disabled.')
        return
      }
      setEnabled(true)
      setStatus('')
    } catch {
      setStatus('Motion access is unavailable.')
    }
  }

  return { enabled, status, toggle, supported: supported && !reduced }
}

export function Counter({ value }) {
  const reduced = useReducedMotion()
  const [element, setElement] = useState(null)
  const [count, setCount] = useState(value)
  useEffect(() => {
    if (!element || reduced) return
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const elapsed = Math.min(1, (now - start) / 850)
        setCount(Math.round(value * (1 - (1 - elapsed) ** 3)))
        if (elapsed < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.35 })
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [element, reduced, value])
  return <span ref={setElement}><span className="sr-only">{value}</span><span aria-hidden="true">{reduced ? value : count}</span></span>
}
