import { useEffect } from 'react'
import CursorGlow from './components/CursorGlow'
import ParticleCanvas from './components/ParticleCanvas'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import SoftSkills from './components/SoftSkills'
import Contact from './components/Contact'

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0
            entry.target.style.transitionDelay = `${delay}ms`
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <CursorGlow />
      <ParticleCanvas />
      <Navbar />
      <Hero />
      <div className="divider" />
      <Skills />
      <div className="divider" />
      <Experience />
      <div className="divider" />
      <Projects />
      <div className="divider" />
      <Education />
      <div className="divider" />
      <SoftSkills />
      <div className="divider" />
      <Contact />
      <footer className="portfolio-footer">
        Designed and developed by <span>Aarti Sondarva</span> - React.js Developer - Gujarat, India
      </footer>
    </main>
  )
}
