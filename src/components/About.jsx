import { motion } from 'framer-motion'
import { useInView } from './useInView'
import { Github } from 'lucide-react'

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="py-24 px-4 bg-surface/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-accent tracking-widest uppercase">01 / About</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <h2 className="section-title text-4xl sm:text-5xl text-white mb-3">
            About <span className="text-accent">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }} className="space-y-4 text-gray-400 text-base leading-relaxed">
            <p>
              I'm <span className="text-white font-medium">Pratik Singh</span>, a Final Year B.Tech (AI & ML) student at DY Patil University, Navi Mumbai. I build intelligent applications that sit at the intersection of AI, backend engineering, and real-world problem solving.
            </p>
            <p>
              My core focus is on <span className="text-white">Generative AI, Retrieval-Augmented Generation (RAG), NLP, and Computer Vision</span>. I enjoy going deep — from understanding how vector embeddings work to shipping production-grade AI APIs.
            </p>
            <p>
              Beyond engineering, I led a team of 20+ as Marketing Head of RAIT's Social Wing — an experience that taught me more about leadership, communication, and people than any classroom ever could.
            </p>
          </motion.div>

          {/* GitHub contribution graph */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }} className="space-y-4">
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Github size={15} className="text-accent" />
                <span className="font-mono text-xs text-muted uppercase tracking-wider">GitHub Activity</span>
                <a href="https://github.com/Pratiksingh07-dy" target="_blank" rel="noopener noreferrer"
                  className="ml-auto text-xs text-accent hover:underline font-mono">@Pratiksingh07-dy</a>
              </div>
              <div className="rounded-xl overflow-hidden">
                <img
                  src="https://ghchart.rshah.org/4f8ef7/Pratiksingh07-dy"
                  alt="Pratik Singh's GitHub contribution graph"
                  className="w-full"
                  loading="lazy"
                />
              </div>
              <div className="mt-3 flex items-center gap-4 text-xs text-muted">
                <span>Less</span>
                <div className="flex gap-1">
                  {['bg-white/5', 'bg-accent/20', 'bg-accent/40', 'bg-accent/70', 'bg-accent'].map(c => (
                    <div key={c} className={`w-3 h-3 rounded-sm ${c}`} />
                  ))}
                </div>
                <span>More</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
