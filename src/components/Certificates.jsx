
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from './useInView'
import { Award, X, ZoomIn } from 'lucide-react'

const certs = [
  {
    title: 'Generative AI and ChatGPT – Self Paced',
    issuer: 'GeeksforGeeks',
    issuerShort: 'GFG',
    color: '#4ade80',
    year: '2025',
    skills: ['Generative AI', 'Prompt Engineering', 'Transformer Models', 'AI Model Development', 'Machine Learning'],
    desc: 'Gained strong foundation in Generative AI concepts, Prompt Engineering, Transformer Models, and practical ChatGPT applications. Built skills to develop and integrate AI-powered solutions.',
    image: '/certs/GenAI_GFG.jpg',
  },
  {
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy & OpenEDG Python Institute',
    issuerShort: 'Cisco',
    color: '#4f8ef7',
    year: '2026',
    skills: ['Python', 'Control Flow', 'Functions', 'Data Structures', 'Exception Handling', 'Algorithms'],
    desc: '30-hour certification covering Python fundamentals, control flow, functions, data structures, exception handling, and algorithmic problem-solving best practices.',
    image: '/certs/PythonEssentials1_Cisco.jpg',
  },
  {
    title: 'Getting Started with Generative AI',
    issuer: 'IBM SkillsBuild',
    issuerShort: 'IBM',
    color: '#a78bfa',
    year: '2026',
    skills: ['LLMs', 'AI Ethics', 'Prompt Engineering', 'IBM Granite', 'Responsible AI', 'AI Risk Management'],
    desc: 'Earned IBM credential demonstrating knowledge of Generative AI, LLMs, AI ethics, prompt engineering, and AI risk management. Includes hands-on exposure to IBM Granite and AI Risk Atlas.',
    image: '/certs/GenAI_IBM.png',
  },
  {
    title: 'Python Complete Course for Beginners',
    issuer: 'Udemy',
    issuerShort: 'Udemy',
    color: '#fb923c',
    year: '2024',
    skills: ['Python', 'OOP', 'Inheritance', 'Exception Handling', 'File Operations', 'Data Types'],
    desc: 'Comprehensive Python course covering variables, data types, object-oriented programming, inheritance, exception handling, file operations, and core programming concepts.',
    image: '/certs/python_udemy.jpg',
  },
]

export default function Certificates() {
  const [ref, inView] = useInView()
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="certificates" className="py-24 px-4 bg-surface/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-accent tracking-widest uppercase">08 / Certificates</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <h2 className="section-title text-4xl sm:text-5xl text-white mb-3">
            Certifi<span className="text-accent">cations</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl">
            Credentials earned through dedicated learning across AI, ML, and software development platforms.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl overflow-hidden group hover:border-white/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="h-0.5 w-full" style={{ background: `linear-gradient(to right, ${cert.color}80, transparent)` }} />

              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 font-display font-bold text-sm"
                      style={{ background: `${cert.color}15`, color: cert.color, border: `1px solid ${cert.color}25` }}>
                      {cert.issuerShort.slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-xs text-muted">{cert.issuer}</p>
                      <p className="text-xs font-mono mt-0.5" style={{ color: cert.color }}>{cert.year}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono flex-shrink-0"
                    style={{ background: `${cert.color}10`, color: cert.color, border: `1px solid ${cert.color}20` }}>
                    <Award size={11} />Certified
                  </div>
                </div>

                <h3 className="font-display font-semibold text-white text-base mb-2 leading-snug">{cert.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{cert.desc}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cert.skills.map(s => (
                    <span key={s} className="px-2 py-0.5 rounded text-xs font-mono"
                      style={{ background: `${cert.color}10`, color: cert.color, border: `1px solid ${cert.color}20` }}>
                      {s}
                    </span>
                  ))}
                </div>

                {/* Certificate image — click to zoom */}
                <div
                  className="relative mt-2 rounded-xl overflow-hidden cursor-pointer border border-white/5 hover:border-white/20 transition-colors group/img"
                  onClick={() => setLightbox(cert)}
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    className="w-full object-cover max-h-40 rounded-xl"
                    onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                  />
                  {/* Fallback if image missing or wrong filename */}
                  <div className="hidden items-center justify-center h-16 text-xs text-muted font-mono bg-white/3 rounded-xl">
                    Image not found — check /public/certs/ filename
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                    <div className="flex items-center gap-1.5 text-white text-xs font-mono">
                      <ZoomIn size={14} /> Click to view full
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(5,5,8,0.95)', backdropFilter: 'blur(16px)' }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-2xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-white font-display font-semibold text-sm">{lightbox.title}</p>
                <button onClick={() => setLightbox(null)}
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-muted hover:text-white transition-colors">
                  <X size={15} />
                </button>
              </div>
              <img src={lightbox.image} alt={lightbox.title}
                className="w-full rounded-2xl border border-white/10 shadow-2xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}