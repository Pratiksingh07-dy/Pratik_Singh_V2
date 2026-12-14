// ═══════════════════════════════════════════════════════════════════════════
//  CERTIFICATES DATA — add as many as you like.
//  To add one: copy a block, paste at the END, change values, and put the
//  image in /public/certs/ (then write the EXACT file name in `image`).
//
//  type : 'course' | 'event'   (event = hackathon, webinar, quiz, competition)
//  verifyUrl : link to verify the credential, or null
// ═══════════════════════════════════════════════════════════════════════════
export const certificates = [
    {
        id: 'gfg-genai',
        title: 'Generative AI and ChatGPT – Self Paced',
        issuer: 'GeeksforGeeks', issuerShort: 'GFG', year: '2024', type: 'course', color: '#4ade80',
        image: '/certs/GenAI_GFG.jpg', verifyUrl: null,
        skills: ['Generative AI', 'Prompt Engineering', 'Transformer Models', 'AI Model Development', 'Machine Learning'],
        desc: 'Gained strong foundation in Generative AI concepts, Prompt Engineering, Transformer Models, and practical ChatGPT applications. Built skills to develop and integrate AI-powered solutions.',
    },
    {
        id: 'cisco-python',
        title: 'Python Essentials 1',
        issuer: 'Cisco Networking Academy & OpenEDG Python Institute', issuerShort: 'Cisco', year: '2024', type: 'course', color: '#4f8ef7',
        image: '/certs/PythonEssentials1_Cisco.jpg', verifyUrl: null,
        skills: ['Python', 'Control Flow', 'Functions', 'Data Structures', 'Exception Handling', 'Algorithms'],
        desc: '30-hour certification covering Python fundamentals, control flow, functions, data structures, exception handling, and algorithmic problem-solving best practices.',
    },
    {
        id: 'ibm-genai',
        title: 'Getting Started with Generative AI',
        issuer: 'IBM SkillsBuild', issuerShort: 'IBM', year: '2024', type: 'course', color: '#a78bfa',
        image: '/certs/GenAI_IBM.png', verifyUrl: null,
        skills: ['LLMs', 'AI Ethics', 'Prompt Engineering', 'IBM Granite', 'Responsible AI', 'AI Risk Management'],
        desc: 'Earned IBM credential demonstrating knowledge of Generative AI, LLMs, AI ethics, prompt engineering, and AI risk management. Includes hands-on exposure to IBM Granite and AI Risk Atlas.',
    },
    {
        id: 'udemy-python',
        title: 'Python Complete Course for Beginners',
        issuer: 'Udemy', issuerShort: 'Udemy', year: '2023', type: 'course', color: '#fb923c',
        image: '/certs/python_udemy.jpg', verifyUrl: null,
        skills: ['Python', 'OOP', 'Inheritance', 'Exception Handling', 'File Operations', 'Data Types'],
        desc: 'Comprehensive Python course covering variables, data types, object-oriented programming, inheritance, exception handling, file operations, and core programming concepts.',
    },
    {
        id: 'isro-hackathon',
        title: 'Bharatiya Antariksh Hackathon 2026',
        issuer: 'ISRO / Hack2Skill', issuerShort: 'ISRO', year: '2026', type: 'event', color: '#f472b6',
        image: '/certs/isro-hackathon.png.jpg', verifyUrl: null,
        skills: ['Problem Solving', 'Innovation', 'Analytical Thinking', 'Space Technology', 'Ideation'],
        desc: 'Participated in the Bharatiya Antariksh Hackathon 2026 presented by ISRO and Hack2Skill, working on real-world space and technology challenges. Successfully submitted an innovative idea, strengthening problem-solving, analytical thinking, and technology-driven innovation skills.',
    },
    {
        id: 'qkd-webinar',
        title: 'Secure Long-Distance Communication Using Quantum Key Distribution',
        issuer: 'D.Y. Patil RAIT / RAIT ACM', issuerShort: 'ACM', year: '2024', type: 'event', color: '#22d3ee',
        image: '/certs/qkd-webinar.png.jpg', verifyUrl: null,
        skills: ['Quantum Computing', 'Cryptography', 'QKD', 'Cybersecurity', 'Information Security'],
        desc: 'Attended an international webinar on Quantum Key Distribution organized by RAIT IT Department in collaboration with RAIT ACM. Gained exposure to quantum-based secure communication principles and how QKD applies quantum mechanics to information security challenges.',
    },
    {
        id: 'gemini-quizoff',
        title: 'Google Gemini QuizOff 2026 – 100K Special Certificate',
        issuer: 'CampusCrew', issuerShort: 'CC', year: '2026', type: 'event', color: '#4ade80',
        image: '/certs/gemini-quizoff.png', verifyUrl: null,
        skills: ['Generative AI', 'Google Gemini', 'AI Concepts', 'Competitive Learning'],
        desc: "Participated in CampusCrew's Google Gemini QuizOff 2026, an AI-focused competitive learning experience testing knowledge of Google Gemini and artificial intelligence. Engaged with current developments in generative AI while strengthening critical thinking under time-bound conditions.",
    },
    {
        id: 'nptel-hci',
        title: 'User-Centric Computing for Human-Computer Interaction',
        issuer: 'NPTEL / IIT Guwahati', issuerShort: 'NPTEL', year: '2024', type: 'course', color: '#a78bfa',
        image: '/certs/nptel-hci.png.jpg', verifyUrl: null,
        skills: ['HCI', 'Usability', 'UX Design', 'Human-Centered Design', 'Interactive Systems'],
        desc: 'Completed 8-week NPTEL course on Human-Computer Interaction from IIT Guwahati with 63% consolidated score and Elite certification. Developed understanding of usability, human-centered design principles, and how user needs should guide interactive system development.',
    },
    {
        id: 'ibm-python-ds',
        title: 'Python Basics for Data Science',
        issuer: 'IBM / edX', issuerShort: 'IBM', year: '2024', type: 'course', color: '#fb923c',
        image: '/certs/ibm-python-ds.png.jpg', verifyUrl: null,
        skills: ['Python', 'Data Science', 'NumPy', 'Pandas', 'Data Analysis', 'Machine Learning'],
        desc: "Completed IBM's Python Basics for Data Science course on edX, strengthening Python programming fundamentals with a focus on data science workflows. Built a solid foundation for applying Python to data analysis, AI, and machine learning pipelines.",
    },
    {
        id: 'nptel-softskills',
        title: 'Soft Skill Development',
        issuer: 'NPTEL / IIT Kharagpur', issuerShort: 'NPTEL', year: '2024', type: 'course', color: '#f59e0b',
        image: '/certs/nptel-softskills.png.jpg', verifyUrl: null,
        skills: ['Communication', 'Professional Skills', 'Interpersonal Skills', 'Workplace Readiness'],
        desc: 'Completed 8-week NPTEL Soft Skill Development course from IIT Kharagpur with 72% consolidated score, achieving Top 5% distinction among certified candidates. Focused on professional communication, interpersonal skills, and workplace readiness to complement technical engineering expertise.',
    },
    {
        id: 'kaggle-agents',
        title: '5-Day AI Agents: Intensive Vibe Coding Course',
        issuer: 'Kaggle × Google', issuerShort: 'Kaggle', year: '2025', type: 'course', color: '#4f8ef7',
        image: '/certs/kaggle-ai-agents.png.png', verifyUrl: null,
        skills: ['AI Agents', 'LLMs', 'Vibe Coding', 'Generative AI', 'Agent Workflows'],
        desc: "Completed Kaggle's intensive AI Agents course in collaboration with Google, gaining hands-on exposure to agent-based AI development and AI-assisted coding workflows. Explored how AI agents can support development tasks and how generative AI is evolving beyond simple Q&A into practical agentic systems.",
    },
    {
        id: 'quizoff-2026',
        title: "QuizOff 2026: India's Biggest AI Quiz",
        issuer: 'CampusCrew × Unstop', issuerShort: 'CC', year: '2026', type: 'event', color: '#34d399',
        image: '/certs/quizoff-2026.png.jpg', verifyUrl: null,
        skills: ['Artificial Intelligence', 'AI Concepts', 'Competitive Knowledge', 'Machine Learning'],
        desc: "Participated in QuizOff 2026, India's Biggest AI Quiz organized by CampusCrew on Unstop. Tested and applied AI knowledge in a large-scale competitive environment, reinforcing technical understanding of artificial intelligence concepts and strengthening a continuous-learning mindset.",
    },
]