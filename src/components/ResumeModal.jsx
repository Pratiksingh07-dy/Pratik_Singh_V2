  import { useEffect } from 'react'
  import { motion, AnimatePresence } from 'framer-motion'
  import { X, ExternalLink } from 'lucide-react'

  const RESUME_URL = 'https://drive.google.com/file/d/1k1Awidjqom1f0dOMJknEXRzHCF15gWKO/preview'
  const RESUME_OPEN = 'https://drive.google.com/file/d/1k1Awidjqom1f0dOMJknEXRzHCF15gWKO/view'
  export default function ResumeModal({ open, onClose }) {
    useEffect(() => {
      if (!open) return
      document.body.style.overflow = 'hidden'
      const handler = (e) => { if (e.key === 'Escape') onClose() }
      window.addEventListener('keydown', handler)
      return () => {
        document.body.style.overflow = ''
        window.removeEventListener('keydown', handler)
      }
    }, [open, onClose])

    return (
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(5,5,8,0.95)', backdropFilter: 'blur(16px)' }}
            onClick={onClose}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-3xl glass-bright rounded-3xl overflow-hidden"
              style={{ height: '85vh' }}
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <p className="font-display font-semibold text-white text-sm">Pratik Singh — Resume</p>
                <div className="flex items-center gap-2">
                  <a href={RESUME_OPEN} target="_blank" rel="noopener noreferrer"
                    className="btn-ghost text-xs">
                    <ExternalLink size={13} /> Open in Drive
                  </a>
                  <button onClick={onClose}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-white hover:bg-white/10 transition-colors">
                    <X size={15} />
                  </button>
                </div>
              </div>

              {/* PDF embed */}
              <iframe
                src={RESUME_URL}
                title="Pratik Singh Resume"
                className="w-full"
                style={{ height: 'calc(85vh - 65px)', border: 'none' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    )
  }