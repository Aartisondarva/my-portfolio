import './Education.css'

const coursework = [
  'Data Structures',
  'Web Technologies',
  'Object-Oriented Programming',
  'Database Management',
  'Software Engineering',
]

export default function Education() {
  return (
    <section className="section education" id="education">
      <div className="sec-inner education__layout">
        <div>
          <p className="sec-kicker reveal">Education</p>
          <h2 className="sec-title reveal">
            B.Tech in <span>Information Technology</span>.
          </h2>
          <p className="section-copy reveal">
            Recent Information Technology graduate with practical frontend development training and coursework that
            supports strong fundamentals in web application development.
          </p>
        </div>
        <article className="education__card glass-card hover-lift reveal" data-delay="120">
          <p className="education__period">2022 - 2026 Expected</p>
          <h3>Indrashil University</h3>
          <p>Information Technology - Mehsana, Gujarat</p>
          <div className="education__coursework">
            {coursework.map((item, index) => (
              <span className={index % 2 === 0 ? 'tag' : 'tag tag--blue'} key={item}>
                {item}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}
