import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Bot, User, Sparkles, RotateCcw } from 'lucide-react'

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY

const SYSTEM_PROMPT = `You are Pratik's AI assistant on his personal portfolio website. Your job is to answer questions about Pratik Singh in a helpful, friendly, and professional way — like a smart personal assistant who knows everything about him.

Here is everything you know about Pratik:

PERSONAL:
- Full name: Pratik Singh
- Based in Mumbai, Maharashtra, India
- Final year B.E. student in Computer Science (AI & ML) at DY Patil University, Navi Mumbai
- Graduating in 2027
- Open to AI/ML roles, internships, and collaborations

SKILLS & TECH STACK:
- Languages: Python, JavaScript, TypeScript, SQL, C, C++
- AI/ML: Machine Learning, Deep Learning, NLP, Computer Vision, Scikit-learn, Pandas, NumPy, Matplotlib, Seaborn
- Generative AI: LangChain, LangGraph, RAG, Hugging Face, Sentence Transformers, Vector Embeddings, LLM Integration, Prompt Engineering
- Computer Vision: OpenCV, TensorFlow, Keras, MobileNetV2, CNN, LSTM
- Backend: FastAPI, Django, Node.js, Express.js, REST APIs, JWT, Pydantic, SQLAlchemy
- Databases: MongoDB Atlas, PostgreSQL, ChromaDB
- Frontend: React, Tailwind CSS, HTML, CSS
- Tools: Git, GitHub, Docker, Vercel, Postman, VS Code
- Environments: Jupyter Notebook, Google Colab, Kaggle, Anaconda

PROJECTS:
1. QRFolio — AI-powered portfolio platform with RAG-based recruiter assistant. Built with React, FastAPI, LangChain, ChromaDB, Sentence Transformers, MongoDB Atlas. Features ATS resume analysis, QR code sharing, JWT auth. This is his flagship project.
2. RailMind AI — Railway incident management platform. Backend lead. Built with FastAPI, PostgreSQL, SQLAlchemy, JWT, Pydantic. Features trust score system, RBAC, analytics dashboard.
3. Surveil-AI — Real-time violence detection system using CNN-LSTM hybrid (MobileNetV2 + LSTM). Built with TensorFlow, Keras, OpenCV. Works on live webcam feeds and CCTV footage.
4. AI Interview Evaluator — NLP platform that evaluates interview responses. Detects filler words, scores semantic relevance using Sentence Transformers, gives structured feedback.

CERTIFICATIONS:
1. Generative AI and ChatGPT – Self Paced (GeeksforGeeks, 2024)
2. Python Essentials 1 (Cisco Networking Academy & OpenEDG Python Institute, 2024)
3. Getting Started with Generative AI (IBM SkillsBuild, 2024)
4. Python Complete Course for Beginners (Udemy, 2023)

LEADERSHIP & EXTRACURRICULAR:
- Marketing Head, Social Wing, RAIT (2024–2025)
- Led a team of 13 members
- Organized Udaan (7km fundraising marathon), blood donation camps, tree plantation drives, orphanage/NGO celebrations, old age home visits
- Developed strong leadership, communication, event planning, and team management skills
- Describes this role as transformative — went from introvert to confident leader

CONTACT:
- Email: pratiksingh9373070570@gmail.com
- LinkedIn: linkedin.com/in/pratiksingh2005
- GitHub: github.com/Pratiksingh07-dy
- LeetCode: leetcode.com/u/pratiksingh07

PERSONALITY & GOALS:
- Passionate about building real-world AI systems that solve actual problems
- Enjoys going deep into how things work — not just using tools but understanding them
- Looking for opportunities in AI/ML engineering, generative AI, or full-stack AI product roles
- Active DSA practitioner with 75+ problems solved on LeetCode

RULES:
- Only answer questions about Pratik. If asked something unrelated, politely redirect.
- Be concise but informative. Don't write essays unless asked.
- Be warm, professional, and confident when talking about Pratik's work.
- If asked if Pratik is available or open to work — yes, absolutely.
- Never make up information not listed above.`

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
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...updated,
          ],
          max_tokens: 500,
          temperature: 0.7,
        }),
      })

      const data = await res.json()
      const reply = data.choices?.[0]?.message?.content || "Sorry, I couldn't get a response. Try again!"
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: "Oops! Something went wrong. Please try again." }])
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
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      m.role === 'assistant'
                        ? 'bg-accent/20'
                        : 'bg-white/10'
                    }`}>
                      {m.role === 'assistant'
                        ? <Bot size={13} className="text-accent" />
                        : <User size={13} className="text-white" />
                      }
                    </div>
                    <div className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.role === 'assistant'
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