import useScrollReveal from '../hooks/useScrollReveal'

const skillGroups = [
  {
    title: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'Backend',
    items: ['Java', 'Spring Boot', 'REST API'],
  },
  {
    title: 'Database',
    items: ['MySQL'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Eclipse'],
  },
]

export default function Skills() {
  const ref = useScrollReveal()

  return (
    <section id="skills" className="section" style={{ background: 'var(--surface)' }}>
      <div className="container" ref={ref}>
        <div className="section-header reveal">
          <span className="section-label">Skills</span>
          <h2 className="section-title">Technologies I work with</h2>
          <p className="section-subtitle">
            A curated set of tools and technologies I use to build modern, scalable applications.
          </p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <div
              className={`skill-card reveal reveal-delay-${i + 1}`}
              key={group.title}
            >
              <h3 className="skill-category">{group.title}</h3>
              <ul className="skill-list">
                {group.items.map(item => (
                  <li key={item} className="skill-item">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
