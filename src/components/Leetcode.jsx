import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from './useInView'
import { Code2, Flame, Trophy, Target, Calendar, ExternalLink, Zap } from 'lucide-react'

export default function LeetCode() {
  const [ref, inView] = useInView()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://alfa-leetcode-api.onrender.com/pratiksingh07')
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false) })
      .catch(() => {
        // Fallback to real current stats if API is down
        setData({ totalSolved: 149, easySolved: 45, mediumSolved: 72, hardSolved: 32 })
        setLoading(false)
      })
  }, [])

  const difficulty = [
    { label: 'Easy',   value: data?.easySolved   ?? 0, total: 961,  color: '#4ade80' },
    { label: 'Medium', value: data?.mediumSolved  ?? 0, total: 2104, color: '#f59e0b' },
    { label: 'Hard',   value: data?.hardSolved    ?? 0, total: 968,  color: '#f87171' },
  ]

  const stats = [
    { label: 'Problems Solved', value: data?.totalSolved ?? '—', sub: 'out of 4033',      color: '#4f8ef7', icon: Target   },
    { label: 'Max Streak',      value: '108',                    sub: 'days',              color: '#f472b6', icon: Flame    },
    { label: 'Active Days',     value: '113',                    sub: 'past year',         color: '#4ade80', icon: Calendar },
    { label: 'Badges Earned',   value: '4',                      sub: 'incl. 100 Days 2026', color: '#f59e0b', icon: Trophy  },
  ]

  return (
    <section id="leetcode" className="py-24 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-accent tracking-widest uppercase">09 / Coding Profile</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <h2 className="section-title text-4xl sm:text-5xl text-white mb-3">
            Leet<span className="text-accent">Code</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl">
            Consistent problem solving to sharpen algorithmic thinking and DSA fundamentals.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-5">

          {/* Left — Profile card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-6 flex flex-col gap-5"
          >
            <div className="h-0.5 w-full rounded-full" style={{ background: 'linear-gradient(to right, #f59e0b80, transparent)' }} />

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: '#f59e0b15', border: '1px solid #f59e0b25' }}>
                <Code2 size={26} style={{ color: '#f59e0b' }} />
              </div>
              <div>
                <p className="font-display font-bold text-white text-lg">PratikSingh07</p>
                <p className="text-xs text-muted font-mono mt-0.5">Rank #1,159,829</p>
              </div>
            </div>

            {/* Difficulty breakdown — live */}
            <div className="space-y-3">
              <p className="text-xs font-mono text-muted uppercase tracking-wider">Difficulty Breakdown</p>
              {loading ? (
                <div className="space-y-3 animate-pulse">
                  {[1,2,3].map(i => <div key={i} className="h-4 bg-white/5 rounded" />)}
                </div>
              ) : (
                difficulty.map(d => (
                  <div key={d.label}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs font-mono" style={{ color: d.color }}>{d.label}</span>
                      <span className="text-xs font-mono text-white">
                        {d.value} <span className="text-muted">/ {d.total}</span>
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: d.color }}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${Math.min((d.value / d.total) * 100, 100)}%` } : {}}
                        transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Total — live */}
            <div className="rounded-xl p-4 text-center" style={{ background: '#4f8ef710', border: '1px solid #4f8ef720' }}>
              {loading ? (
                <div className="h-10 w-16 mx-auto bg-white/5 rounded animate-pulse" />
              ) : (
                <>
                  <p className="font-display font-bold text-white text-4xl">{data?.totalSolved ?? '—'}</p>
                  <p className="text-xs text-muted mt-1 font-mono">Total Solved</p>
                </>
              )}
            </div>

            <a
              href="https://leetcode.com/u/pratiksingh07/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-mono transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: '#f59e0b15', color: '#f59e0b', border: '1px solid #f59e0b30' }}
            >
              <ExternalLink size={13} />
              View Profile
            </a>
          </motion.div>

          {/* Right — Stats grid + activity */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            <div className="grid sm:grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className="glass rounded-2xl p-5 group hover:border-white/10 transition-all duration-300 hover:-translate-y-0.5 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 rounded-full blur-3xl opacity-10 pointer-events-none"
                    style={{ background: s.color }} />
                  <div className="flex items-start justify-between mb-3 relative">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ background: `${s.color}15` }}>
                      <s.icon size={16} style={{ color: s.color }} />
                    </div>
                  </div>
                  {loading && s.label === 'Problems Solved' ? (
                    <div className="h-8 w-16 bg-white/5 rounded animate-pulse" />
                  ) : (
                    <p className="font-display font-bold text-white text-3xl relative">{s.value}</p>
                  )}
                  <p className="text-xs text-muted mt-0.5 font-mono relative">{s.sub}</p>
                  <p className="text-xs font-medium mt-2 relative" style={{ color: s.color }}>{s.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Activity snapshot */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="glass rounded-2xl p-5 flex flex-col gap-4"
            >
              <div className="flex items-center gap-2 mb-1">
                <Zap size={13} className="text-accent" />
                <span className="font-mono text-xs text-muted uppercase tracking-wider">Activity Snapshot</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl p-4" style={{ background: '#f59e0b08', border: '1px solid #f59e0b20' }}>
                  <p className="text-xs font-mono text-muted mb-2 uppercase tracking-wider">Most Recent Badge</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: '#f59e0b15', border: '1px solid #f59e0b30' }}>
                      <Trophy size={18} style={{ color: '#f59e0b' }} />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-white text-sm">100 Days Badge</p>
                      <p className="text-xs text-muted font-mono">2026</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl p-4" style={{ background: '#4f8ef708', border: '1px solid #4f8ef720' }}>
                  <p className="text-xs font-mono text-muted mb-2 uppercase tracking-wider">Submissions</p>
                  <p className="font-display font-bold text-white text-2xl">184</p>
                  <p className="text-xs text-muted font-mono mt-0.5">in the past one year</p>
                </div>
              </div>

              {/* Activity bar */}
              <div className="flex items-center gap-2 pt-1">
                <div className="flex gap-0.5 flex-1">
                  {[0.1,0.2,0.1,0.05,0.1,0.15,0.05,0.1,0.2,0.8,0.9,1,0.95,0.85,0.9,0.8,0.85,0.9,1,0.95].map((o, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 h-3 rounded-sm"
                      style={{ background: `rgba(79, 142, 247, ${o})` }}
                      initial={{ opacity: 0, scaleY: 0 }}
                      animate={inView ? { opacity: 1, scaleY: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.5 + i * 0.03 }}
                    />
                  ))}
                </div>
                <span className="text-xs font-mono text-muted whitespace-nowrap">Active recently 🔥</span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
//