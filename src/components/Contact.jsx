import { useState, useRef } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'
import emailjs from '@emailjs/browser'
import useScrollReveal from '../hooks/useScrollReveal'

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

const SERVICE_ID = 'service_ihj7ft3'
const TEMPLATE_ID = 'template_74mq6dn'
const PUBLIC_KEY = 'cLJx1SCHONY5g_7Ku'

export default function Contact() {
  const ref = useScrollReveal()
  const formRef = useRef()
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      })
      setStatus('success')
      formRef.current.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container" ref={ref}>
        <div className="contact-layout">
          <div className="contact-info reveal">
            <span className="section-label">Contact</span>
            <h2 className="section-title">Let's work together</h2>
            <p className="section-subtitle">
              I'm currently looking for new opportunities. Whether you have a project in mind
              or just want to say hello, feel free to reach out.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <Mail size={18} />
                <a href="mailto:rakesh107pawar@gmail.com">rakesh107pawar@gmail.com</a>
              </div>
              <div className="contact-item">
                <Phone size={18} />
                <span>+91 7676970184</span>
              </div>
              <div className="contact-item">
                <MapPin size={18} />
                <span>Bangalore, Karnataka, India</span>
              </div>
            </div>
            <div className="contact-socials">
              <a href="https://github.com/rakesh10777" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GitHubIcon />
              </a>
              <a href="https://www.linkedin.com/in/rakesh-pawar107" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedInIcon />
      </a>
            </div>
          </div>
          <form ref={formRef} onSubmit={handleSubmit} className="contact-form reveal reveal-delay-2">
            <div className="form-row">
              <input type="text" name="from_name" placeholder="Your Name" className="form-input" required />
              <input type="email" name="from_email" placeholder="Your Email" className="form-input" required />
            </div>
            <input type="text" name="subject" placeholder="Subject" className="form-input" required />
            <textarea name="message" placeholder="Your Message" className="form-input form-textarea" rows={5} required></textarea>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ alignSelf: 'flex-start' }}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? (
                <>Sending...</>
              ) : (
                <><Send size={16} /> Send Message</>
              )}
            </button>
            {status === 'success' && (
              <div className="form-status success">
                <CheckCircle size={16} /> Message sent successfully!
              </div>
            )}
            {status === 'error' && (
              <div className="form-status error">
                <AlertCircle size={16} /> Something went wrong. Please try again.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
