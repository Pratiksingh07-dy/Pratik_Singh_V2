import { useState, useEffect, createContext, useContext } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Internship from './components/Internship'
import Journey from './components/Journey'
import Education from './components/Education'
import CurrentWork from './components/CurrentWork'
import Achievements from './components/Achievements'
import Certificates from './components/Certificates'
import Leadership from './components/Leadership'
import BuildWithMe from './components/BuildWithMe'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import FloatingContact from './components/FloatingContact'
import Loader from './components/Loader'
import GridBackground from './components/GridBackground'
import ProjectDetail from './components/ProjectDetail'
import CursorGlow from './components/CursorGlow'
import ResumeModal from './components/ResumeModal'
import AiChat from './components/AiChat'
import LeetCode from './components/LeetCode'

export const ThemeContext = createContext({ dark: true, toggle: () => { } })
export const useTheme = () => useContext(ThemeContext)

export default function App() {
  const [loading, setLoading] = useState(true)
  const [dark, setDark] = useState(true)
  const [activeProject, setActiveProject] = useState(null)
  const [resumeOpen, setResumeOpen] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('light-mode', !dark)
  }, [dark])

  if (loading) return <Loader />

  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark(d => !d), openResume: () => setResumeOpen(true) }}>
      <div className={`relative min-h-screen noise-bg ${dark ? 'bg-void' : 'bg-light-bg'}`}>
        <CursorGlow />
        <GridBackground />
        <Navbar />
        {activeProject && (
          <ProjectDetail project={activeProject} onClose={() => setActiveProject(null)} />
        )}
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects onProjectClick={setActiveProject} />
          <Internship />
          <Journey />
          <Education />
          <CurrentWork />
          <Achievements />
          <Certificates />
          <LeetCode />
          <Leadership />
          <BuildWithMe />
          <ContactForm />
        </main>
        <Footer />
        <ScrollToTop />
        <AiChat />
        <FloatingContact />
      </div>
    </ThemeContext.Provider>
  )
}