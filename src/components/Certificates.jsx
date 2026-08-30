import { motion } from 'framer-motion'
import { useInView } from './useInView'
import { Award, Image } from 'lucide-react'

const certs = [
  // ── EXISTING 4 ──────────────────────────────────────────────────────────────
  {
    title: 'Generative AI and ChatGPT – Self Paced',
    issuer: 'GeeksforGeeks',
    issuerShort: 'GFG',
    color: '#4ade80',
    year: '2024',
    skills: ['Generative AI', 'Prompt Engineering', 'Transformer Models', 'AI Model Development', 'Machine Learning'],
    desc: 'Gained strong foundation in Generative AI concepts, Prompt Engineering, Transformer Models, and practical ChatGPT applications. Built skills to develop and integrate AI-powered solutions.',
    verifyNote: 'Certificate image available',
  },
  {
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy & OpenEDG Python Institute',
    issuerShort: 'Cisco',
    color: '#4f8ef7',
    year: '2024',
    skills: ['Python', 'Control Flow', 'Functions', 'Data Structures', 'Exception Handling', 'Algorithms'],
    desc: '30-hour certification covering Python fundamentals, control flow, functions, data structures, exception handling, and algorithmic problem-solving best practices.',
    verifyNote: 'Certificate image available',
  },
  {
    title: 'Getting Started with Generative AI',
    issuer: 'IBM SkillsBuild',
    issuerShort: 'IBM',
    color: '#a78bfa',
    year: '2024',
    skills: ['LLMs', 'AI Ethics', 'Prompt Engineering', 'IBM Granite', 'Responsible AI', 'AI Risk Management'],
    desc: 'Earned IBM credential demonstrating knowledge of Generative AI, LLMs, AI ethics, prompt engineering, and AI risk management. Includes hands-on exposure to IBM Granite and AI Risk Atlas.',
    verifyNote: 'Certificate image available',
  },
  {
    title: 'Python Complete Course for Beginners',
    issuer: 'Udemy',
    issuerShort: 'Udemy',
    color: '#fb923c',
    year: '2023',
    skills: ['Python', 'OOP', 'Inheritance', 'Exception Handling', 'File Operations', 'Data Types'],
    desc: 'Comprehensive Python course covering variables, data types, object-oriented programming, inheritance, exception handling, file operations, and core programming concepts.',
    verifyNote: 'Certificate image available',
  },

  // ── NEW 8 ────────────────────────────────────────────────────────────────────
  {
    title: 'Bharatiya Antariksh Hackathon 2026',
    issuer: 'ISRO / Hack2Skill',
    issuerShort: 'ISRO',
    color: '#f472b6',
    year: '2026',
    skills: ['Problem Solving', 'Innovation', 'Analytical Thinking', 'Space Technology', 'Ideation'],
    desc: 'Participated in the Bharatiya Antariksh Hackathon 2026 presented by ISRO and Hack2Skill, working on real-world space and technology challenges. Successfully submitted an innovative idea, strengthening problem-solving, analytical thinking, and technology-driven innovation skills.',
    verifyNote: 'Certificate image available — place in /public/certs/isro-hackathon.png',
  },
  {
    title: 'Secure Long-Distance Communication Using Quantum Key Distribution',
    issuer: 'D.Y. Patil RAIT / RAIT ACM',
    issuerShort: 'ACM',
    color: '#22d3ee',
    year: '2024',
    skills: ['Quantum Computing', 'Cryptography', 'QKD', 'Cybersecurity', 'Information Security'],
    desc: 'Attended an international webinar on Quantum Key Distribution organized by RAIT IT Department in collaboration with RAIT ACM. Gained exposure to quantum-based secure communication principles and how QKD applies quantum mechanics to information security challenges.',
    verifyNote: 'Certificate image available — place in /public/certs/qkd-webinar.png',
  },
  {
    title: 'Google Gemini QuizOff 2026 – 100K Special Certificate',
    issuer: 'CampusCrew',
    issuerShort: 'CC',
    color: '#4ade80',
    year: '2026',
    skills: ['Generative AI', 'Google Gemini', 'AI Concepts', 'Competitive Learning'],
    desc: 'Participated in CampusCrew\'s Google Gemini QuizOff 2026, an AI-focused competitive learning experience testing knowledge of Google Gemini and artificial intelligence. Engaged with current developments in generative AI while strengthening critical thinking under time-bound conditions.',
    verifyNote: 'Certificate image available — place in /public/certs/gemini-quizoff.png',
  },
  {
    title: 'User-Centric Computing for Human-Computer Interaction',
    issuer: 'NPTEL / IIT Guwahati',
    issuerShort: 'NPTEL',
    color: '#a78bfa',
    year: '2024',
    skills: ['HCI', 'Usability', 'UX Design', 'Human-Centered Design', 'Interactive Systems'],
    desc: 'Completed 8-week NPTEL course on Human-Computer Interaction from IIT Guwahati with 63% consolidated score and Elite certification. Developed understanding of usability, human-centered design principles, and how user needs should guide interactive system development.',
    verifyNote: 'Certificate image available — place in /public/certs/nptel-hci.png',
  },
  {
    title: 'Python Basics for Data Science',
    issuer: 'IBM / edX',
    issuerShort: 'IBM',
    color: '#fb923c',
    year: '2024',
    skills: ['Python', 'Data Science', 'NumPy', 'Pandas', 'Data Analysis', 'Machine Learning'],
    desc: 'Completed IBM\'s Python Basics for Data Science course on edX, strengthening Python programming fundamentals with a focus on data science workflows. Built a solid foundation for applying Python to data analysis, AI, and machine learning pipelines.',
    verifyNote: 'Certificate image available — place in /public/certs/ibm-python-ds.png',
  },
  {
    title: 'Soft Skill Development',
    issuer: 'NPTEL / IIT Kharagpur',
    issuerShort: 'NPTEL',
    color: '#f59e0b',
    year: '2024',
    skills: ['Communication', 'Professional Skills', 'Interpersonal Skills', 'Workplace Readiness'],
    desc: 'Completed 8-week NPTEL Soft Skill Development course from IIT Kharagpur with 72% consolidated score, achieving Top 5% distinction among certified candidates. Focused on professional communication, interpersonal skills, and workplace readiness to complement technical engineering expertise.',
    verifyNote: 'Certificate image available — place in /public/certs/nptel-softskills.png',
  },
  {
    title: '5-Day AI Agents: Intensive Vibe Coding Course',
    issuer: 'Kaggle × Google',
    issuerShort: 'Kaggle',
    color: '#4f8ef7',
    year: '2025',
    skills: ['AI Agents', 'LLMs', 'Vibe Coding', 'Generative AI', 'Agent Workflows'],
    desc: 'Completed Kaggle\'s intensive AI Agents course in collaboration with Google, gaining hands-on exposure to agent-based AI development and AI-assisted coding workflows. Explored how AI agents can support development tasks and how generative AI is evolving beyond simple Q&A into practical agentic systems.',
    verifyNote: 'Certificate image available — place in /public/certs/kaggle-ai-agents.png',
  },
  {
    title: 'QuizOff 2026: India\'s Biggest AI Quiz',
    issuer: 'CampusCrew × Unstop',
    issuerShort: 'CC',
    color: '#34d399',
    year: '2026',
    skills: ['Artificial Intelligence', 'AI Concepts', 'Competitive Knowledge', 'Machine Learning'],
    desc: 'Participated in QuizOff 2026, India\'s Biggest AI Quiz organized by CampusCrew on Unstop. Tested and applied AI knowledge in a large-scale competitive environment, reinforcing technical understanding of artificial intelligence concepts and strengthening a continuous-learning mindset.',
    verifyNote: 'Certificate image available — place in /public/certs/quizoff-2026.png',
  },
]

