import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Mail, Github, Linkedin, Code2, X } from 'lucide-react'

const links = [
  { icon: Mail, href: 'mailto:pratiksingh9373070570@gmail.com', label: 'Email', color: '#4f8ef7' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/pratiksingh2005/', label: 'LinkedIn', color: '#0ea5e9' },
  { icon: Github, href: 'https://github.com/Pratiksingh07-dy', label: 'GitHub', color: '#a78bfa' },
  { icon: Code2, href: 'https://leetcode.com/u/pratiksingh07/', label: 'LeetCode', color: '#fb923c' },
]

export default function FloatingContact() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            className="flex flex-col gap-2 items-end">
            {links.map(l => (
              <motion.a key={l.label} href={l.href}
                target={l.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-2 px-3 py-2 rounded-xl glass-bright hover:border-white/20 transition-all group"
                title={l.label}>
                <span className="text-xs text-gray-400 group-hover:text-white transition-colors hidden sm:block">{l.label}</span>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${l.color}20` }}>
                  <l.icon size={15} style={{ color: l.color }} />
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(o => !o)}
        className="w-12 h-12 rounded-2xl bg-accent hover:bg-accent/90 flex items-center justify-center shadow-lg shadow-accent/25 transition-colors"
        aria-label="Toggle contact links"
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X size={18} className="text-white" /></motion.span>
            : <motion.span key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><MessageCircle size={18} className="text-white" /></motion.span>
          }
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
