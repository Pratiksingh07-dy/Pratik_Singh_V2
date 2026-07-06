import { useEffect, useRef } from 'react'
import { useTheme } from '../App'

export default function CursorGlow() {
  const { dark } = useTheme()
  const glowRef = useRef(null)

  useEffect(() => {
    const glow = glowRef.current
    if (!glow) return
    const move = (e) => {
      glow.style.left = e.clientX + 'px'
      glow.style.top = e.clientY + 'px'
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  if (!dark) return null

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed z-0 rounded-full"
      style={{
        width: '500px',
        height: '500px',
        transform: 'translate(-50%, -50%)',
        background: 'radial-gradient(circle, rgba(79,142,247,0.06) 0%, transparent 70%)',
        transition: 'left 0.12s ease, top 0.12s ease',
      }}
    />
  )
}