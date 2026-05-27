import { useEffect, useRef, useState, useCallback } from 'react'

/* ═══════════════════════════════════════════════
   HOOKS
   ═══════════════════════════════════════════════ */

function useReveal(threshold = 0.1) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el) }
    }, { threshold, rootMargin: '0px 0px -50px 0px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const handler = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])
  return pos
}

function useTextScramble(texts, interval = 3000) {
  const [display, setDisplay] = useState(texts[0])
  const [idx, setIdx] = useState(0)
  const chars = '!<>-_\\/[]{}—=+*^?#________'

  useEffect(() => {
    let frame = 0
    const target = texts[idx]
    const prev = display
    const length = Math.max(target.length, prev.length)

    const timer = setInterval(() => {
      const progress = frame / 20
      if (progress >= 1) {
        setDisplay(target)
        clearInterval(timer)
        const next = setTimeout(() => setIdx(i => (i + 1) % texts.length), interval)
        return () => clearTimeout(next)
      }
      let result = ''
      for (let i = 0; i < length; i++) {
        if (i < target.length * progress) {
          result += target[i]
        } else {
          result += chars[Math.floor(Math.random() * chars.length)]
        }
      }
      setDisplay(result)
      frame++
    }, 30)

    return () => clearInterval(timer)
  }, [idx])

  return display
}

/* ═══════════════════════════════════════════════
   ICONS (Lucide-style SVG)
   ═══════════════════════════════════════════════ */

const I = {
  code: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  palette: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>,
  zap: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  brain: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/></svg>,
  globe: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>,
  sparkles: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>,
  arrow: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
  ext: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  github: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>,
  mail: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
  send: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>,
  menu: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>,
  x: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>,
  layers: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>,
  cpu: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>,
}

/* ═══════════════════════════════════════════════
   CURSOR GLOW
   ═══════════════════════════════════════════════ */

function CursorGlow() {
  const mouse = useMousePosition()
  return <div className="cursor-glow" style={{ left: mouse.x, top: mouse.y }} />
}

/* ═══════════════════════════════════════════════
   ANIMATED COUNTER
   ═══════════════════════════════════════════════ */

function Counter({ end, suffix = '', duration = 2000 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let start = 0
        const step = end / (duration / 16)
        const timer = setInterval(() => {
          start += step
          if (start >= end) { setVal(end); clearInterval(timer) }
          else setVal(Math.floor(start))
        }, 16)
        obs.unobserve(el)
      }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return <span ref={ref}>{val}{suffix}</span>
}

/* ═══════════════════════════════════════════════
   SPOTLIGHT CARD
   ═══════════════════════════════════════════════ */

function SpotlightCard({ children, className = '' }) {
  const cardRef = useRef(null)
  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
  }, [])
  return (
    <div ref={cardRef} className={`spotlight-card ${className}`} onMouseMove={handleMouseMove}>
      {children}
    </div>
  )
}

