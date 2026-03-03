const skillCategories = [
  {
    icon: '💻',
    title: 'Programming Languages',
    skills: ['Java', 'C++', 'C', 'JavaScript', 'Python (Basics)'],
  },
  {
    icon: '🎨',
    title: 'Frontend Development',
    skills: ['React.js', 'HTML5', 'CSS3', 'Responsive Design'],
  },
  {
    icon: '🗄️',
    title: 'Databases',
    skills: ['MySQL', 'SQL', 'Database Design'],
  },
  {
    icon: '🔧',
    title: 'Tools & Version Control',
    skills: ['Git', 'GitHub', 'VS Code', 'Vim'],
  },
  {
    icon: '🌐',
    title: 'Backend & APIs',
    skills: ['PHP', 'REST APIs', 'OpenAI API', 'Third-party APIs'],
  },
  {
    icon: '🧠',
    title: 'Core Concepts',
    skills: ['Data Structures', 'OOP', 'Problem Solving', 'Full-Stack Dev'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title scroll-reveal">Technical Skills</h2>
        <p className="section-subtitle scroll-reveal">
          A toolkit built through real-world projects, internships, and continuous learning.
        </p>

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <div
              className="skill-category scroll-reveal"
              key={cat.title}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="skill-cat-icon">{cat.icon}</div>
              <h3 className="skill-cat-title">{cat.title}</h3>
              <div className="skill-tags">
                {cat.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
