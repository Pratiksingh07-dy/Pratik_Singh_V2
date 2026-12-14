import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from './useInView'
import { Code2, Flame, Trophy, Target, Calendar, ExternalLink, Zap } from 'lucide-react'

const USERNAME = 'pratiksingh07'

// Shown only if live data can't be loaded. Edit these when you want.
// Use null for anything you don't know — it will display as "—".
const FALLBACK = {
  ranking: null,
  solved: { total: 265, easy: null, medium: null, hard: null },
  totals: { total: 4033, easy: 961, medium: 2104, hard: 968 },
  badges: [{ name: '200 Days Badge', icon: null, date: '2026' }],
  streak: null, maxStreak: 211, activeDays: 217, submissionsPastYear: null, last20: null,
  live: false,
}

async function loadStats() {
  // 1) Our own serverless function (full stats, works on the deployed site)
  try {
    const r = await fetch('/api/leetcode')
    if ((r.headers.get('content-type') || '').includes('json') && r.ok) {
      const d = await r.json()
      if (d?.solved) return { ...FALLBACK, ...d, live: true }
    }
  } catch { /* try next */ }
  // 2) Public community API (counts only — also works on localhost)
  try {
    const r = await fetch(`https://alfa-leetcode-api.onrender.com/${USERNAME}/solved`)
    const d = await r.json()
    if (d?.solvedProblem != null) {
      return { ...FALLBACK, solved: { total: d.solvedProblem, easy: d.easySolved, medium: d.mediumSolved, hard: d.hardSolved }, live: true }
    }
  } catch { /* fall through */ }
  // 3) Last known snapshot
  return FALLBACK
}

const fmt = v => (v == null ? '—' : typeof v === 'number' ? v.toLocaleString('en-IN') : v)
const badgeIcon = src => (!src ? null : src.startsWith('/') ? `https://leetcode.com${src}` : src)
const badgeYear = d => (d ? String(d).slice(0, 4) : '')