/* ═══════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════ */

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])
  const links = ['About', 'Work', 'Services', 'Contact']
  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled ? 'py-3' : 'py-5'}`}>
      <div className={`max-w-7xl mx-auto px-6 flex items-center justify-between transition-all duration-500 ${scrolled ? 'glass rounded-2xl px-6 py-3' : ''}`}>
        <a href="#" className="font-display font-bold text-xl tracking-tight">
          <span className="text-accent">M</span><span className="text-dark-100">Fauzi</span>
        </a>
        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="relative px-4 py-2 text-sm text-dark-200 hover:text-white transition-colors duration-300 cursor-pointer group">
              {l}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a href="#contact" className="ml-4 px-5 py-2.5 bg-accent/10 hover:bg-accent/20 text-accent text-sm font-medium rounded-xl border border-accent/20 hover:border-accent/40 transition-all duration-300 cursor-pointer">
            Let's Talk
          </a>
        </div>
        <button className="md:hidden text-white p-2" onClick={() => setOpen(!open)}>
          {open ? I.x : I.menu}
        </button>
      </div>
      {open && (
        <div className="md:hidden mt-2 mx-6 glass rounded-2xl p-6 flex flex-col gap-4">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              className="text-dark-200 hover:text-white transition-colors text-lg">{l}</a>
          ))}
        </div>
      )}
    </nav>
  )
}

/* ═══════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════ */

function Hero() {
  const roles = ['Full-Stack Developer', 'UI/UX Designer', 'Creative Technologist', 'Problem Solver']
  const scrambled = useTextScramble(roles, 2500)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Ambient orbs */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-accent/[0.07] rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-purple-500/[0.05] rounded-full blur-[100px] animate-float-delayed" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/[0.03] rounded-full blur-[150px]" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="animate-fade-up opacity-0 stagger-1 inline-flex items-center gap-2.5 px-5 py-2.5 glass rounded-full text-sm text-dark-200 mb-10">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          Available for freelance work
        </div>

        {/* Name */}
        <h1 className="animate-fade-up opacity-0 stagger-2 font-display font-bold text-6xl md:text-8xl lg:text-[7rem] leading-[0.9] tracking-tight mb-8">
          <span className="text-dark-100">Hi, I'm</span><br />
          <span className="gradient-text-shimmer">M Fauzi</span>
        </h1>

        {/* Scrambled role */}
        <div className="animate-fade-up opacity-0 stagger-3 h-12 mb-8">
          <p className="text-xl md:text-2xl font-light">
            <span className="text-dark-200">I'm a </span>
            <span className="text-white font-medium font-mono">{scrambled}</span>
            <span className="text-cursor" />
          </p>
        </div>

        {/* Description */}
        <p className="animate-fade-up opacity-0 stagger-4 text-dark-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Crafting digital experiences that feel effortless. Where elegant design meets
          powerful engineering — built to scale, designed to delight.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-up opacity-0 stagger-5 flex flex-wrap gap-4 justify-center">
          <a href="#work" className="group relative px-8 py-4 bg-accent hover:bg-accent-light text-white font-medium rounded-2xl transition-all duration-500 cursor-pointer overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">
              View Projects
              <span className="group-hover:translate-x-1 transition-transform duration-300">{I.arrow}</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent-light to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </a>
          <a href="#contact" className="group px-8 py-4 glass glass-hover text-white font-medium rounded-2xl cursor-pointer flex items-center gap-2">
            {I.mail}
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in opacity-0 stagger-6 absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-dark-400 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 border border-dark-500 rounded-full flex justify-center pt-1.5">
            <div className="w-1 h-2 bg-dark-300 rounded-full animate-bounce-subtle" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════
   MARQUEE STRIP
   ═══════════════════════════════════════════════ */

function MarqueeStrip() {
  const items = ['React', 'TypeScript', 'Node.js', 'Python', 'Next.js', 'Tailwind', 'PostgreSQL', 'AWS', 'Docker', 'Figma', 'Three.js', 'Web3', 'AI/ML', 'GraphQL']
  return (
    <div className="py-6 border-y border-dark-700/50 overflow-hidden">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-4 px-6 text-dark-400 text-sm font-medium whitespace-nowrap">
            <span className="w-1.5 h-1.5 bg-accent/50 rounded-full" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════
   ABOUT
   ═══════════════════════════════════════════════ */

function About() {
  const ref = useReveal()
  return (
    <section id="about" className="py-32 px-6 relative">
      <div ref={ref} className="reveal max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Left — text */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-accent" />
              <span className="text-accent font-medium text-sm tracking-widest uppercase">About</span>
            </div>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-white mb-8 leading-[1.1]">
              Building the future,<br />
              <span className="text-dark-300">one pixel at a time.</span>
            </h2>
            <div className="space-y-5 text-dark-200 text-lg leading-relaxed">
              <p>
                I'm a developer who believes technology should feel invisible — seamless,
                intuitive, and delightful. Years of experience across full-stack development,
                design systems, and emerging tech.
              </p>
              <p>
                My philosophy: <span className="text-white">simplicity is the ultimate sophistication</span>.
                I don't just ship code — I architect solutions that scale, design interfaces
                that convert, and build experiences that users remember.
              </p>
            </div>
            <div className="flex gap-4 mt-10">
              <a href="#" className="p-3.5 glass glass-hover rounded-xl text-dark-200 hover:text-white cursor-pointer">{I.github}</a>
              <a href="#contact" className="p-3.5 glass glass-hover rounded-xl text-dark-200 hover:text-white cursor-pointer">{I.mail}</a>
            </div>
          </div>

          {/* Right — bento stats */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { num: 5, suf: '+', label: 'Years', sub: 'Experience' },
              { num: 50, suf: '+', label: 'Projects', sub: 'Shipped' },
              { num: 30, suf: '+', label: 'Clients', sub: 'Worldwide' },
              { num: 99, suf: '%', label: 'Satisfaction', sub: 'Rate' },
            ].map((s, i) => (
              <SpotlightCard key={i} className="glass glass-hover rounded-2xl p-6 text-center">
                <div className="relative z-10">
                  <div className="font-display font-bold text-4xl text-white mb-1">
                    <Counter end={s.num} suffix={s.suf} />
                  </div>
                  <div className="text-dark-200 text-sm font-medium">{s.label}</div>
                  <div className="text-dark-400 text-xs mt-0.5">{s.sub}</div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════
   SERVICES / SKILLS
   ═══════════════════════════════════════════════ */

function Services() {
  const ref = useReveal()
  const services = [
    { icon: I.code, title: 'Web Development', desc: 'Full-stack applications with modern frameworks. React, Next.js, Node.js — built for performance, scale, and maintainability.', span: 'bento-span-2' },
    { icon: I.palette, title: 'UI/UX Design', desc: 'Design systems, prototyping, and pixel-perfect interfaces that users actually love.', span: '' },
    { icon: I.layers, title: 'System Architecture', desc: 'Scalable infrastructure, API design, database optimization, and cloud deployment.', span: '' },
    { icon: I.brain, title: 'AI Integration', desc: 'LLM-powered features, intelligent automation, and data-driven decision systems.', span: 'bento-span-2' },
    { icon: I.globe, title: 'Web3 & Blockchain', desc: 'Smart contracts, DeFi protocols, on-chain automation, and token economics.', span: '' },
    { icon: I.cpu, title: 'Automation', desc: 'Workflow automation, bots, CI/CD pipelines, and DevOps infrastructure.', span: '' },
  ]
  return (
    <section id="services" className="py-32 px-6 relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/[0.04] rounded-full blur-[120px]" />
      <div ref={ref} className="reveal relative z-10 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-accent" />
          <span className="text-accent font-medium text-sm tracking-widest uppercase">Services</span>
        </div>
        <h2 className="font-display font-bold text-4xl md:text-6xl text-white mb-16 leading-[1.1]">
          What I <span className="gradient-text">bring</span>
        </h2>
        <div className="bento-grid">
          {services.map((s, i) => (
            <SpotlightCard key={i} className={`${s.span} glass glass-hover rounded-2xl p-8`}>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-5">
                  {s.icon}
                </div>
                <h3 className="font-display font-semibold text-xl text-white mb-3">{s.title}</h3>
                <p className="text-dark-300 leading-relaxed">{s.desc}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════
   WORK / PROJECTS
   ═══════════════════════════════════════════════ */

function Work() {
  const ref = useReveal()
  const projects = [
    {
      title: 'Trading Terminal',
      desc: 'Real-time crypto dashboard with multi-timeframe analysis, automated signals, and portfolio tracking.',
      tags: ['React', 'WebSocket', 'D3.js', 'Node.js'],
      gradient: 'from-blue-600/20 via-indigo-600/20 to-purple-600/20',
      year: '2026',
    },
    {
      title: 'AI Content Studio',
      desc: 'Multi-model AI platform with brand voice training, automated publishing, and analytics.',
      tags: ['Next.js', 'OpenAI', 'Tailwind', 'PostgreSQL'],
      gradient: 'from-emerald-600/20 via-teal-600/20 to-cyan-600/20',
      year: '2026',
    },
    {
      title: 'EPOCH Stories',
      desc: 'Immersive scroll-driven storytelling with cinematic animations, parallax, and spatial audio.',
      tags: ['React', 'GSAP', 'Web Audio', 'Vite'],
      gradient: 'from-orange-600/20 via-red-600/20 to-pink-600/20',
      year: '2025',
    },
    {
      title: 'ETL Data Studio',
      desc: 'Visual data pipeline builder with drag-and-drop transformations and real-time preview.',
      tags: ['TypeScript', 'React', 'Tailwind', 'Vite'],
      gradient: 'from-cyan-600/20 via-blue-600/20 to-indigo-600/20',
      year: '2025',
    },
  ]

  return (
    <section id="work" className="py-32 px-6 relative">
      <div ref={ref} className="reveal max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-accent" />
              <span className="text-accent font-medium text-sm tracking-widest uppercase">Portfolio</span>
            </div>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-white leading-[1.1]">
              Selected <span className="gradient-text">Work</span>
            </h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-dark-200 hover:text-white transition-colors text-sm cursor-pointer group">
            View All {I.arrow}
            <span className="group-hover:translate-x-1 transition-transform">{''}</span>
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <SpotlightCard key={i} className="glass glass-hover rounded-2xl overflow-hidden group cursor-pointer">
              <div className="relative z-10">
                <div className={`h-56 bg-gradient-to-br ${p.gradient} relative flex items-center justify-center overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/20 to-transparent" />
                  <div className="relative z-10 text-center">
                    <span className="text-dark-400 text-xs font-mono tracking-wider">{p.year}</span>
                    <h3 className="font-display font-bold text-3xl text-white/90 mt-2 group-hover:text-accent-light transition-colors duration-500">
                      {p.title}
                    </h3>
                  </div>
                  {/* Corner decoration */}
                  <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-white/10 rounded-tr-lg" />
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-white/10 rounded-bl-lg" />
                </div>
                <div className="p-7">
                  <p className="text-dark-300 leading-relaxed mb-5">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tags.map(t => (
                      <span key={t} className="px-3 py-1.5 bg-dark-700/50 text-dark-200 text-xs font-mono rounded-lg border border-dark-600/50">{t}</span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-accent text-sm font-medium hover:gap-3 transition-all duration-300 cursor-pointer">
                    View Case Study {I.ext}
                  </span>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════
   CONTACT
   ═══════════════════════════════════════════════ */

function Contact() {
  const ref = useReveal()
  return (
    <section id="contact" className="py-32 px-6 relative">
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-accent/[0.04] rounded-full blur-[120px]" />
      <div ref={ref} className="reveal relative z-10 max-w-3xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="w-8 h-px bg-accent" />
          <span className="text-accent font-medium text-sm tracking-widest uppercase">Contact</span>
          <span className="w-8 h-px bg-accent" />
        </div>
        <h2 className="font-display font-bold text-4xl md:text-6xl text-white mb-6 leading-[1.1]">
          Let's build something<br /><span className="gradient-text">extraordinary</span>
        </h2>
        <p className="text-dark-300 text-lg mb-12 leading-relaxed max-w-xl mx-auto">
          Have a vision? I'd love to hear it. Drop me a message and let's turn your idea into reality.
        </p>

        <div className="glass rounded-3xl p-8 md:p-10">
          <form className="space-y-5" onSubmit={e => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-5">
              <input type="text" placeholder="Name"
                className="w-full px-5 py-4 bg-dark-800/50 border border-dark-600/50 rounded-xl text-white placeholder-dark-400 focus:outline-none focus:border-accent/40 focus:bg-dark-800/80 transition-all duration-300" />
              <input type="email" placeholder="Email"
                className="w-full px-5 py-4 bg-dark-800/50 border border-dark-600/50 rounded-xl text-white placeholder-dark-400 focus:outline-none focus:border-accent/40 focus:bg-dark-800/80 transition-all duration-300" />
            </div>
            <input type="text" placeholder="Subject"
              className="w-full px-5 py-4 bg-dark-800/50 border border-dark-600/50 rounded-xl text-white placeholder-dark-400 focus:outline-none focus:border-accent/40 focus:bg-dark-800/80 transition-all duration-300" />
            <textarea rows="5" placeholder="Tell me about your project..."
              className="w-full px-5 py-4 bg-dark-800/50 border border-dark-600/50 rounded-xl text-white placeholder-dark-400 focus:outline-none focus:border-accent/40 focus:bg-dark-800/80 transition-all duration-300 resize-none" />
            <button type="submit" className="w-full py-4 bg-accent hover:bg-accent-light text-white font-medium rounded-xl transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 group">
              Send Message
              <span className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform">{I.send}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════ */

function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-dark-700/30">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-lg">
            <span className="text-accent">M</span><span className="text-dark-200">Fauzi</span>
          </span>
          <span className="text-dark-600">·</span>
          <span className="text-dark-400 text-sm">© 2026</span>
        </div>
        <div className="flex items-center gap-6">
          {[
            { icon: I.github, label: 'GitHub' },
            { icon: I.mail, label: 'Email' },
            { icon: I.globe, label: 'Web' },
          ].map((s, i) => (
            <a key={i} href="#" className="text-dark-500 hover:text-white transition-colors duration-300 cursor-pointer" title={s.label}>
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

/* ═══════════════════════════════════════════════
   APP
   ═══════════════════════════════════════════════ */

export default function App() {
  return (
    <div className="noise">
      <CursorGlow />
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <About />
      <Services />
      <Work />
      <Contact />
      <Footer />
    </div>
  )
}
