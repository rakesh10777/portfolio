import { useState, useEffect } from 'react'
import { ArrowDown, FileText, Mail, Download } from 'lucide-react'

const words = ['web applications', 'REST APIs', 'full-stack solutions']
const TYPING_SPEED = 80
const DELETING_SPEED = 40
const PAUSE = 2000

function useTypingAnimation() {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex]
    let timeout

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), PAUSE)
    } else if (isDeleting && text === '') {
      setIsDeleting(false)
      setWordIndex((i) => (i + 1) % words.length)
    } else {
      timeout = setTimeout(
        () => {
          setText(isDeleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1))
        },
        isDeleting ? DELETING_SPEED : TYPING_SPEED
      )
    }

    return () => clearTimeout(timeout)
  }, [text, wordIndex, isDeleting])

  return text
}

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)
import useScrollReveal from '../hooks/useScrollReveal'

export default function Hero() {
  const ref = useScrollReveal()
  const typedText = useTypingAnimation()

  return (
    <section id="hero" className="hero">
      <div className="container hero-inner">
        <div className="hero-visual reveal visible">
          <div className="hero-image-wrapper">
            <div className="hero-image">
              <img src="/profile.png" alt="Rakesh Pawar" className="hero-photo" />
            </div>
            <div className="hero-ring"></div>
          </div>
        </div>
        <div className="hero-content" ref={ref}>
          <p className="hero-greeting reveal visible">Hi, I'm</p>
          <h1 className="hero-title reveal visible">Rakesh Pawar</h1>
          <p className="hero-tagline reveal visible">
            Java Full Stack Developer
          </p>
          <p className="hero-typing reveal visible">
            I build <span className="typed-text">{typedText}</span><span className="cursor">|</span>
          </p>
          <p className="hero-desc reveal visible">
            Crafting clean, scalable web applications with Java, Spring Boot, and modern frontend technologies. Currently building at KodNest Technologies.
          </p>
          <div className="hero-buttons reveal visible">
            <a href="#contact" className="btn btn-primary">
              <Mail size={16} /> Get in Touch
            </a>
            <a href="#projects" className="btn btn-outline">
              <FileText size={16} /> View Projects
            </a>
            <a href="/resume.pdf" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              <Download size={16} /> Resume
            </a>
          </div>
          <div className="hero-socials reveal visible">
            <a href="https://github.com/rakesh10777" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href="https://www.linkedin.com/in/rakesh-pawar107" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="mailto:rakesh107pawar@gmail.com" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
      <a href="#about" className="scroll-indicator" aria-label="Scroll to about">
        <ArrowDown size={18} />
      </a>
    </section>
  )
}
