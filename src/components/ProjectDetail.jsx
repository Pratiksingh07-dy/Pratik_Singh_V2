import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { X, Github, ExternalLink, CheckCircle2, Zap, Target, Calendar, Image as ImageIcon } from 'lucide-react'
import { getIcon } from './iconMap.js'
import StatusBadge from './StatusBadge.jsx'

export default function ProjectDetail({ project, onClose }) {
  const [zoom, setZoom] = useState(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handler = e => { if (e.key === 'Escape') { zoom ? setZoom(null) : onClose() } }
    window.addEventListener('keydown', handler)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', handler) }
  }, [onClose, zoom])

  if (!project) return null
  const Icon = getIcon(project.icon)
  const paragraphs = (project.longDesc || project.shortDesc || '').split('\n\n')
  const images = project.images || []

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-8 overflow-y-auto"
      style={{ background: 'rgba(5,5,8,0.94)', backdropFilter: 'blur(16px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-4xl glass-bright rounded-3xl overflow-hidden mb-8"
        onClick={e => e.stopPropagation()}
      >
        <div className="h-1 w-full" style={{ background: `linear-gradient(to right, ${project.accent}, ${project.accent}40, transparent)` }} />

        {/* Header */}
        <div className="p-7 pb-0">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: `${project.accent}20`, border: `1px solid ${project.accent}30` }}>
                <Icon size={24} style={{ color: project.accent }} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <StatusBadge status={project.status} />
                  {project.period && <span className="inline-flex items-center gap-1 text-xs font-mono text-muted"><Calendar size={11} />{project.period}</span>}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">{project.title}</h2>
                <p className="text-sm text-muted mt-0.5">{project.role}</p>
              </div>
            </div>
            <button onClick={onClose} className="w-9 h-9 rounded-xl flex items-center justify-center text-muted hover:text-white hover:bg-white/10 transition-colors flex-shrink-0">
              <X size={18} />
            </button>
          </div>
          <p className="text-sm font-medium mb-5" style={{ color: project.accent }}>{project.subtitle}</p>
          <div className="flex gap-3 mb-7">
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm"><Github size={14} />GitHub Repo</a>}
            {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm"><ExternalLink size={14} />Live Demo</a>}
          </div>
        </div>

        <div className="h-px bg-border mx-7" />

        <div className="p-7 space-y-8">
          {/* Video */}
          {project.videoUrl && (
            <div className="relative w-full rounded-2xl overflow-hidden border border-white/10" style={{ paddingTop: '56.25%' }}>
              <iframe src={project.videoUrl} title={`${project.title} demo`} className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
          )}

          {/* Gallery */}
          {images.length > 0 && (
            <div>
              <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-3 flex items-center gap-2"><ImageIcon size={12} className="text-accent" /> Screenshots</h3>
              <div className={`grid gap-3 ${images.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
                {images.map((src, i) => (
                  <img key={src + i} src={src} alt={`${project.title} screenshot ${i + 1}`} loading="lazy"
                    onClick={() => setZoom(src)}
                    className="w-full rounded-xl border border-white/10 cursor-zoom-in hover:border-accent/40 transition-colors" />
                ))}
              </div>
            </div>
          )}

          {/* About */}
          <div>
            <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-3 flex items-center gap-2"><Zap size={12} className="text-accent" /> About this project</h3>
            <div className="space-y-3">
              {paragraphs.map((para, i) => <p key={i} className="text-sm text-gray-400 leading-relaxed">{para.trim()}</p>)}
            </div>
          </div>

          {/* Tech */}
          <div>
            <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-3">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">{project.tech.map(t => <span key={t} className="tag">{t}</span>)}</div>
          </div>

          {/* Features + challenges */}
          {(project.features?.length > 0 || project.challenges?.length > 0) && (
            <div className="grid sm:grid-cols-2 gap-6">
              {project.features?.length > 0 && (
                <div>
                  <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-3">Key Features</h3>
                  <div className="space-y-2">
                    {project.features.map(f => (
                      <div key={f} className="flex items-start gap-2 text-sm text-gray-300">
                        <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" style={{ color: project.accent }} />{f}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {project.challenges?.length > 0 && (
                <div>
                  <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-3">Engineering Challenges</h3>
                  <div className="space-y-2">
                    {project.challenges.map((c, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold" style={{ background: `${project.accent}20`, color: project.accent }}>{i + 1}</span>{c}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Impact */}
          {project.impact && (
            <div className="rounded-2xl p-5" style={{ background: `${project.accent}08`, border: `1px solid ${project.accent}20` }}>
              <div className="flex items-center gap-2 mb-2">
                <Target size={14} style={{ color: project.accent }} />
                <h3 className="font-mono text-xs uppercase tracking-widest" style={{ color: project.accent }}>Impact</h3>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">{project.impact}</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Image zoom */}
      {zoom && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 cursor-zoom-out" style={{ background: 'rgba(0,0,0,0.92)' }} onClick={e => { e.stopPropagation(); setZoom(null) }}>
          <img src={zoom} alt="Full size" className="max-w-full max-h-full rounded-xl" />
        </div>
      )}
    </motion.div>
  )
}