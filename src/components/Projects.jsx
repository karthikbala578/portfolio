const projects = [
  {
    number: '01',
    icon: '🗺️',
    iconBg: 'rgba(99,102,241,0.15)',
    title: 'HOPETAG',
    subtitle: 'Community Driven Reporting Platform',
    description:
      'A web platform empowering communities to report real-world concerns like homelessness, lost items, and civic issues — connecting citizens directly with NGOs and government officials.',
    features: [
      'Location tagging with interactive maps',
      'Real-time dashboard for NGOs & officials',
      'Community-driven concern reporting',
    ],
    tags: ['React', 'Maps API', 'Real-time', 'Node.js'],
  },
  {
    number: '02',
    icon: '🎬',
    iconBg: 'rgba(6,182,212,0.15)',
    title: 'STREAM-X',
    subtitle: 'Netflix-Inspired Streaming Web App',
    description:
      'A polished, responsive streaming web application inspired by Netflix. Built with React.js featuring real-time trailer previews and third-party API integration for trending content.',
    features: [
      'Real-time trailer previews',
      'Trending content via third-party APIs',
      'Fully responsive Netflix-style UI',
    ],
    tags: ['React.js', 'REST API', 'CSS3', 'Responsive'],
  },
  {
    number: '03',
    icon: '🧠',
    iconBg: 'rgba(139,92,246,0.15)',
    title: 'MEMORY GAME',
    subtitle: 'Java-Based Cognitive Challenge Game',
    description:
      'A Java-based memory game designed to test and improve recall ability. Players flip cards and complete the game in as few moves as possible, boosting cognitive performance.',
    features: [
      'Card-flip memory mechanics',
      'Minimum-move challenge scoring',
      'Focus on recall and cognition',
    ],
    tags: ['Java', 'OOP', 'Game Logic', 'UI'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title scroll-reveal">Featured Projects</h2>
        <p className="section-subtitle scroll-reveal">
          A showcase of real-world applications built with passion and purpose.
        </p>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              className="project-card scroll-reveal"
              key={project.title}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="project-header">
                <div
                  className="project-icon"
                  style={{ background: project.iconBg }}
                >
                  {project.icon}
                </div>
                <div className="project-number">{project.number}</div>
              </div>

              <div>
                <h3 className="project-title">{project.title}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  {project.subtitle}
                </p>
              </div>

              <p className="project-desc">{project.description}</p>

              <div className="project-features">
                {project.features.map((f) => (
                  <div className="project-feature" key={f}>{f}</div>
                ))}
              </div>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span className="project-tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
