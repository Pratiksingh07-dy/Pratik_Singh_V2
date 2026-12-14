import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, Lightbulb } from 'lucide-react'
import { useInView } from './useInView'
import { internships } from '../data/internships.js'
import StatusBadge from './StatusBadge.jsx'

export default function Internship() {
    const [ref, inView] = useInView()
    if (!internships.length) return null

    return (
        <section id="internship" className="py-24 px-4 bg-surface/30" ref={ref}>
            <div className="max-w-5xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-10">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="font-mono text-xs text-accent tracking-widest uppercase">04 / Experience</span>
                        <div className="flex-1 h-px bg-border" />
                    </div>
                    <h2 className="section-title text-4xl sm:text-5xl text-white">Intern<span className="text-accent">ship</span></h2>
                </motion.div>

                <div className="space-y-5">
                    {internships.map((it, i) => (
                        <motion.div key={it.id} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                            className="glass-bright rounded-2xl p-6 sm:p-7 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
                            <div className="relative">
                                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0"><Briefcase size={20} className="text-accent" /></div>
                                        <div>
                                            <h3 className="font-display text-xl font-bold text-white">{it.role}</h3>
                                            <p className="text-sm text-accent mt-0.5">{it.company}</p>
                                        </div>
                                    </div>
                                    <StatusBadge status={it.status} />
                                </div>

                                <div className="flex flex-wrap gap-4 text-xs text-muted font-mono mb-4">
                                    {it.period && <span className="flex items-center gap-1.5"><Calendar size={12} />{it.period}</span>}
                                    {it.location && <span className="flex items-center gap-1.5"><MapPin size={12} />{it.location}</span>}
                                </div>

                                {it.summary && <p className="text-sm text-gray-400 leading-relaxed mb-5">{it.summary}</p>}

                                {it.learned?.length > 0 && (
                                    <div className="rounded-xl p-4 bg-white/[0.03] border border-white/[0.06]">
                                        <p className="text-xs font-mono text-muted uppercase tracking-wider mb-3 flex items-center gap-2"><Lightbulb size={12} className="text-accent" /> What I'm learning</p>
                                        <ul className="space-y-2">
                                            {it.learned.map((l, j) => (
                                                <li key={j} className="flex items-start gap-2 text-sm text-gray-400"><span className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" />{l}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {it.tech?.length > 0 && <div className="flex flex-wrap gap-2 mt-4">{it.tech.map(t => <span key={t} className="tag">{t}</span>)}</div>}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}