import { motion } from 'framer-motion'
import { Github, Cpu, Shield, Train, Brain, ArrowRight } from 'lucide-react'
import { useInView } from './useInView'

export const projects = [
  {
    id: 1,
    title: 'QRFolio',
    subtitle: 'AI-Powered Smart Portfolio Platform with RAG-Based Recruiter Assistant',
    role: 'Full-Stack Developer & Generative AI Developer',
    description:
      'QRFolio transforms traditional resumes into intelligent, interactive professional profiles. Recruiters can explore projects, skills, and experience through an AI-powered assistant built with RAG. Features ATS resume analysis, semantic search, and QR code-based portfolio sharing.',
    features: [
      'AI Recruiter Assistant (RAG)',
      'ATS Resume Analysis',
      'Semantic Search with ChromaDB',
      'QR Code Portfolio Sharing',
      'Resume Management System',
      'JWT Authentication',
    ],
    tech: ['React', 'FastAPI', 'Python', 'LangChain', 'RAG', 'ChromaDB', 'Sentence Transformers', 'MongoDB Atlas', 'Tailwind CSS'],
    github: 'https://github.com/Pratiksingh07-dy/QRFolio',
    live: null,
    icon: Brain,
    accent: '#4f8ef7',
    featured: true,
    image: '/projects/QRFOLIO.png',
    videoUrl: null,
    longDesc: `QRFolio is a full-stack AI-powered portfolio platform that replaces static PDFs with dynamic, interactive profiles. At its core is a RAG-based recruiter assistant — recruiters can ask natural language questions about a candidate and get accurate, context-aware answers sourced directly from the candidate's resume and portfolio data.

The system uses LangChain for orchestration, ChromaDB as the vector database for semantic storage, and Sentence Transformers for generating high-quality embeddings. On top of the AI layer, the platform features a complete ATS resume scanner, QR code portfolio sharing, JWT-secured authentication, and a full resume management system.

The frontend is built in React with Tailwind CSS, while the backend runs on FastAPI with MongoDB Atlas for data persistence. This project deepened my understanding of production RAG architectures, vector similarity search, and how to build AI products that solve real hiring workflow problems.`,
    challenges: [
      'Designing a RAG pipeline that gives accurate, hallucination-free answers from resume data',
      'Optimizing vector embedding generation for low-latency responses',
      "Building a clean multi-tenant architecture where each user's data is securely isolated",
    ],
    impact: 'Enables recruiters to understand candidates 10x faster through conversational AI instead of reading entire resumes.',
  },
  {
    id: 2,
    title: 'RailMind AI',
    subtitle: 'Intelligent Railway Incident Management Platform',
    role: 'Backend Lead & System Integrator',
    description:
      'An intelligent railway incident management and analytics platform for improving passenger safety and railway operations. Features real-time incident reporting, role-based access control, a trust score system to filter false reports, and comprehensive admin dashboards.',
    features: [
      'Real-Time Incident Reporting',
      'Admin & Staff Dashboards',
      'Role-Based Access Control (RBAC)',
      'Trust Score System',
      'Analytics Dashboard',
      'Smart Notifications System',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT', 'Pydantic'],
    github: 'https://github.com/Pratiksingh07-dy/RailMindAI',
    live: null,
    icon: Train,
    accent: '#22d3ee',
    featured: false,
    image: '/projects/RAILMINDAI.png',
    videoUrl: null,
    longDesc: `RailMind AI is a backend-heavy railway safety platform designed to streamline how incidents are reported, verified, and acted upon across the Indian Railways network. I led the full backend architecture — designing the PostgreSQL schema, REST API structure, and authentication system from scratch.

The platform uses a unique Trust Score System: each user's reports are weighted based on their historical accuracy, significantly reducing false or malicious incident reports. Role-based access control ensures that station staff, admins, and regular passengers each see exactly the data and actions relevant to them.

The analytics dashboard gives railway administrators a live view of incident hotspots, resolution times, and crowd patterns. Built entirely with FastAPI and SQLAlchemy ORM, with Pydantic for strict data validation across all API endpoints.`,
    challenges: [
      'Designing a fair and tamper-resistant trust scoring algorithm',
      'Building a scalable RBAC system across three distinct user roles',
      'Structuring a PostgreSQL schema that handles both real-time incident data and historical analytics efficiently',
    ],
    impact: 'Provides railway operators with a structured, data-driven system to manage safety incidents rather than relying on manual reporting chains.',
  },
  {
    id: 3,
    title: 'Surveil-AI',
    subtitle: 'Real-Time Crime Detection System using Deep Learning',
    role: 'AI Developer & Computer Vision Engineer',
    description:
      'A deep learning surveillance system that detects violent activities from CCTV footage and live webcam feeds in real time. Uses a hybrid CNN-LSTM architecture — MobileNetV2 extracts spatial features while LSTM layers model temporal patterns to detect violent behavior.',
    features: [
      'Real-Time Violence Detection',
      'Live Webcam Monitoring',
      'CNN-LSTM Hybrid Architecture',
      'CCTV Footage Analysis',
      'Frame-by-Frame Spatial Analysis',
      'Temporal Pattern Recognition',
    ],
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'MobileNetV2', 'LSTM', 'NumPy'],
    github: 'https://github.com/Pratiksingh07-dy/Surveil-AI',
    live: null,
    icon: Shield,
    accent: '#f472b6',
    featured: false,
    image: null,
    videoUrl: 'https://www.youtube.com/embed/m_BqCLnDM-g',
    longDesc: `Surveil-AI is a real-time crime detection system built on a hybrid CNN-LSTM deep learning architecture. The system processes video streams frame-by-frame — MobileNetV2 acts as the spatial feature extractor for each frame, while stacked LSTM layers model how those features evolve across time to capture the temporal dynamics of violent behavior.

This two-stage approach is significantly more accurate than simple frame classification because violence is inherently temporal — a punch, a fight, a suspicious movement all unfold across multiple frames. The system works with both pre-recorded CCTV footage and live webcam feeds via OpenCV.

I designed and trained the full deep learning pipeline — from data preprocessing and augmentation, to model architecture design, training, evaluation, and inference optimization.`,
    challenges: [
      'Balancing model accuracy vs inference speed for real-time processing',
      'Handling class imbalance in violence detection datasets',
      'Optimizing the CNN-LSTM pipeline to run efficiently on standard hardware',
    ],
    impact: 'Demonstrates how deep learning can automate CCTV monitoring to flag violent incidents faster than any human operator.',
  },
  {
    id: 4,
    title: 'AI Interview Evaluator',
    subtitle: 'Intelligent Interview Assessment Platform using NLP',
    role: 'AI & NLP Developer',
    description:
      'An AI-powered interview assessment platform that evaluates candidate spoken responses using NLP. Detects filler words, measures response relevance via semantic similarity, and provides automated structured feedback to help candidates improve their interview performance.',
    features: [
      'Speech-to-Text Analysis',
      'Filler Word Detection',
      'Semantic Response Scoring',
      'Confidence Analysis',
      'Automated Structured Feedback',
      'Performance Scoring',
    ],
    tech: ['Python', 'Machine Learning', 'NLP', 'Sentence Transformers', 'Speech Recognition'],
    github: 'https://github.com/Pratiksingh07-dy/AI-Interview-Voices',
    live: null,
    icon: Cpu,
    accent: '#a78bfa',
    featured: false,
    image: '/projects/INTERVIEW.png',
    videoUrl: null,
    longDesc: `The AI Interview Evaluator is an NLP-powered platform that gives candidates objective, data-driven feedback on their interview responses — something typically only available through expensive human coaching.

The system processes spoken audio, transcribes it, then runs multiple NLP analysis layers: filler word detection counts hesitation language that undermines confidence; semantic similarity scoring using Sentence Transformers compares the candidate's answer to ideal responses to measure relevance and depth; and a confidence analysis module flags patterns indicative of uncertainty.

The result is a structured feedback report that tells candidates exactly where they underperformed and how to improve. This project gave me practical experience with the full NLP pipeline from speech to structured insight.`,
    challenges: [
      "Accurately detecting filler words across different accents and speech patterns",
      "Designing a fair semantic similarity scoring system that doesn't penalize valid alternative answers",
      'Building an NLP evaluation pipeline that runs fast enough for real-time feedback',
    ],
    impact: 'Democratizes professional interview coaching by making NLP-powered feedback accessible to anyone preparing for technical or HR interviews.',
  },
]

