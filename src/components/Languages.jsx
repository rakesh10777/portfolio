import { Globe } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const languages = [
  { name: 'Kannada', level: 'Native' },
  { name: 'English', level: 'Professional' },
  { name: 'Hindi', level: 'Professional' },
]

export default function Languages() {
  const ref = useScrollReveal()

  return (
    <section id="languages" className="section">
      <div className="container" ref={ref}>
        <div className="section-header reveal">
          <span className="section-label">Languages</span>
          <h2 className="section-title">Communication</h2>
          <p className="section-subtitle">
            Languages I speak and work with daily.
          </p>
        </div>
        <div className="langs-grid">
          {languages.map((lang, i) => (
            <div className={`lang-card reveal reveal-delay-${i + 1}`} key={lang.name}>
              <div className="lang-icon">
                <Globe size={22} />
              </div>
              <h3 className="lang-name">{lang.name}</h3>
              <span className="lang-level">{lang.level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
