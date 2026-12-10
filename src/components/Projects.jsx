import './Projects.css'

const projects = [
  {
    name: 'Personal Portfolio Website',
    description: 'Responsive portfolio built with React.js using component-based architecture, mobile-first design, CSS animations, and GitHub Pages deployment.',
    tags: ['React.js', 'CSS Animations', 'GitHub Pages'],
  },
  {
    name: 'Task Management App',
    description: 'Full CRUD task app with LocalStorage persistence, filters for all, active, and completed tasks, priority labels, and due dates.',
    tags: ['React Hooks', 'LocalStorage', 'CRUD'],
  },
  {
    name: 'Weather Forecast App',
    description: 'Real-time weather application fetching live data from OpenWeatherMap API with dynamic themes, loading states, and error handling.',
    tags: ['API', 'Axios', 'JavaScript'],
  },
  {
    name: 'Image to Sketch Converter',
    description: 'Web app that converts uploaded images into pencil sketches using OpenCV with real-time preview and one-click download.',
    tags: ['OpenCV', 'Python', 'Preview'],
  },
  {
    name: 'Feedback Form Website',
    description: 'Responsive feedback form website with backend database storage, clean UI layout, and smooth form submission experience.',
    tags: ['Forms', 'Database', 'Responsive UI'],
  },
  {
    name: 'Service Tracker',
    description: 'A React.js based application designed to manage and track service records through a clean, user-friendly interface with reusable components and responsive design.',
    tags: ['React.js', 'Javascript', 'CSS', 'React Hooks' ],
  },
]

export default function Projects() {
  return (
    <section className="section section--alt projects" id="projects">
      <div className="sec-inner">
        <p className="sec-kicker reveal">Selected projects</p>
        <h2 className="sec-title reveal">
          Work that shows <span>practical product thinking</span>.
        </h2>
        <div className="projects__grid">
          {projects.map((project, index) => (
            <article className="projects__card glass-card hover-lift reveal" data-delay={index * 70} key={project.name}>
              <div className="projects__number">{String(index + 1).padStart(2, '0')}</div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="projects__tags">
                {project.tags.map((tag, tagIndex) => (
                  <span className={tagIndex % 2 === 0 ? 'tag' : 'tag tag--blue'} key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
