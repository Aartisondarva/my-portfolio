import './Skills.css'

const skillGroups = [
  {
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript ES6+', 'React.js'],
  },
  {
    title: 'Styling',
    items: ['Bootstrap', 'Responsive Design', 'Flexbox', 'CSS Grid'],
  },
  {
    title: 'Tools and VCS',
    items: ['Git', 'GitHub', 'VS Code', 'GitHub Pages'],
  },
  {
    title: 'Backend and Database',
    items: ['FastAPI', 'MongoDB', 'REST API Basics', 'CRUD'],
  },
  {
    title: 'Programming',
    items: ['Python Basic', 'OpenCV', 'Java Basic', '.NET Basic'],
  },
  {
    title: 'React Concepts',
    items: ['React Hooks', 'Component Architecture', 'Form Validation', 'State Management'],
  },
]

export default function Skills() {
  return (
    <section className="section section--alt skills" id="skills">
      <div className="sec-inner">
        <p className="sec-kicker reveal">Technical toolkit</p>
        <h2 className="sec-title reveal">
          Skills for building <span>clean interfaces</span>.
        </h2>
        <div className="skills__grid">
          {skillGroups.map((group, index) => (
            <article className="skills__card glass-card hover-lift reveal" data-delay={index * 70} key={group.title}>
              <h3>{group.title}</h3>
              <div className="skills__tags">
                {group.items.map((item, itemIndex) => (
                  <span className={itemIndex % 2 === 0 ? 'tag' : 'tag tag--blue'} key={item}>
                    {item}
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
