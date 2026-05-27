import { useEffect, useRef, useState } from 'react'

// ── Intersection Observer Hook ──
function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el) }
    }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

// ── Animated Counter ──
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

// ── SVG Icons ──
const Icons = {
  code: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  design: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/></svg>,
  rocket: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>,
  brain: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/></svg>,
  globe: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>,
  mail: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
  github: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>,
  arrow: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
  external: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  sparkles: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>,
  menu: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>,
  x: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>,
}

// ── Navbar ──
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])
  const links = ['About', 'Skills', 'Projects', 'Contact']
  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-surface-950/90 backdrop-blur-xl border-b border-surface-800/50' : ''}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-display font-bold text-xl tracking-tight">
          <span className="text-accent">M</span>Fauzi
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-surface-300 hover:text-white transition-colors duration-300 cursor-pointer">{l}</a>
          ))}
          <a href="#contact" className="px-4 py-2 bg-accent hover:bg-accent-light text-white text-sm font-medium rounded-lg transition-all duration-300 cursor-pointer">
            Let's Talk
          </a>
        </div>
        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? Icons.x : Icons.menu}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-surface-950/95 backdrop-blur-xl border-t border-surface-800">
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="text-surface-300 hover:text-white transition-colors">{l}</a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

// ── Hero ──
function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const roles = ['Full-Stack Developer', 'UI/UX Designer', 'Creative Technologist', 'Problem Solver']
  useEffect(() => {
    const timer = setInterval(() => setRoleIndex(i => (i + 1) % roles.length), 3000)
    return () => clearInterval(timer)
  }, [])
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="animate-fade-up opacity-0 stagger-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface-900/80 border border-surface-700 rounded-full text-sm text-surface-300 mb-8">
            {Icons.sparkles}
            <span>Available for freelance work</span>
          </div>
        </div>

        <h1 className="animate-fade-up opacity-0 stagger-2 font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight mb-6">
          Hi, I'm <span className="gradient-text">M Fauzi</span>
        </h1>

        <div className="animate-fade-up opacity-0 stagger-3 h-10 mb-8">
          <p className="text-xl md:text-2xl text-surface-300 font-light">
            <span className="text-white font-medium">{roles[roleIndex]}</span>
            <span className="inline-block w-0.5 h-6 bg-accent ml-1 animate-pulse" />
          </p>
        </div>

        <p className="animate-fade-up opacity-0 stagger-4 text-surface-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Crafting digital experiences that blend beautiful design with powerful engineering.
          Turning complex ideas into elegant, scalable solutions.
        </p>

        <div className="animate-fade-up opacity-0 stagger-5 flex flex-wrap gap-4 justify-center">
          <a href="#projects" className="group px-8 py-4 bg-accent hover:bg-accent-light text-white font-medium rounded-xl transition-all duration-300 flex items-center gap-2 cursor-pointer">
            View Projects
            <span className="group-hover:translate-x-1 transition-transform">{Icons.arrow}</span>
          </a>
          <a href="#contact" className="px-8 py-4 bg-surface-800 hover:bg-surface-700 text-white font-medium rounded-xl border border-surface-700 hover:border-surface-600 transition-all duration-300 cursor-pointer">
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in opacity-0 stagger-6 absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-surface-600 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-surface-400 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}

