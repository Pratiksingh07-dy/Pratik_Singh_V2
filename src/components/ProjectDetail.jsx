import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Github, ExternalLink, CheckCircle2, Zap, Target } from 'lucide-react'

export default function ProjectDetail({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handler)
    }
  }, [onClose])

  if (!project) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-8 overflow-y-auto"
        style={{ background: 'rgba(5, 5, 8, 0.92)', backdropFilter: 'blur(16px)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-3xl glass-bright rounded-3xl overflow-hidden mb-8"
          onClick={e => e.stopPropagation()}
        >
          <div className="h-1 w-full" style={{ background: `linear-gradient(to right, ${project.accent}, ${project.accent}40, transparent)` }} />

          <div className="p-7 pb-0">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${project.accent}20`, border: `1px solid ${project.accent}30` }}>
                  <project.icon size={24} style={{ color: project.accent }} />
                </div>
                <div>
                  {project.featured && (
                    <span className="inline-block text-xs font-mono px-2 py-0.5 rounded mb-1"
                      style={{ background: `${project.accent}15`, color: project.accent }}>
                      ★ FLAGSHIP PROJECT
                    </span>
                  )}
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">{project.title}</h2>
                  <p className="text-sm text-muted mt-0.5">{project.role}</p>
                </div>
              </div>
              <button onClick={onClose}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-muted hover:text-white hover:bg-white/10 transition-colors flex-shrink-0 mt-1">
                <X size={18} />
              </button>
            </div>

            <p className="text-sm font-medium mb-5" style={{ color: project.accent }}>{project.subtitle}</p>

            <div className="flex gap-3 mb-7">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm">
                <Github size={14} />GitHub Repo
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                  <ExternalLink size={14} />Live Demo
                </a>
              )}
            </div>
          </div>

          <div className="h-px bg-border mx-7" />

          <div className="p-7 space-y-7">

            <div>
              <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-3 flex items-center gap-2">
                <Zap size={12} className="text-accent" /> About this project
              </h3>
              <div className="space-y-3">
                {project.longDesc.split('\n\n').map((para, i) => (
                  <p key={i} className="text-sm text-gray-400 leading-relaxed">{para.trim()}</p>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-3">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-3">Key Features</h3>
                <div className="space-y-2">
                  {project.features.map(f => (
                    <div key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" style={{ color: project.accent }} />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-3">Engineering Challenges</h3>
                <div className="space-y-2">
                  {project.challenges.map((c, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold"
                        style={{ background: `${project.accent}20`, color: project.accent }}>
                        {i + 1}
                      </span>
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl p-5" style={{ background: `${project.accent}08`, border: `1px solid ${project.accent}20` }}>
              <div className="flex items-center gap-2 mb-2">
                <Target size={14} style={{ color: project.accent }} />
                <h3 className="font-mono text-xs uppercase tracking-widest" style={{ color: project.accent }}>Impact</h3>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">{project.impact}</p>
            </div>

            {/* Media — shows video or image, nothing if neither */}
            {(project.videoUrl || project.image) && (
              <div>
                <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-3">Demo / Preview</h3>
                {project.videoUrl ? (
                  <div className="relative w-full rounded-2xl overflow-hidden border border-white/10" style={{ paddingTop: '56.25%' }}>
                    <iframe
                      src={project.videoUrl}
                      title={`${project.title} demo`}
                      className="absolute inset-0 w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="w-full rounded-2xl border border-white/10 cursor-pointer hover:border-accent/30 transition-colors"
                    onClick={() => window.open(project.image, '_blank')}
                  />
                )}
              </div>
            )}

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}