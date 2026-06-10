import './Projects.css';
 
const PROJECTS = [
  {
    title: 'To-Do List Application',
    subtitle: 'Full-Stack CRUD',
    description:
      'A comprehensive task management web app with a robust full-stack architecture. Features secure REST APIs built with Node.js & Express.js handling all CRUD operations, paired with a responsive React.js frontend.',
    tags: ['React.js', 'Node.js', 'Express.js', 'REST API'],
    liveUrl: null,
    githubUrl: 'https://github.com/yogeshg29',
    type: 'github',
  },
  {
    title: 'Expense Tracker',
    subtitle: 'Finance Management',
    description:
      'A dynamic web application to track and manage real-time daily income and personal expenses. Uses advanced local state management via React Hooks for a fast, responsive user experience.',
    tags: ['React.js', 'React Hooks', 'JavaScript', 'CSS'],
    liveUrl: 'https://expense-tracker-beryl-zeta.vercel.app/',   // replace with real link
    githubUrl: null,
    type: 'live',
  },
  {
    title: 'Interactive Dice Game',
    subtitle: 'Browser Game',
    description:
      'An interactive gaming interface engineered with React.js, using pseudo-random number generation for gameplay mechanics and optimized state management for real-time score tracking.',
    tags: ['React.js', 'State Management', 'JavaScript'],
    liveUrl: 'https://dice-game-application.vercel.app/',   // replace with real link
    githubUrl: null,
    type: 'live',
  },
];
 
export default function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <p className="section-label">Things I've built</p>
        <h2 className="section-title">Projects</h2>
 
        <div className="projects__grid">
          {PROJECTS.map(project => (
            <article key={project.title} className="project-card">
              <div className="project-card__header">
                <div>
                  <span className="project-card__subtitle">{project.subtitle}</span>
                  <h3 className="project-card__title">{project.title}</h3>
                </div>
                <FolderIcon />
              </div>
 
              <p className="project-card__desc">{project.description}</p>
 
              <div className="project-card__tags">
                {project.tags.map(tag => (
                  <span key={tag} className="project-card__tag">{tag}</span>
                ))}
              </div>
 
              <div className="project-card__actions">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary project-card__btn"
                  >
                    <ExternalLinkIcon /> Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline project-card__btn"
                  >
                    <GitHubSmallIcon /> View Code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
 
function FolderIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>
    </svg>
  );
}
 
function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
      <polyline points="15,3 21,3 21,9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}
 
function GitHubSmallIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
}