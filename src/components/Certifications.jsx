import { Award } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const certifications = [
  {
    title: 'Java Programming Certification',
    issuer: 'Core Java and OOP Concepts',
  },
  {
    title: 'Java Full Stack Development Training',
    issuer: 'KodNest Technologies',
  },
  {
    title: 'AWS Cloud Certification',
    issuer: 'Lightweight AWS Cloud Solution for VM',
  },
  {
    title: 'Internship Certification (Java Developer)',
    issuer: 'British Tech',
  },
]

export default function Certifications() {
  const ref = useScrollReveal()

  return (
    <section id="certifications" className="section" style={{ background: 'var(--surface)' }}>
      <div className="container" ref={ref}>
        <div className="section-header reveal">
          <span className="section-label">Certifications</span>
          <h2 className="section-title">Credentials & certifications</h2>
          <p className="section-subtitle">
            Professional certifications that validate my expertise.
          </p>
        </div>
        <div className="certs-grid">
          {certifications.map((cert, i) => (
            <div className={`cert-card reveal reveal-delay-${i + 1}`} key={cert.title}>
              <div className="cert-icon">
                <Award size={20} />
              </div>
              <div className="cert-body">
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
