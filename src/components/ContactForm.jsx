import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from './useInView'
import { Send, CheckCircle2, Mail, Github, Linkedin, Code2 } from 'lucide-react'

const links = [
  { icon: Mail, href: 'mailto:pratiksingh9373070570@gmail.com', label: 'Email', color: '#4f8ef7', desc: 'Best for opportunities' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/pratiksingh2005/', label: 'LinkedIn', color: '#0ea5e9', desc: 'Connect professionally' },
  { icon: Github, href: 'https://github.com/Pratiksingh07-dy', label: 'GitHub', color: '#a78bfa', desc: 'Explore my code' },
  { icon: Code2, href: 'https://leetcode.com/u/pratiksingh07/', label: 'LeetCode', color: '#fb923c', desc: 'DSA profile' },
]

export default function ContactForm() {
  const [ref, inView] = useInView()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    const subject = encodeURIComponent(`Message from ${form.name} — Portfolio`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)
    window.location.href = `mailto:pratiksingh9373070570@gmail.com?subject=${subject}&body=${body}`
    setStatus('success')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 px-4" ref={ref}>
      <div className="max-w-5xl mx-auto">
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

        <div className="grid md:grid-cols-2 gap-8">

          {/* Left: links */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }} className="space-y-3">
            <p className="text-xs font-mono text-muted uppercase tracking-widest mb-5">Find me on</p>
            {links.map(l => (
              <a key={l.label} href={l.href}
                target={l.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass rounded-xl p-4 group hover:border-white/10 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${l.color}15`, border: `1px solid ${l.color}25` }}>
                  <l.icon size={17} style={{ color: l.color }} />
                </div>
                <div>
                  <div className="font-medium text-white text-sm">{l.label}</div>
                  <div className="text-xs text-muted">{l.desc}</div>
                </div>
              </a>
            ))}
            <p className="text-xs text-muted pt-2 leading-relaxed">
              I typically respond within <span className="text-white">24 hours</span> on email or LinkedIn.
            </p>
          </motion.div>

          {/* Right: form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}>
            <p className="text-xs font-mono text-muted uppercase tracking-widest mb-5">Send a message</p>
            <form onSubmit={handleSubmit} className="glass-bright rounded-2xl p-6 space-y-4">
              <div>
                <label className="text-xs text-muted font-mono mb-1.5 block">Your Name</label>
                <input
                  type="text" name="name" value={form.name} onChange={handleChange}
                  placeholder="John Doe" required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-muted font-mono mb-1.5 block">Your Email</label>
                <input
                  type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="john@example.com" required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-muted font-mono mb-1.5 block">Message</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  placeholder="Hi Pratik, I'd like to discuss..." required rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent/50 transition-colors resize-none"
                />
              </div>

              <button type="submit"
                className="btn-primary w-full justify-center">
                {status === 'success' ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={15} /> Opening your email app...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send size={15} /> Send Message
                  </span>
                )}
              </button>

              {status === 'success' && (
                <p className="text-xs text-green-400 text-center flex items-center justify-center gap-1.5">
                  <CheckCircle2 size={12} />
                  Your email app should have opened with the message pre-filled.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}