import './Skills.css';
 
const SKILL_GROUPS = [
  {
    category: 'Frontend',
    icon: '◈',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Angular'],
  },
  {
    category: 'Backend',
    icon: '◉',
    skills: ['Python', 'Django', 'Node.js', 'Express.js'],
  },
  {
    category: 'Database & Tools',
    icon: '◎',
    skills: ['MySQL', 'Git', 'GitHub', 'VS Code', 'Postman'],
  },
  {
    category: 'Core Concepts',
    icon: '◇',
    skills: ['REST APIs', 'JSON', 'Data Structures', 'Algorithms'],
  },
];
 
export default function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <p className="section-label">What I work with</p>
        <h2 className="section-title">Tech Stack</h2>
 
        <div className="skills__grid">
          {SKILL_GROUPS.map(group => (
            <div key={group.category} className="skills__card">
              <div className="skills__card-header">
                <span className="skills__icon">{group.icon}</span>
                <h3 className="skills__category">{group.category}</h3>
              </div>
              <div className="skills__badges">
                {group.skills.map(skill => (
                  <span key={skill} className="skills__badge">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}