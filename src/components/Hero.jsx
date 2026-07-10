import './Hero.css'

const highlights = [
  'React.js',
  'JavaScript ES6+',
  'Responsive UI',
  'GitHub Pages',
]

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-section__halo" aria-hidden="true" />
      <div className="hero-section__content">
        <div className="hero-section__copy reveal">
          <p className="hero-section__eyebrow">React.js Developer</p>
          <h1>
            Aarti Sondarva builds responsive, interactive web experiences.
          </h1>
          <p className="hero-section__summary">
            Motivated frontend developer with hands-on experience in React.js, JavaScript, HTML, CSS, component-based
            architecture, React Hooks, responsive design, and translating UI ideas into clean production-ready code.
          </p>
          <div className="hero-section__actions">
            <a className="btn-primary" href="#projects">
              View Projects
            </a>
            <a className="btn-outline" href="#contact">
              Contact Me
            </a>
          </div>
        </div>

        <aside className="hero-card glass-card reveal" data-delay="140" aria-label="Profile summary">
          <div className="hero-card__avatar">AS</div>
          <div>
            <p className="hero-card__name">Aarti Sondarva</p>
            <p className="hero-card__role">Frontend Developer</p>
          </div>
          <div className="hero-card__meta">
            <span>Amreli, Gujarat</span>
            <span>Available for React roles</span>
          </div>
          <div className="hero-card__tags">
            {highlights.map((item, index) => (
              <span className={index % 2 === 0 ? 'tag' : 'tag tag--blue'} key={item}>
                {item}
              </span>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}
