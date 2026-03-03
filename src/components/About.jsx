export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-content scroll-reveal">
          <p className="about-label">About Me</p>
          <h2 className="about-title">
            Building the Web,<br />
            <span>One Line at a Time</span>
          </h2>
          <p className="about-text">
            I'm a motivated Software Developer and CSE student at Government College of Engineering, 
            Salem, with a strong interest in building dynamic, real-time web applications 
            and improving backend performance.
          </p>
          <p className="about-text">
            I'm passionate about full-stack development, creating impactful projects that solve 
            real-world problems—from community-driven reporting platforms to AI-powered learning tools. 
            I thrive at the intersection of clean code and compelling user experiences.
          </p>
          <div className="about-highlights">
            {[
              'Full-stack web development with React & Java',
              'Real-time dashboards and interactive maps',
              'AI-powered web applications & API integrations',
              'Community-driven platforms for social impact',
            ].map((item) => (
              <div className="highlight-item" key={item}>
                <div className="highlight-dot" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-cards scroll-reveal" style={{ animationDelay: '0.2s' }}>
          {[
            { icon: '🎓', label: 'Education', value: 'B.E. CSE — GCE Salem' },
            { icon: '📊', label: 'CGPA', value: '8.7 / 10 (7th Sem)' },
            { icon: '📧', label: 'Email', value: 'karthikbala578@gmail.com' },
            { icon: '📍', label: 'Location', value: 'Salem, Tamil Nadu, India' },
            { icon: '💼', label: 'Status', value: 'Open to Internships & Roles' },
          ].map((item) => (
            <div className="info-card" key={item.label}>
              <div className="info-icon">{item.icon}</div>
              <div className="info-text">
                <p>{item.label}</p>
                <p>{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
