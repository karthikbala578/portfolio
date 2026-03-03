const education = [
  {
    icon: '🎓',
    degree: 'Bachelor of Engineering (Computer Science & Engineering)',
    institution: 'Government College of Engineering, Salem',
    meta: [
      { label: 'Location', value: 'Salem — 636011' },
      { label: 'Score', value: 'CGPA: 8.7 (Up to 7th Sem)', highlight: true },
    ],
  },
  {
    icon: '🏫',
    degree: 'Higher Secondary (12th Grade)',
    institution: 'Sri Vidhyaa Mandir Higher Secondary School, Salem',
    meta: [
      { label: 'Location', value: 'Salem — 637501' },
      { label: 'Score', value: '96% (2022)', highlight: true },
    ],
  },
]

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title scroll-reveal">Education</h2>
        <p className="section-subtitle scroll-reveal">
          Building a strong academic foundation to complement hands-on technical expertise.
        </p>

        <div className="education-timeline">
          {education.map((edu, i) => (
            <div
              className="edu-card scroll-reveal"
              key={edu.degree}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="edu-dot">{edu.icon}</div>
              <div className="edu-content">
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-institution">{edu.institution}</p>
                <div className="edu-meta">
                  {edu.meta.map((m) => (
                    <div className="edu-meta-item" key={m.label}>
                      {m.highlight ? (
                        <span className="edu-score">⭐ {m.value}</span>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                          📍 {m.value}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
