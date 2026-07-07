import useScrollReveal from '../hooks/useScrollReveal'

export default function About() {
  const ref = useScrollReveal()

  return (
    <section id="about" className="section">
      <div className="container" ref={ref}>
        <div className="about-layout reveal">
          <div className="about-text">
            <span className="section-label">About</span>
            <h2 className="section-title">Passionate about building impactful software</h2>
            <p className="section-subtitle" style={{ marginBottom: 20 }}>
              I'm a Computer Science Engineering student with a deep passion for full-stack development.
              Proficient in Java, Spring Boot, and modern frontend technologies, I enjoy crafting
              applications that are both functional and beautifully designed.
            </p>
            <p className="section-subtitle">
              With hands-on experience from internships at KodNest Technologies and British Tech,
              I've built responsive web apps, RESTful APIs, and contributed to real-world projects.
              I believe in writing clean code, continuous learning, and solving problems that matter.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-number">2+</span>
              <span className="stat-label">Internships</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">5+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">4</span>
              <span className="stat-label">Certifications</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">3</span>
              <span className="stat-label">Languages</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
