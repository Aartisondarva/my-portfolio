import './Experience.css'

const roles = [
  {
    title: 'React Developer Intern',
    company: 'TechNishal',
    location: 'Ahmedabad',
    period: 'Feb 2026 - Jun 2026',
    points: [
      'Built dynamic and interactive web applications using React.js and modern JavaScript.',
      'Developed reusable React components and managed application state with React Hooks.',
      'Collaborated with the development team on real-world client projects and feature delivery.',
      'Implemented responsive UI designs with clean, maintainable code structure.',
    ],
  },
  {
    title: '.NET Developer Intern',
    company: 'Sky Productivity Pvt Ltd',
    location: 'Ahmedabad',
    period: 'Sep 2025 - Dec 2025',
    points: [
      'Completed a company live project in .NET development as B.Tech industrial training.',
      'Contributed from analysis through development and delivery.',
      'Gained practical exposure to enterprise-level .NET application development workflow.',
    ],
  },
  {
    title: 'Web Developer Intern',
    company: 'Grass IT Solutions',
    location: 'Ahmedabad',
    period: 'Jun 2025 - Aug 2025',
    points: [
      'Designed and developed responsive web pages using HTML5, CSS3, and JavaScript.',
      'Implemented interactive UI components to improve user engagement and experience.',
      'Collaborated with cross-functional team members to deliver tasks on schedule.',
    ],
  },
  {
    title: 'Web Developer Intern',
    company: 'TechNishal',
    location: 'Ahmedabad',
    period: 'May 2024 - Jun 2024',
    points: [
      'Designed an interactive user interface for a business card creation tool.',
      'Implemented dynamic form handling, real-time input validation, and error handling.',
      'Built a responsive layout using CSS3 and Bootstrap with reusable React components.',
    ],
  },
]

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="sec-inner">
        <p className="sec-kicker reveal">Work experience</p>
        <h2 className="sec-title reveal">
          Practical training across <span>React and web development</span>.
        </h2>
        <div className="experience__timeline">
          {roles.map((role, index) => (
            <article className="experience__item reveal" data-delay={index * 80} key={`${role.company}-${role.period}`}>
              <div className="experience__marker" aria-hidden="true" />
              <div className="experience__card glass-card hover-lift">
                <div className="experience__topline">
                  <div>
                    <h3>{role.title}</h3>
                    <p>
                      {role.company} - {role.location}
                    </p>
                  </div>
                  <span>{role.period}</span>
                </div>
                <ul>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
