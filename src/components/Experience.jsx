import useScrollReveal from '../hooks/useScrollReveal'

const experiences = [
  {
    role: 'Java Full Stack Developer Intern',
    company: 'KodNest Technologies',
    period: 'Feb 2026 – Present',
    points: [
      'Trained in Java Full Stack (HTML, CSS, JavaScript, Core Java, JDBC, Servlets, SQL)',
      'Built responsive web applications and integrated frontend with backend',
      'Practiced DSA and worked on real-world mini-projects',
    ],
  },
  {
    role: 'Java Developer Intern',
    company: 'British Tech',
    period: '5 Months',
    points: [
      'Developed applications using Core Java and OOP concepts',
      'Worked with JDBC and SQL for database operations',
      'Contributed to small projects and debugging tasks',
    ],
  },
]

export default function Experience() {
  const ref = useScrollReveal()

  return (
    <section id="experience" className="section" style={{ background: 'var(--surface)' }}>
      <div className="container" ref={ref}>
        <div className="section-header reveal">
          <span className="section-label">Experience</span>
          <h2 className="section-title">Where I've worked</h2>
          <p className="section-subtitle">
            Hands-on experience in software development and engineering.
          </p>
        </div>
        <div className="experience-list">
          {experiences.map((exp, i) => (
            <div className={`experience-card reveal reveal-delay-${i + 1}`} key={exp.role}>
              <div className="exp-meta">
                <span className="exp-period">{exp.period}</span>
              </div>
              <div className="exp-content">
                <h3 className="exp-role">{exp.role}</h3>
                <p className="exp-company">{exp.company}</p>
                <ul className="exp-points">
                  {exp.points.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
