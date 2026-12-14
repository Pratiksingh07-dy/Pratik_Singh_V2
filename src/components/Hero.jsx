import { useState, useEffect } from 'react'
import { useTheme } from '../App'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, FileText, ArrowDown, MapPin, Sparkles, Code2 } from 'lucide-react'
import { projects } from '../data/projects.js'
import { certificates } from '../data/certificates.js'

const ROLES = [
  'AI & ML Engineer',
  'Generative AI Developer',
  'Full-Stack Developer',
  'RAG Systems Builder',
  'NLP Engineer',
]

function TypingEffect() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const target = ROLES[roleIdx]
    let timeout
    if (!deleting && displayed.length < target.length) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60)
    } else if (!deleting && displayed.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIdx((i) => (i + 1) % ROLES.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIdx])

  return (
    <span className="text-accent font-display">
      {displayed}
      <span className="cursor-blink text-accent">|</span>
    </span>
  )
}

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }

export default function Hero() {
  const { openResume } = useTheme()

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 px-4">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

          <div className="flex-1 text-center md:text-left">
            <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-bright mb-8">
              <Sparkles size={12} className="text-accent" />
              <span className="font-mono text-xs text-accent/80 tracking-wider">AVAILABLE FOR OPPORTUNITIES</span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            </motion.div>

            <motion.h1 variants={item} className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-4 leading-none">
              Pratik{' '}<span className="shimmer-text">Singh</span>
            </motion.h1>

            <motion.div variants={item} className="font-display text-xl sm:text-2xl font-medium text-gray-400 mb-4 min-h-[2em]">
              <TypingEffect />
            </motion.div>

            <motion.p variants={item} className="text-gray-400 text-base max-w-xl mb-3 leading-relaxed">
              Building Intelligent Applications with AI, Machine Learning, NLP, RAG, and Modern Web Technologies.
            </motion.p>

            <motion.div variants={item} className="flex items-center gap-1.5 text-muted text-sm mb-8 justify-center md:justify-start">
              <MapPin size={13} />
              <span>Mumbai, Maharashtra, India</span>
              <span className="mx-2 text-border">·</span>
              <span>Final Year @ DY Patil University</span>
            </motion.div>

            <motion.div variants={item} className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
              <button onClick={openResume} className="btn-primary">
                <FileText size={15} />View Resume
              </button>
              <a href="https://github.com/Pratiksingh07-dy" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Github size={15} />GitHub
              </a>
              <a href="https://www.linkedin.com/in/pratiksingh2005/" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Linkedin size={15} />LinkedIn
              </a>
              <a href="#contact" className="btn-ghost">
                <Mail size={15} />Contact
              </a>
            </motion.div>

            <motion.div variants={item} className="flex flex-wrap items-center gap-6 mt-10 justify-center md:justify-start">
              {[
                { num: `${projects.length}`, label: 'AI Projects Built' },
                { num: `${certificates.length}`, label: 'Certifications' },
                { num: '265+', label: 'DSA Problems' },
                { num: '2027', label: 'Graduating' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <div className="font-display text-2xl font-bold text-white">{s.num}</div>
                  <div className="text-xs text-muted mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={item} className="flex-shrink-0 flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-accent/20 blur-2xl scale-110 pointer-events-none" />
              <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-full border-2 border-accent/30 overflow-hidden">
                <img src="/pratik.jpg" alt="Pratik Singh" className="w-full h-full object-cover object-top" />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full glass-bright text-xs font-mono text-accent whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Open to work
              </div>
            </div>
            <LeetCodeWidget />
          </motion.div>
        </div>
      </motion.div>

      <motion.a href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ delay: 2, duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-muted hover:text-white transition-colors"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <ArrowDown size={14} />
      </motion.a>
    </section>
  )
}

function LeetCodeWidget() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://leetcode-stats-api.herokuapp.com/pratiksingh07')
      .then(r => r.json())
      .then(d => {
        setData({
          totalSolved: d.totalSolved,
          easySolved: d.easySolved,
          mediumSolved: d.mediumSolved,
          hardSolved: d.hardSolved
        })
        setLoading(false)
      })
      .catch(() => {
        // Fallback to your real current stats
        setData({ totalSolved: 265, easySolved: 75, mediumSolved: 131, hardSolved: 59 })
        setLoading(false)
      })
  }, [])

  return (
    <a href="https://leetcode.com/u/pratiksingh07/" target="_blank" rel="noopener noreferrer" className="glass-bright rounded-2xl px-5 py-4 w-full max-w-[260px] hover:border-accent/30 transition-all duration-200 hover:-translate-y-0.5 group">
      <div className="flex items-center gap-2 mb-3">
        <Code2 size={14} className="text-accent" />
        <span className="font-mono text-xs text-muted uppercase tracking-wider">LeetCode</span>
        <span className="ml-auto text-xs text-accent font-mono group-hover:underline">@pratiksingh07</span>
      </div>
      {loading ? (
        <div className="space-y-2 animate-pulse">
          <div className="h-8 w-16 bg-white/5 rounded" />
          <div className="h-4 w-32 bg-white/5 rounded" />
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-3xl font-bold text-white">{data?.totalSolved ?? '—'}</span>
            <span className="text-xs text-muted">solved</span>
          </div>
          <div className="flex gap-3 text-xs font-mono">
            <span className="text-green-400">E: {data?.easySolved ?? '—'}</span>
            <span className="text-yellow-400">M: {data?.mediumSolved ?? '—'}</span>
            <span className="text-red-400">H: {data?.hardSolved ?? '—'}</span>
          </div>
        </div>
      )}
    </a>
  )
}