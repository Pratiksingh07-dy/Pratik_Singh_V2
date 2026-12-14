import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Bot, User, Sparkles, RotateCcw } from 'lucide-react'
import { buildSystemPrompt } from '../data/knowledge.js'

// Only used on your own PC (npm run dev). On the live site the key stays on the server.
const DEV_KEY = import.meta.env.DEV ? import.meta.env.VITE_GROQ_API_KEY : undefined

async function askAI(history) {
  if (DEV_KEY) {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${DEV_KEY}` },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [{ role: 'system', content: buildSystemPrompt() }, ...history],
        max_tokens: 500,
        temperature: 0.7,
      }),
    })
    const data = await res.json()
    return data.choices?.[0]?.message?.content
  }
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: history }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Request failed')
  return data.reply
}
const SUGGESTED = [
  'What projects has Pratik built?',
  'What is his tech stack?',
  'Tell me about QRFolio',
  'Is he open to work?',
  'What certifications does he have?',
  'Tell me about his leadership experience',
]

export default function AiChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{
        role: 'assistant',
        content: "Hi! I'm Pratik's AI assistant 👋 Ask me anything about his projects, skills, experience, or background — I'm here to help!",
      }])
    }
    if (open) setTimeout(() => inputRef.current?.focus(), 300)
  }, [open])

  const send = async (text) => {
    const userMsg = text || input.trim()
    if (!userMsg || loading) return
    setInput('')
    setLoading(true)

    const updated = [...messages, { role: 'user', content: userMsg }]
    setMessages(updated)

    try {
      const reply = (await askAI(updated)) || "Sorry, I couldn't get a response. Try again!"

      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: e.message || "Oops! Something went wrong. Please try again." }])
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setMessages([{
      role: 'assistant',
      content: "Hi! I'm Pratik's AI assistant 👋 Ask me anything about his projects, skills, experience, or background!",
    }])
  }

  return (
    <>
      {/* Floating button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 3, type: 'spring' }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-6 z-40 w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl shadow-accent/20"
        style={{ background: 'linear-gradient(135deg, #4f8ef7, #a78bfa)' }}
        aria-label="Ask AI about Pratik"
      >
        <Sparkles size={20} className="text-white" />
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop on mobile */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 md:hidden"
              style={{ background: 'rgba(5,5,8,0.6)' }}
              onClick={() => setOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[400px] glass-bright rounded-3xl overflow-hidden flex flex-col"
              style={{ height: '540px', boxShadow: '0 25px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(79,142,247,0.15)' }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5 flex-shrink-0">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #4f8ef7, #a78bfa)' }}>
                  <Sparkles size={15} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-display font-semibold text-white text-sm">Ask about Pratik</p>
                  <p className="text-xs text-muted">Powered by Groq · llama3-8b</p>
                </div>
                <button onClick={reset} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-white hover:bg-white/10 transition-colors" title="Reset chat">
                  <RotateCcw size={14} />
                </button>
                <button onClick={() => setOpen(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-white hover:bg-white/10 transition-colors">
                  <X size={15} />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex items-start gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${m.role === 'assistant'
                      ? 'bg-accent/20'
                      : 'bg-white/10'
                      }`}>
                      {m.role === 'assistant'
                        ? <Bot size={13} className="text-accent" />
                        : <User size={13} className="text-white" />
                      }
                    </div>
                    <div className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${m.role === 'assistant'
                      ? 'bg-white/5 text-gray-300 rounded-tl-sm'
                      : 'bg-accent text-white rounded-tr-sm'
                      }`}>
                      {m.content}
                    </div>
                  </motion.div>
                ))}

                {/* Loading dots */}
                {loading && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 bg-accent/20">
                      <Bot size={13} className="text-accent" />
                    </div>
                    <div className="px-3.5 py-3 rounded-2xl rounded-tl-sm bg-white/5 flex gap-1">
                      {[0, 1, 2].map(i => (
                        <motion.span key={i} className="w-1.5 h-1.5 rounded-full bg-accent/60"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Suggested questions — only show at start */}
                {messages.length === 1 && !loading && (
                  <div className="pt-1 space-y-1.5">
                    <p className="text-xs text-muted font-mono">Try asking:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {SUGGESTED.map(q => (
                        <button key={q} onClick={() => send(q)}
                          className="px-2.5 py-1 rounded-lg text-xs border border-accent/20 text-accent/80 hover:bg-accent/10 hover:text-accent transition-colors text-left">
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>

              {/* Input */}
              <div className="px-4 py-3 border-t border-white/5 flex-shrink-0">
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2 focus-within:border-accent/40 transition-colors">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
                    placeholder="Ask anything about Pratik..."
                    className="flex-1 bg-transparent text-sm text-white placeholder-white/25 focus:outline-none"
                  />
                  <button
                    onClick={() => send()}
                    disabled={!input.trim() || loading}
                    className="w-7 h-7 rounded-lg flex items-center justify-center bg-accent hover:bg-accent/80 disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex-shrink-0"
                  >
                    <Send size={13} className="text-white" />
                  </button>
                </div>
                <p className="text-center text-xs text-muted/50 mt-2 font-mono">Groq · llama3-8b-8192</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}