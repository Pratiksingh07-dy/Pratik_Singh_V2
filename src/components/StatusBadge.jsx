import { STATUS } from './iconMap.js'

export default function StatusBadge({ status }) {
    const s = STATUS[status] || STATUS.completed
    return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider backdrop-blur-md"
            style={{ background: `${s.color}22`, color: s.color, border: `1px solid ${s.color}40` }}>
            <span className={`w-1.5 h-1.5 rounded-full ${s.pulse ? 'animate-pulse' : ''}`} style={{ background: s.color }} />
            {s.label}
        </span>
    )
}