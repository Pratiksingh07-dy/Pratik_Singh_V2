import { motion } from 'framer-motion'
import { useInView } from './useInView'
import { Mail, Github, Linkedin, Code2, MessageSquare } from 'lucide-react'

const links = [
  {
    label: 'Email',
    value: 'pratiksingh9373070570@gmail.com',
    href: 'mailto:pratiksingh9373070570@gmail.com',
    icon: Mail,
    color: '#4f8ef7',
    desc: 'Best for project discussions & opportunities',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/pratiksingh2005',
    href: 'https://www.linkedin.com/in/pratiksingh2005/',
    icon: Linkedin,
    color: '#0ea5e9',
    desc: 'Connect professionally',
  },
  {
    label: 'GitHub',
    value: 'github.com/Pratiksingh07-dy',
    href: 'https://github.com/Pratiksingh07-dy',
    icon: Github,
    color: '#a78bfa',
    desc: 'Explore my code & projects',
  },
  {
    label: 'LeetCode',
    value: 'leetcode.com/u/pratiksingh07',
    href: 'https://leetcode.com/u/pratiksingh07/',
    icon: Code2,
    color: '#fb923c',
    desc: 'DSA problem solving profile',
  },
]

export default function Contact() {
  const [ref, inView] = useInView()

  return (
    <section id="contact" className="py-24 px-4" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex-1 h-px bg-border" />
            <span className="font-mono text-xs text-accent tracking-widest uppercase">11 / Contact</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <h2 className="section-title text-4xl sm:text-5xl text-white mb-3">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="text-gray-400 text-base max-w-md mx-auto">
            Open to AI/ML roles, internships, collaborations, and interesting conversations.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-5 flex items-start gap-4 group hover:border-white/10 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${l.color}15`, border: `1px solid ${l.color}25` }}>
                <l.icon size={18} style={{ color: l.color }} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="font-display font-semibold text-white text-sm">{l.label}</span>
                </div>
                <div className="text-xs font-mono truncate" style={{ color: l.color }}>{l.value}</div>
                <div className="text-xs text-muted mt-1">{l.desc}</div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 glass-bright rounded-2xl p-6 flex items-start gap-4">
          <MessageSquare size={18} className="text-accent flex-shrink-0 mt-0.5" />
          <p className="text-sm text-gray-400 leading-relaxed">
            Whether you have a project idea, want to hire, want to collaborate on a hackathon, or just want to talk AI —
            I'm always happy to connect. I typically respond within <span className="text-white">24 hours</span>.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
