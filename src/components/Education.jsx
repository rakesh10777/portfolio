import { MapPin, GraduationCap } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const education = [
  {
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'Appa Institute of Engineering and Technology, Sharnbasva University',
    location: 'Kalaburagi, India',
    score: 'CGPA – 7.8',
    year: '2026',
  },
  {
    degree: 'Diploma',
    institution: 'Government Polytechnic Kalaburagi (GPT)',
    location: 'Kalaburagi, India',
    score: '78%',
    year: '2023',
  },
  {
    degree: 'Class 10',
    institution: 'Morarji Desai Residential School-SC Arjunagi',
    location: 'Kalaburagi, India',
    score: '78.88%',
    year: '2018',
  },
]

export default function Education() {
  const ref = useScrollReveal()

  return (
    <section id="education" className="section">
      <div className="container" ref={ref}>
        <div className="section-header reveal">
          <span className="section-label">Education</span>
          <h2 className="section-title">Academic background</h2>
          <p className="section-subtitle">
            My educational journey in engineering and technology.
          </p>
        </div>
        <div className="education-list">
          {education.map((edu, i) => (
            <div className={`education-card reveal reveal-delay-${i + 1}`} key={edu.degree}>
              <div className="edu-icon">
                <GraduationCap size={24} />
              </div>
              <div className="edu-content">
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-institution">{edu.institution}</p>
                <div className="edu-meta">
                  <span><MapPin size={14} /> {edu.location}</span>
                  <span>{edu.score}</span>
                  <span>{edu.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
