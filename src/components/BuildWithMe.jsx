import { motion } from 'framer-motion'
import { useInView } from './useInView'
import { Hammer, Github, Linkedin, Mail, Rocket, Code2, Brain, Lightbulb } from 'lucide-react'

const collab = [
  { icon: Brain, title: 'AI / ML Projects', desc: 'RAG pipelines, NLP systems, generative AI applications — if it involves AI, I\'m in.', color: '#4f8ef7' },
  { icon: Rocket, title: 'Hackathons', desc: 'Love building fast under pressure. Looking for serious teams for national-level hackathons.', color: '#a78bfa' },
  { icon: Code2, title: 'Open Source', desc: 'Contributing to or building tools in the AI/ML or developer tooling space.', color: '#4ade80' },
  { icon: Lightbulb, title: 'Startup Ideas', desc: 'Got a problem worth solving with AI? Let\'s explore it together.', color: '#fb923c' },
]

export default function BuildWithMe() {
  const [ref, inView] = useInView()

  return (
    <section id="build-with-me" className="py-24 px-4 bg-surface/30" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex-1 h-px bg-border" />
            <span className="font-mono text-xs text-accent tracking-widest uppercase">10 / Collaborate</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-bright mb-6">
            <Hammer size={12} className="text-accent" />
            <span className="font-mono text-xs text-accent/80 tracking-wider">BUILD WITH ME</span>
          </div>

          <h2 className="section-title text-4xl sm:text-5xl text-white mb-4">
            Let's Build Something <span className="text-accent">Meaningful</span>
          </h2>
          <p className="text-gray-400 text-base max-w-lg mx-auto leading-relaxed">
            I'm always looking for interesting problems to solve and people to build with.
            Whether it's a side project, hackathon, or the next big thing — I'm open to it.
          </p>
        </motion.div>

        {/* Collab cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {collab.map((c, i) => (
            <motion.div key={c.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="glass rounded-2xl p-5 flex items-start gap-4 hover:border-white/10 transition-all duration-300 hover:-translate-y-0.5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${c.color}15`, border: `1px solid ${c.color}25` }}>
                <c.icon size={18} style={{ color: c.color }} />
              </div>
              <div>
                <h3 className="font-display font-semibold text-white text-sm mb-1">{c.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="glass-bright rounded-2xl p-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-accent/3 pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

          <h3 className="font-display text-2xl font-bold text-white mb-2 relative z-10">Got an idea?</h3>
          <p className="text-gray-400 text-sm mb-6 relative z-10 max-w-md mx-auto">
            Drop me a message on LinkedIn or email me directly. I usually respond within 24 hours.
          </p>

          <div className="flex flex-wrap gap-3 justify-center relative z-10">
            <a href="mailto:pratiksingh9373070570@gmail.com" className="btn-primary">
              <Mail size={15} /> Send Email
            </a>
            <a href="https://www.linkedin.com/in/pratiksingh2005/" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Linkedin size={15} /> Connect on LinkedIn
            </a>
            <a href="https://github.com/Pratiksingh07-dy" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Github size={15} /> GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