// ── About ──
function About() {
  const ref = useReveal()
  return (
    <section id="about" className="py-32 px-6 relative">
      <div ref={ref} className="reveal max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-accent font-medium text-sm tracking-widest uppercase mb-4">About Me</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6 leading-tight">
              Building the future,<br />
              <span className="text-surface-400">one line at a time.</span>
            </h2>
            <div className="space-y-4 text-surface-300 leading-relaxed">
              <p>
                I'm a passionate developer who believes technology should feel effortless. With years of experience
                in full-stack development and design, I create digital products that are not just functional — they're delightful.
              </p>
              <p>
                My approach combines technical precision with creative thinking. I don't just write code;
                I architect solutions that scale, designs that convert, and experiences that users remember.
              </p>
            </div>
            <div className="flex gap-4 mt-8">
              <a href="#" className="p-3 bg-surface-800 hover:bg-surface-700 rounded-xl border border-surface-700 hover:border-accent/50 transition-all duration-300 cursor-pointer text-surface-300 hover:text-white">
                {Icons.github}
              </a>
              <a href="#contact" className="p-3 bg-surface-800 hover:bg-surface-700 rounded-xl border border-surface-700 hover:border-accent/50 transition-all duration-300 cursor-pointer text-surface-300 hover:text-white">
                {Icons.mail}
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { num: 5, suf: '+', label: 'Years Experience' },
              { num: 50, suf: '+', label: 'Projects Completed' },
              { num: 30, suf: '+', label: 'Happy Clients' },
              { num: 10, suf: 'K+', label: 'Lines of Code' },
            ].map((s, i) => (
              <div key={i} className="border-glow card-hover bg-surface-900/50 rounded-2xl p-6 text-center">
                <div className="font-display font-bold text-3xl text-white mb-1">
                  <Counter end={s.num} suffix={s.suf} />
                </div>
                <div className="text-surface-400 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Skills ──
function Skills() {
  const ref = useReveal()
  const skills = [
    { icon: Icons.code, title: 'Frontend', desc: 'React, Next.js, Vue, TypeScript, Tailwind CSS, GSAP animations', color: 'from-blue-500/20 to-cyan-500/20' },
    { icon: Icons.rocket, title: 'Backend', desc: 'Node.js, Python, PostgreSQL, Redis, GraphQL, REST APIs', color: 'from-green-500/20 to-emerald-500/20' },
    { icon: Icons.design, title: 'UI/UX Design', desc: 'Figma, design systems, prototyping, user research, accessibility', color: 'from-purple-500/20 to-pink-500/20' },
    { icon: Icons.brain, title: 'AI & Automation', desc: 'LLM integration, AI agents, workflow automation, data pipelines', color: 'from-orange-500/20 to-red-500/20' },
    { icon: Icons.globe, title: 'Web3 & Crypto', desc: 'Smart contracts, DeFi, token analysis, on-chain automation', color: 'from-yellow-500/20 to-amber-500/20' },
    { icon: Icons.sparkles, title: 'Creative Tech', desc: 'Three.js, WebGL, algorithmic art, generative design, motion', color: 'from-indigo-500/20 to-violet-500/20' },
  ]
  return (
    <section id="skills" className="py-32 px-6 bg-surface-950/50">
      <div ref={ref} className="reveal max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent font-medium text-sm tracking-widest uppercase mb-4">Expertise</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            What I <span className="gradient-text">bring to the table</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((s, i) => (
            <div key={i} className={`border-glow card-hover bg-gradient-to-br ${s.color} rounded-2xl p-8`}>
              <div className="text-accent mb-4">{s.icon}</div>
              <h3 className="font-display font-semibold text-xl text-white mb-2">{s.title}</h3>
              <p className="text-surface-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Projects ──
function Projects() {
  const ref = useReveal()
  const projects = [
    {
      title: 'Trading Terminal',
      desc: 'Real-time crypto trading dashboard with multi-timeframe analysis, automated signals, and portfolio tracking.',
      tags: ['React', 'WebSocket', 'D3.js', 'Node.js'],
      gradient: 'from-blue-600/30 to-purple-600/30',
    },
    {
      title: 'AI Content Studio',
      desc: 'AI-powered content generation platform with multi-model support, brand voice training, and automated publishing.',
      tags: ['Next.js', 'OpenAI', 'Tailwind', 'PostgreSQL'],
      gradient: 'from-green-600/30 to-teal-600/30',
    },
    {
      title: 'EPOCH Stories',
      desc: 'Immersive scroll-driven storytelling experience with cinematic animations, parallax effects, and audio integration.',
      tags: ['React', 'GSAP', 'Web Audio', 'Vite'],
      gradient: 'from-orange-600/30 to-red-600/30',
    },
    {
      title: 'ETL Data Studio',
      desc: 'Visual data pipeline builder with drag-and-drop interface, real-time transformations, and export capabilities.',
      tags: ['TypeScript', 'React', 'Tailwind', 'Vite'],
      gradient: 'from-cyan-600/30 to-blue-600/30',
    },
  ]
  return (
    <section id="projects" className="py-32 px-6">
      <div ref={ref} className="reveal max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent font-medium text-sm tracking-widest uppercase mb-4">Portfolio</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <div key={i} className="border-glow card-hover bg-surface-900/50 rounded-2xl overflow-hidden group">
              <div className={`h-48 bg-gradient-to-br ${p.gradient} relative flex items-center justify-center`}>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-900/80 to-transparent" />
                <div className="relative z-10 font-display font-bold text-2xl text-white/90 group-hover:scale-110 transition-transform duration-500">
                  {p.title.split(' ').map((w, j) => <span key={j} className="block">{w}</span>)}
                </div>
              </div>
              <div className="p-6">
                <p className="text-surface-400 text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tags.map(t => (
                    <span key={t} className="px-3 py-1 bg-surface-800 text-surface-300 text-xs rounded-full border border-surface-700">{t}</span>
                  ))}
                </div>
                <a href="#" className="inline-flex items-center gap-1 text-accent text-sm font-medium hover:gap-2 transition-all cursor-pointer">
                  View Project {Icons.external}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Contact ──
function Contact() {
  const ref = useReveal()
  return (
    <section id="contact" className="py-32 px-6 bg-surface-950/50 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div ref={ref} className="reveal relative z-10 max-w-2xl mx-auto text-center">
        <p className="text-accent font-medium text-sm tracking-widest uppercase mb-4">Get in Touch</p>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
          Let's build something <span className="gradient-text">amazing</span>
        </h2>
        <p className="text-surface-400 text-lg mb-10 leading-relaxed">
          Have a project in mind? I'd love to hear about it. Drop me a message and let's create something extraordinary together.
        </p>
        <div className="bg-surface-900/80 backdrop-blur border border-surface-800 rounded-2xl p-8">
          <form className="space-y-5" onSubmit={e => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-5">
              <input type="text" placeholder="Your Name" className="w-full px-5 py-4 bg-surface-800/50 border border-surface-700 rounded-xl text-white placeholder-surface-500 focus:outline-none focus:border-accent/50 transition-colors" />
              <input type="email" placeholder="Your Email" className="w-full px-5 py-4 bg-surface-800/50 border border-surface-700 rounded-xl text-white placeholder-surface-500 focus:outline-none focus:border-accent/50 transition-colors" />
            </div>
            <input type="text" placeholder="Subject" className="w-full px-5 py-4 bg-surface-800/50 border border-surface-700 rounded-xl text-white placeholder-surface-500 focus:outline-none focus:border-accent/50 transition-colors" />
            <textarea rows="5" placeholder="Tell me about your project..." className="w-full px-5 py-4 bg-surface-800/50 border border-surface-700 rounded-xl text-white placeholder-surface-500 focus:outline-none focus:border-accent/50 transition-colors resize-none" />
            <button type="submit" className="w-full py-4 bg-accent hover:bg-accent-light text-white font-medium rounded-xl transition-all duration-300 cursor-pointer flex items-center justify-center gap-2">
              Send Message {Icons.arrow}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

// ── Footer ──
function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-surface-800/50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-surface-500 text-sm">© 2026 M Fauzi. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-surface-500 hover:text-white transition-colors cursor-pointer">{Icons.github}</a>
          <a href="#contact" className="text-surface-500 hover:text-white transition-colors cursor-pointer">{Icons.mail}</a>
          <a href="#" className="text-surface-500 hover:text-white transition-colors cursor-pointer">{Icons.globe}</a>
        </div>
      </div>
    </footer>
  )
}

// ── App ──
export default function App() {
  return (
    <div className="noise">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}