export default function Certificates() {
  const [ref, inView] = useInView()

  return (
    <section id="certificates" className="py-24 px-4 bg-surface/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-accent tracking-widest uppercase">08 / Certificates</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <h2 className="section-title text-4xl sm:text-5xl text-white mb-3">
            Certifi<span className="text-accent">cations</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl">
            Credentials earned through dedicated learning across AI, ML, and software development platforms.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="glass rounded-2xl overflow-hidden group hover:border-white/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              {/* Top accent bar */}
              <div className="h-0.5 w-full" style={{ background: `linear-gradient(to right, ${cert.color}80, transparent)` }} />

              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 font-display font-bold text-sm"
                      style={{ background: `${cert.color}15`, color: cert.color, border: `1px solid ${cert.color}25` }}>
                      {cert.issuerShort.slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-xs text-muted">{cert.issuer}</p>
                      <p className="text-xs font-mono mt-0.5" style={{ color: cert.color }}>{cert.year}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono flex-shrink-0"
                    style={{ background: `${cert.color}10`, color: cert.color, border: `1px solid ${cert.color}20` }}>
                    <Award size={11} />Certified
                  </div>
                </div>

                <h3 className="font-display font-semibold text-white text-base mb-2 leading-snug">{cert.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{cert.desc}</p>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cert.skills.map(s => (
                    <span key={s} className="px-2 py-0.5 rounded text-xs font-mono"
                      style={{ background: `${cert.color}10`, color: cert.color, border: `1px solid ${cert.color}20` }}>
                      {s}
                    </span>
                  ))}
                </div>

                {/* Image note */}
                <div className="flex items-center gap-1.5 text-xs text-muted border-t border-white/5 pt-3">
                  <Image size={11} />
                  <span>{cert.verifyNote}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note about cert images */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-6 glass rounded-xl p-4 flex items-start gap-3">
          <Award size={16} className="text-accent mt-0.5 flex-shrink-0" />
          <p className="text-sm text-gray-400">
            Certificate images can be added by placing them in <code className="text-accent text-xs">/public/certs/</code> folder
            and linking them in <code className="text-accent text-xs">Certificates.jsx</code>. I hold 12 certificates + 1 Social Wing leadership certificate.
          </p>
        </motion.div>
      </div>
    </section>
  )
}