export default function LeetCode() {
  const [ref, inView] = useInView()
  const [data, setData] = useState(null)

  useEffect(() => { loadStats().then(setData) }, [])
  const loading = !data

  const s = data?.solved
  const t = data?.totals
  const difficulty = [
    { label: 'Easy', value: s?.easy, total: t?.easy, color: '#4ade80' },
    { label: 'Medium', value: s?.medium, total: t?.medium, color: '#f59e0b' },
    { label: 'Hard', value: s?.hard, total: t?.hard, color: '#f87171' },
  ]
  const badge = data?.badges?.[0]
  const maxBar = Math.max(1, ...(data?.last20 || [0]))

  const stats = [
    { label: 'Problems Solved', value: fmt(s?.total), sub: `out of ${fmt(t?.total)}`, color: '#4f8ef7', icon: Target },
    { label: 'Max Streak', value: fmt(data?.maxStreak), sub: data?.streak != null ? `days · current ${data.streak}` : 'days', color: '#f472b6', icon: Flame },
    { label: 'Active Days', value: fmt(data?.activeDays), sub: 'past year', color: '#4ade80', icon: Calendar },
    { label: 'Badges Earned', value: data?.live ? fmt(data?.badges?.length) : '—', sub: badge ? `latest: ${badge.name}` : 'badges', color: '#f59e0b', icon: Trophy },
  ]

  return (
    <section id="leetcode" className="py-24 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-accent tracking-widest uppercase">09 / Coding Profile</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <h2 className="section-title text-4xl sm:text-5xl text-white mb-3">Leet<span className="text-accent">Code</span></h2>
          <p className="text-gray-400 text-base max-w-xl">Consistent problem solving to sharpen algorithmic thinking and DSA fundamentals.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-5">

          {/* Profile card */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }} className="glass rounded-2xl p-6 flex flex-col gap-5">
            <div className="h-0.5 w-full rounded-full" style={{ background: 'linear-gradient(to right, #f59e0b80, transparent)' }} />

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: '#f59e0b15', border: '1px solid #f59e0b25' }}>
                <Code2 size={26} style={{ color: '#f59e0b' }} />
              </div>
              <div>
                <p className="font-display font-bold text-white text-lg">PratikSingh07</p>
                <p className="text-xs text-muted font-mono mt-0.5">
                  {loading ? 'Loading…' : data.ranking ? `Rank #${fmt(data.ranking)}` : data.live ? '● Live from LeetCode' : 'Last saved snapshot'}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono text-muted uppercase tracking-wider">Difficulty Breakdown</p>
              {loading ? (
                <div className="space-y-3 animate-pulse">{[1, 2, 3].map(i => <div key={i} className="h-4 bg-white/5 rounded" />)}</div>
              ) : (
                difficulty.map(d => (
                  <div key={d.label}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs font-mono" style={{ color: d.color }}>{d.label}</span>
                      <span className="text-xs font-mono text-white">{fmt(d.value)} <span className="text-muted">/ {fmt(d.total)}</span></span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5">
                      <motion.div className="h-full rounded-full" style={{ background: d.color }} initial={{ width: 0 }}
                        animate={inView ? { width: `${d.value != null && d.total ? Math.min((d.value / d.total) * 100, 100) : 0}%` } : {}}
                        transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }} />
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="rounded-xl p-4 text-center" style={{ background: '#4f8ef710', border: '1px solid #4f8ef720' }}>
              {loading ? (
                <div className="h-10 w-16 mx-auto bg-white/5 rounded animate-pulse" />
              ) : (
                <>
                  <p className="font-display font-bold text-white text-4xl">{fmt(s?.total)}{!data.live && '+'}</p>
                  <p className="text-xs text-muted mt-1 font-mono">Total Solved</p>
                </>
              )}
            </div>

            <a href={`https://leetcode.com/u/${USERNAME}/`} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-mono transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: '#f59e0b15', color: '#f59e0b', border: '1px solid #f59e0b30' }}>
              <ExternalLink size={13} />View Profile
            </a>
          </motion.div>

          {/* Stats + activity */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="grid sm:grid-cols-2 gap-4">
              {stats.map((st, i) => (
                <motion.div key={st.label} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className="glass rounded-2xl p-5 group hover:border-white/10 transition-all duration-300 hover:-translate-y-0.5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 rounded-full blur-3xl opacity-10 pointer-events-none" style={{ background: st.color }} />
                  <div className="flex items-start justify-between mb-3 relative">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${st.color}15` }}>
                      <st.icon size={16} style={{ color: st.color }} />
                    </div>
                  </div>
                  {loading ? <div className="h-8 w-16 bg-white/5 rounded animate-pulse" /> : <p className="font-display font-bold text-white text-3xl relative">{st.value}</p>}
                  <p className="text-xs text-muted mt-0.5 font-mono relative truncate">{loading ? ' ' : st.sub}</p>
                  <p className="text-xs font-medium mt-2 relative" style={{ color: st.color }}>{st.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.45 }} className="glass rounded-2xl p-5 flex flex-col gap-4">
              <div className="flex items-center gap-2 mb-1">
                <Zap size={13} className="text-accent" />
                <span className="font-mono text-xs text-muted uppercase tracking-wider">Activity Snapshot</span>
                {data?.live && <span className="ml-auto text-[10px] font-mono text-green-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />live</span>}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl p-4" style={{ background: '#f59e0b08', border: '1px solid #f59e0b20' }}>
                  <p className="text-xs font-mono text-muted mb-2 uppercase tracking-wider">Most Recent Badge</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden" style={{ background: '#f59e0b15', border: '1px solid #f59e0b30' }}>
                      {badge?.icon
                        ? <img src={badgeIcon(badge.icon)} alt={badge.name} className="w-8 h-8 object-contain" onError={e => { e.currentTarget.style.display = 'none' }} />
                        : <Trophy size={18} style={{ color: '#f59e0b' }} />}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-white text-sm truncate">{badge?.name || '—'}</p>
                      <p className="text-xs text-muted font-mono">{badgeYear(badge?.date)}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl p-4" style={{ background: '#4f8ef708', border: '1px solid #4f8ef720' }}>
                  <p className="text-xs font-mono text-muted mb-2 uppercase tracking-wider">Submissions</p>
                  <p className="font-display font-bold text-white text-2xl">{fmt(data?.submissionsPastYear)}</p>
                  <p className="text-xs text-muted font-mono mt-0.5">in the past one year</p>
                </div>
              </div>

              {data?.last20 && (
                <div className="flex items-center gap-2 pt-1">
                  <div className="flex gap-0.5 flex-1">
                    {data.last20.map((c, i) => (
                      <motion.div key={i} title={`${c} submission${c === 1 ? '' : 's'}`} className="flex-1 h-3 rounded-sm"
                        style={{ background: `rgba(79, 142, 247, ${c === 0 ? 0.08 : 0.3 + (c / maxBar) * 0.7})` }}
                        initial={{ opacity: 0, scaleY: 0 }} animate={inView ? { opacity: 1, scaleY: 1 } : {}} transition={{ duration: 0.4, delay: 0.5 + i * 0.03 }} />
                    ))}
                  </div>
                  <span className="text-xs font-mono text-muted whitespace-nowrap">Last 20 days</span>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}