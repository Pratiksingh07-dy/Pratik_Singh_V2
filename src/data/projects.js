// ═══════════════════════════════════════════════════════════════════════════
//  PROJECTS DATA  —  add as many projects as you like.
//  To add one: copy a block (from "{" to "},"), paste it at the END of the
//  list, and change the values.
//
//  status : 'ongoing' | 'completed' | 'paused'
//  icon   : 'brain' | 'train' | 'shield' | 'cpu' | 'code' | 'bot' | 'rocket'
//           | 'globe' | 'database' | 'camera' | 'mic'
//  images : list of screenshots in /public/projects/ — the FIRST one is the
//           card cover. Use [] if you have none.
//  videoUrl : YouTube EMBED link (…/embed/VIDEO_ID) or null
//  period : e.g. 'Jan 2026 – Present'  (leave '' to hide)
//  Anything optional (features, challenges, impact, longDesc) can be removed.
// ═══════════════════════════════════════════════════════════════════════════
export const projects = [
    {
        id: 1,
        title: 'QRFolio',
        subtitle: 'AI-Powered Smart Portfolio Platform with RAG-Based Recruiter Assistant',
        role: 'Full-Stack Developer & Generative AI Developer',
        status: 'ongoing',
        period: '',
        shortDesc: 'AI-powered smart portfolio with a RAG-based recruiter assistant, ATS resume analysis, semantic search and QR sharing.',
        icon: 'brain',
        accent: '#4f8ef7',
        images: ['/projects/QRFOLIO.png'],
        videoUrl: null,
        github: 'https://github.com/Pratiksingh07-dy/QRFolio',
        live: null,
        tech: ['React', 'FastAPI', 'Python', 'LangChain', 'RAG', 'ChromaDB', 'Sentence Transformers', 'MongoDB Atlas', 'Tailwind CSS'],
        features: [
            'AI Recruiter Assistant (RAG)',
            'ATS Resume Analysis',
            'Semantic Search with ChromaDB',
            'QR Code Portfolio Sharing',
            'Resume Management System',
            'JWT Authentication',
        ],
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
        status: 'ongoing',
        period: '',
        shortDesc: 'Railway incident management platform with real-time reporting, a trust-score system, RBAC and analytics dashboards.',
        icon: 'train',
        accent: '#22d3ee',
        images: ['/projects/RAILMINDAI.png'],
        videoUrl: null,
        github: 'https://github.com/Pratiksingh07-dy/RailMindAI',
        live: null,
        tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT', 'Pydantic'],
        features: [
            'Real-Time Incident Reporting',
            'Admin & Staff Dashboards',
            'Role-Based Access Control (RBAC)',
            'Trust Score System',
            'Analytics Dashboard',
            'Smart Notifications System',
        ],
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
        status: 'completed',
        period: '',
        shortDesc: 'Real-time violence detection from CCTV and webcam feeds using a CNN-LSTM (MobileNetV2 + LSTM) pipeline.',
        icon: 'shield',
        accent: '#f472b6',
        images: [],
        videoUrl: 'https://www.youtube.com/embed/m_BqCLnDM-g',
        github: 'https://github.com/Pratiksingh07-dy/Surveil-AI',
        live: null,
        tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'MobileNetV2', 'LSTM', 'NumPy'],
        features: [
            'Real-Time Violence Detection',
            'Live Webcam Monitoring',
            'CNN-LSTM Hybrid Architecture',
            'CCTV Footage Analysis',
            'Frame-by-Frame Spatial Analysis',
            'Temporal Pattern Recognition',
        ],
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
        status: 'completed',
        period: '',
        shortDesc: 'NLP platform that scores spoken interview answers — filler words, semantic relevance and structured feedback.',
        icon: 'cpu',
        accent: '#a78bfa',
        images: ['/projects/INTERVIEW.png'],
        videoUrl: null,
        github: 'https://github.com/Pratiksingh07-dy/AI-Interview-Voices',
        live: null,
        tech: ['Python', 'Machine Learning', 'NLP', 'Sentence Transformers', 'Speech Recognition'],
        features: [
            'Speech-to-Text Analysis',
            'Filler Word Detection',
            'Semantic Response Scoring',
            'Confidence Analysis',
            'Automated Structured Feedback',
            'Performance Scoring',
        ],
        longDesc: `The AI Interview Evaluator is an NLP-powered platform that gives candidates objective, data-driven feedback on their interview responses — something typically only available through expensive human coaching.

The system processes spoken audio, transcribes it, then runs multiple NLP analysis layers: filler word detection counts hesitation language that undermines confidence; semantic similarity scoring using Sentence Transformers compares the candidate's answer to ideal responses to measure relevance and depth; and a confidence analysis module flags patterns indicative of uncertainty.

The result is a structured feedback report that tells candidates exactly where they underperformed and how to improve. This project gave me practical experience with the full NLP pipeline from speech to structured insight.`,
        challenges: [
            'Accurately detecting filler words across different accents and speech patterns',
            "Designing a fair semantic similarity scoring system that doesn't penalize valid alternative answers",
            'Building an NLP evaluation pipeline that runs fast enough for real-time feedback',
        ],
        impact: 'Democratizes professional interview coaching by making NLP-powered feedback accessible to anyone preparing for technical or HR interviews.',
    },

    // ── TEMPLATE: copy this block, remove the // marks, fill it in ────────────
    // {
    //   id: 5,
    //   title: 'My New Project',
    //   subtitle: 'One line about what it is',
    //   role: 'Your role',
    //   status: 'ongoing',
    //   period: 'Jan 2026 – Present',
    //   shortDesc: 'Two short lines shown when someone hovers the card.',
    //   icon: 'rocket',
    //   accent: '#34d399',
    //   images: ['/projects/new-1.png', '/projects/new-2.png'],
    //   videoUrl: null,
    //   github: 'https://github.com/Pratiksingh07-dy/NewProject',
    //   live: null,
    //   tech: ['Python', 'FastAPI'],
    //   features: ['Feature one', 'Feature two'],
    //   longDesc: `Paragraph one.\n\nParagraph two.`,
    //   challenges: ['Challenge one'],
    //   impact: 'What difference it makes.',
    // },
]