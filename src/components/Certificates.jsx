import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Award, X, ExternalLink, ArrowRight } from 'lucide-react'
import { useInView } from './useInView'
import { certificates } from '../data/certificates.js'

const TYPES = { course: 'Courses', event: 'Events & Competitions' }

function CertCard({ cert, index, inView, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.08 }}
      className="group relative h-[250px] w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] hover:z-30"
    >
      <div
        role="button" tabIndex={0}
        onClick={() => onOpen(cert)}
        onKeyDown={e => e.key === 'Enter' && onOpen(cert)}
        className="hover-solid glass absolute inset-x-0 top-0 min-h-full flex flex-col rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 group-hover:scale-[1.05] group-hover:shadow-2xl group-hover:shadow-black/50 group-hover:border-white/20"
      >
        <div className="relative h-32 flex-shrink-0 overflow-hidden flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${cert.color}30, transparent)` }}>
          <Award size={28} style={{ color: cert.color }} className="opacity-60" />
          <img src={cert.image} alt={cert.title} loading="lazy" onError={e => { e.currentTarget.style.display = 'none' }}
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
        </div>

        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] text-muted truncate">{cert.issuer}</span>
            <span className="text-[11px] font-mono flex-shrink-0" style={{ color: cert.color }}>{cert.year}</span>
          </div>
          <h3 className="font-display font-semibold text-white text-sm leading-snug line-clamp-2">{cert.title}</h3>

          <div className="max-h-0 opacity-0 overflow-hidden transition-all duration-300 group-hover:max-h-52 group-hover:opacity-100 group-hover:mt-3">
            <p className="text-xs text-gray-400 leading-relaxed line-clamp-3 mb-2.5">{cert.desc}</p>
            <div className="flex flex-wrap gap-1 mb-3">
              {cert.skills.slice(0, 3).map(s => (
                <span key={s} className="px-1.5 py-0.5 rounded text-[10px] font-mono" style={{ background: `${cert.color}12`, color: cert.color, border: `1px solid ${cert.color}25` }}>{s}</span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: cert.color }}>View certificate <ArrowRight size={12} /></span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Certificates() {
  const [ref, inView] = useInView()
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const h = e => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', h)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', h) }
  }, [open])

  const count = k => (k === 'all' ? certificates.length : certificates.filter(c => c.type === k).length)
  const tabs = ['all', ...Object.keys(TYPES)].filter(k => k === 'all' || count(k) > 0)
  const shown = filter === 'all' ? certificates : certificates.filter(c => c.type === filter)

  return (
    <section id="certificates" className="py-24 px-4 bg-surface/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-accent tracking-widest uppercase">08 / Certificates</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <h2 className="section-title text-4xl sm:text-5xl text-white mb-3">Certifi<span className="text-accent">cations</span></h2>
          <p className="text-gray-400 text-base max-w-xl">{certificates.length} credentials across AI, ML, software development and competitions. Hover for a preview, click to view the certificate.</p>
        </motion.div>

        {tabs.length > 2 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {tabs.map(k => (
              <button key={k} onClick={() => setFilter(k)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors border ${filter === k ? 'bg-accent/15 text-accent border-accent/40' : 'text-muted border-border hover:text-white hover:border-white/20'}`}>
                {k === 'all' ? 'All' : TYPES[k]} <span className="opacity-60">({count(k)})</span>
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-5 pb-24">
          {shown.map((c, i) => <CertCard key={c.id} cert={c} index={i} inView={inView} onOpen={setOpen} />)}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-8 overflow-y-auto" style={{ background: 'rgba(5,5,8,0.94)', backdropFilter: 'blur(16px)' }} onClick={() => setOpen(null)}>
          <div className="w-full max-w-3xl glass-bright rounded-3xl overflow-hidden mb-8" onClick={e => e.stopPropagation()}>
            <div className="h-1 w-full" style={{ background: `linear-gradient(to right, ${open.color}, transparent)` }} />
            <div className="p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-xs font-mono mb-1" style={{ color: open.color }}>{open.issuer} · {open.year}</p>
                  <h3 className="font-display font-bold text-white text-xl leading-snug">{open.title}</h3>
                </div>
                <button onClick={() => setOpen(null)} className="w-9 h-9 rounded-xl flex items-center justify-center text-muted hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"><X size={18} /></button>
              </div>
              <img src={open.image} alt={open.title} className="w-full rounded-2xl border border-white/10 mb-5" onError={e => { e.currentTarget.style.display = 'none' }} />
              <p className="text-sm text-gray-400 leading-relaxed mb-4">{open.desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {open.skills.map(s => <span key={s} className="px-2 py-0.5 rounded text-xs font-mono" style={{ background: `${open.color}12`, color: open.color, border: `1px solid ${open.color}25` }}>{s}</span>)}
              </div>
              {open.verifyUrl && <a href={open.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm"><ExternalLink size={14} />Verify credential</a>}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}