function ProjectCard({ project, index, inView, onProjectClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="glass rounded-2xl overflow-hidden group hover:border-white/10 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
      onClick={() => onProjectClick(project)}
    >
      <div className="h-0.5 w-full" style={{ background: `linear-gradient(to right, ${project.accent}60, transparent)` }} />

      {(project.image || project.videoUrl) && (
        <div className="relative w-full overflow-hidden" style={{ maxHeight: '160px' }}>
          {project.image ? (
            <img src={project.image} alt={project.title} className="w-full object-cover object-top" style={{ maxHeight: '160px' }} />
          ) : (
            <div className="flex items-center justify-center bg-white/3 text-muted text-xs font-mono" style={{ height: '80px' }}>
              🎬 Demo video — click to watch inside
            </div>
          )}
          <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 40%, rgba(13,13,20,0.95))` }} />
        </div>
      )}

      <div className="p-6">
        <div>
          {project.featured && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono mb-4"
              style={{ background: `${project.accent}15`, color: project.accent, border: `1px solid ${project.accent}30` }}>
              ★ FLAGSHIP PROJECT
            </span>
          )}

          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: `${project.accent}15` }}>
              <project.icon size={18} style={{ color: project.accent }} />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">{project.title}</h3>
              <p className="text-xs text-muted mt-0.5">{project.role}</p>
            </div>
          </div>

          <p className="text-sm text-gray-500 mb-1 font-medium">{project.subtitle}</p>
          <p className="text-sm text-gray-400 leading-relaxed mb-4">{project.description}</p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map(t => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>

        <div className="mt-2">
          <p className="text-xs font-mono text-muted uppercase tracking-wider mb-3">Key Features</p>
          <div className="grid grid-cols-2 gap-2 mb-5">
            {project.features.map(f => (
              <div key={f} className="flex items-center gap-2 text-sm text-gray-400">
                <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: project.accent }} />
                {f}
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="btn-ghost text-xs" onClick={e => e.stopPropagation()}>
              <Github size={13} />GitHub
            </a>
            <button
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg transition-colors hover:bg-white/5"
              onClick={e => { e.stopPropagation(); onProjectClick(project) }}
              style={{ color: project.accent }}
            >
              View Details <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects({ onProjectClick }) {
  const [ref, inView] = useInView()

  return (
    <section id="projects" className="py-24 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-accent tracking-widest uppercase">03 / Projects</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <h2 className="section-title text-4xl sm:text-5xl text-white mb-3">
            Featured <span className="text-accent">Work</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl">
            Production-grade AI systems built from scratch — click any project to explore the full story, architecture, and challenges.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} onProjectClick={onProjectClick} />
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }} className="mt-8 text-center">
          <a href="https://github.com/Pratiksingh07-dy" target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <Github size={15} />View All Repositories
          </a>
        </motion.div>
      </div>
    </section>
  )
}