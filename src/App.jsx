import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Internship from './components/Internship'
import Achievements from './components/Achievements'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Loader from './components/Loader'
import Chatbot from './components/Chatbot'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initial loading delay
    const timer = setTimeout(() => {
      setLoading(false)
    }, 4000)

    // Scroll reveal animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (!loading) {
      document.querySelectorAll('.scroll-reveal').forEach((el) => {
        observer.observe(el)
      })
    }

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [loading])

  if (loading) return <Loader />

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Internship />
      <Achievements />
      <Education />
      <Contact />
      <Footer />
      <Chatbot />
    </div>
  )
}

export default App
