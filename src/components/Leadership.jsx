import { motion } from 'framer-motion'
import { useInView } from './useInView'
import { Users, Calendar, Trophy, Heart, Quote } from 'lucide-react'

const highlights = [
  { icon: Users, label: 'Team Size', value: '20+ Members', color: '#4f8ef7' },
  { icon: Calendar, label: 'Tenure', value: '2024–2025', color: '#4ade80' },
  { icon: Trophy, label: 'Events Led', value: '10+ Initiatives', color: '#fb923c' },
  { icon: Heart, label: 'Cause', value: 'Social Impact', color: '#f472b6' },
]

const initiatives = [
  { name: 'Udaan Marathon', desc: '7 km fundraising marathon organized end-to-end', icon: '🏃' },
  { name: 'Blood Donation Camps', desc: 'Coordinated multiple donation drives across campus', icon: '🩸' },
  { name: 'Tree Plantation Drives', desc: 'Community green initiative with volunteer teams', icon: '🌱' },
  { name: 'Orphanage & NGO Celebrations', desc: 'Festival celebrations at orphanages and NGO centers', icon: '🎉' },
  { name: 'Old Age Home Visits', desc: 'Meaningful time spent with elderly residents', icon: '🤝' },
  { name: 'Community Outreach', desc: 'Awareness campaigns and specially-abled individual interactions', icon: '🌍' },
]

const skills = ['Leadership', 'Team Management', 'Event Planning', 'Communication', 'Delegation', 'Decision Making', 'Time Management', 'Problem Solving', 'Collaboration', 'Adaptability']

export default function Leadership() {
  const [ref, inView] = useInView()

  return (
    <section id="leadership" className="py-24 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-accent tracking-widest uppercase">09 / Leadership</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <h2 className="section-title text-4xl sm:text-5xl text-white mb-3">
            Beyond <span className="text-accent">Code</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl">
            My journey as Marketing Head of RAIT's Social Wing — where I discovered that leadership is built through people, not positions.
          </p>
        </motion.div>

        {/* Role card */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-bright rounded-2xl p-7 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
              <Users size={24} className="text-accent" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">Marketing Head – Social Wing</h3>
              <p className="text-sm text-accent mt-0.5">Ramrao Adik Institute of Technology (RAIT) · 2024–2025</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {highlights.map((h, i) => (
              <motion.div key={h.label} initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.2 + i * 0.08 }}
                className="rounded-xl p-4 text-center" style={{ background: `${h.color}08`, border: `1px solid ${h.color}20` }}>
                <h.icon size={16} className="mx-auto mb-2" style={{ color: h.color }} />
                <div className="font-display font-bold text-white text-lg">{h.value}</div>
                <div className="text-xs text-muted mt-0.5">{h.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Description */}
          <div className="space-y-3 text-sm text-gray-400 leading-relaxed">
            <p>
              Served as the <span className="text-white font-medium">Marketing Head of the Social Wing</span> at RAIT during the 2024–2025 tenure, leading a team of 20+ members in planning, promoting, and executing a wide range of social impact initiatives.
            </p>
            <p>
              Played a key role in the overall management and coordination of major events — ensuring smooth execution through effective planning, delegation, and cross-committee collaboration.
            </p>
          </div>
        </motion.div>

        {/* Initiatives grid */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }} className="mb-6">
          <p className="text-xs font-mono text-muted uppercase tracking-widest mb-4">Flagship Initiatives</p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {initiatives.map((init, i) => (
              <motion.div key={init.name} initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + i * 0.07 }}
                className="glass rounded-xl p-4 flex items-start gap-3 hover:border-white/10 transition-colors">
                <span className="text-xl mt-0.5">{init.icon}</span>
                <div>
                  <div className="font-medium text-white text-sm">{init.name}</div>
                  <div className="text-xs text-muted mt-0.5 leading-relaxed">{init.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills gained */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }} className="glass rounded-2xl p-6 mb-6">
          <p className="text-xs font-mono text-muted uppercase tracking-widest mb-4">Skills Developed</p>
          <div className="flex flex-wrap gap-2">
            {skills.map(s => (
              <span key={s} className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">{s}</span>
            ))}
          </div>
        </motion.div>

        {/* Marketing Head Certificate */}
<motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.5, delay: 0.38 }}
  className="glass rounded-2xl overflow-hidden">
  <div className="p-5">
    <p className="text-xs font-mono text-muted uppercase tracking-widest mb-3">Leadership Certificate</p>
    <img
      src="/certs/socialwing_certificate.jpg"
      alt="Social Wing Marketing Head Certificate"
      className="w-full rounded-xl border border-white/10 cursor-pointer hover:border-accent/30 transition-colors"
      onClick={() => window.open('/certs/socialwing_certificate.jpg', '_blank')}
    />
  </div>
</motion.div>

        {/* Personal reflection quote box */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative glass rounded-2xl p-7 border-l-2 border-accent/50 overflow-hidden">
          {/* Background glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-start gap-3 mb-5">
            <Quote size={20} className="text-accent flex-shrink-0 mt-1" />
            <p className="text-xs font-mono text-accent uppercase tracking-widest">Personal Reflection</p>
          </div>

          <div className="space-y-4 text-sm text-gray-400 leading-relaxed relative z-10">
            <p>
              If someone had met me before I joined the Social Wing and then met me after my tenure, they'd probably think they were talking to two different people. I walked in as an introvert who preferred staying behind the scenes and walked out as someone who could confidently manage events, work with people from all walks of life, and lead whenever the situation demanded. More than organizing events, this journey taught me how to <span className="text-white">believe in myself and step beyond my comfort zone.</span>
            </p>
            <p>
              One of the most rewarding parts of this journey was earning the trust of my juniors. Over time, many of them naturally started coming to me whenever they had doubts, felt confused, or simply needed someone to talk to. Knowing I could be someone they felt comfortable reaching out to meant far more to me than any title I held.
            </p>
            <p>
              Some of my favorite moments weren't just the successful events we organized — they were the people I met along the way. Whether it was approaching complete strangers to spread awareness, celebrating festivals with children at orphanages, spending time with elderly residents at old-age homes, or interacting with specially-abled individuals — every experience taught me <span className="text-white">empathy, patience, gratitude, kindness, and the value of genuine human connection.</span>
            </p>
            <p className="text-gray-300 font-medium">
              Looking back, I'm proud of the events we organized, but I'm even more grateful for the person those experiences helped me become. The Social Wing didn't just teach me leadership — it gave me confidence, lifelong friendships, unforgettable memories, and a perspective I'll carry long after college.
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-white/5 flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-accent/10 border border-accent/20 overflow-hidden flex-shrink-0">
              <img src="/pratik.jpg" alt="Pratik" className="w-full h-full object-cover object-top" />
            </div>
            <div>
              <div className="text-white text-xs font-medium">Pratik Singh</div>
              <div className="text-muted text-xs">Marketing Head, Social Wing – RAIT (2024–25)</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
