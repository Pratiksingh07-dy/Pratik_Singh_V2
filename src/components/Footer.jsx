import { Github, Linkedin, Mail, Code2 } from 'lucide-react'
import { motion } from 'framer-motion'

const links = [
  { icon: Github, href: 'https://github.com/Pratiksingh07-dy', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/pratiksingh2005/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:pratiksingh9373070570@gmail.com', label: 'Email' },
  { icon: Code2, href: 'https://leetcode.com/u/pratiksingh07/', label: 'LeetCode' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">© 2025 Pratik Singh · All rights reserved</p>
        <div className="flex items-center gap-3">
          {links.map(l => (
            <motion.a key={l.label} href={l.href}
              target={l.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-lg glass flex items-center justify-center text-muted hover:text-white hover:border-accent/30 transition-colors"
              aria-label={l.label}>
              <l.icon size={15} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  )
}