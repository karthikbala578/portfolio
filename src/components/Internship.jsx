export default function Internship() {
  return (
    <section id="internship" className="section">
      <div className="container">
        <h2 className="section-title scroll-reveal">Work Experience</h2>
        <p className="section-subtitle scroll-reveal">
          Hands-on industry experience building production-grade AI-powered tools.
        </p>

        <div className="internship-wrapper">
          <div className="internship-card scroll-reveal">
            <div className="internship-header">
              <div>
                <div className="internship-role">Software Developer Intern</div>
                <div className="internship-company">ERMSandbox</div>
              </div>
              <div className="internship-period">Jan 2026 – Present</div>
            </div>

            <div className="internship-project">
              <div className="internship-project-name">
                🤖 ByteGuess — AI-Powered Web Wizard
              </div>
              <p className="internship-project-desc">
                Designed and developed <strong>ByteGuess</strong>, an AI-powered web application 
                that automatically generates randomized, interactive learning card games. 
                The system converts user inputs into rich game scenarios complete with 
                interactive cards and scoring options — making learning engaging and effective.
              </p>
              <div className="internship-tech">
                {['PHP', 'SQL', 'OpenAI API', 'JavaScript', 'HTML/CSS', 'REST APIs'].map((tech) => (
                  <span className="tech-tag" key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                'Built AI-powered backend using OpenAI API to auto-generate game content',
                'Designed dynamic card generation system from custom user inputs',
                'Implemented randomized game scenarios, interactive cards & scoring options',
                'Developed full backend in PHP with SQL database integration',
              ].map((item) => (
                <div className="project-feature" key={item}
                  style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
