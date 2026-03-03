const achievements = [
  {
    icon: '🏆',
    title: '3rd Place — CyberTrail\'24 Hackathon',
    org: 'Livewire | Government College of Engineering, Salem',
    date: 'December 2024',
    desc: 'Competed and placed 3rd in a cybersecurity hackathon covering Steganography, Cryptography, Reverse Engineering, and Web Vulnerability challenges.',
    badge: 'Hackathon',
    color: 'rgba(251,191,36,0.1)',
    borderColor: 'rgba(251,191,36,0.3)',
  },
  {
    icon: '🚀',
    title: 'Olimayam 3.0 — Startup Shortlist',
    org: 'Startup TN Salem',
    date: 'November 2024',
    desc: 'Selected among top startups in the Olimayam 3.0 startup event organized by Startup TN, Salem — recognized for innovative thinking and entrepreneurial potential.',
    badge: 'Startup',
    color: 'rgba(99,102,241,0.1)',
    borderColor: 'rgba(99,102,241,0.3)',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements">
      <div className="container">
        <h2 className="section-title scroll-reveal">Awards & Achievements</h2>
        <p className="section-subtitle scroll-reveal">
          Recognized for technical excellence and innovative problem-solving.
        </p>

        <div className="achievements-grid">
          {achievements.map((item, i) => (
            <div
              className="achievement-card scroll-reveal"
              key={item.title}
              style={{
                transitionDelay: `${i * 0.15}s`,
                background: item.color,
                borderColor: item.borderColor,
              }}
            >
              <span className="achievement-icon">{item.icon}</span>
              <h3 className="achievement-title">{item.title}</h3>
              <p className="achievement-org">{item.org}</p>
              <p className="achievement-date">📅 {item.date}</p>
              <div
                style={{
                  display: 'inline-block',
                  padding: '0.3rem 0.9rem',
                  background: item.borderColor,
                  borderRadius: '100px',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  color: 'var(--text-primary)',
                  marginBottom: '1rem',
                }}
              >
                {item.badge}
              </div>
              <p className="achievement-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
