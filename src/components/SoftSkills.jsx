import './SoftSkills.css'

const softSkills = [
  'Time Management',
  'Team Collaboration',
  'Problem Solving',
  'Quick Learner',
  'Attention to Detail',
  'Communication',
]

const languages = ['Gujarati Native', 'Hindi Fluent', 'English Professional Working Proficiency']

export default function SoftSkills() {
  return (
    <section className="section section--alt soft-skills" id="soft-skills">
      <div className="sec-inner">
        <p className="sec-kicker reveal">Beyond code</p>
        <h2 className="sec-title reveal">
          Reliable collaboration with <span>clear communication</span>.
        </h2>
        <div className="soft-skills__grid">
          <article className="soft-skills__card glass-card hover-lift reveal">
            <h3>Soft Skills</h3>
            <div className="soft-skills__chips">
              {softSkills.map((skill, index) => (
                <span className={index % 2 === 0 ? 'tag' : 'tag tag--blue'} key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
          <article className="soft-skills__card glass-card hover-lift reveal" data-delay="100">
            <h3>Languages Known</h3>
            <div className="soft-skills__languages">
              {languages.map((language) => (
                <p key={language}>{language}</p>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
