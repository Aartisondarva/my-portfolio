import './Contact.css'

const contacts = [
  { label: 'Email', value: 'aartisondarva3@gmail.com', href: 'mailto:aartisondarva3@gmail.com' },
  { label: 'Phone', value: '+91 63563 25658', href: 'tel:+916356325658' },
  { label: 'Location', value: 'Amreli, Gujarat', href: 'https://www.google.com/maps/search/Amreli,+Gujarat' },
]

const links = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/aarti-sondarva-854330290' },
  { label: 'GitHub', href: 'https://github.com/Aartisondarva' },
  { label: 'Portfolio', href: '#home' },
]

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="sec-inner contact__layout">
        <div className="contact__copy reveal">
          <p className="sec-kicker">Contact</p>
          <h2 className="sec-title">
            Let us build a <span>React experience</span> together.
          </h2>
          <p className="section-copy">
            I am open to frontend and React.js developer opportunities where I can build responsive interfaces,
            reusable components, and smooth user experiences.
          </p>
        </div>

        <div className="contact__panel glass-card reveal" data-delay="120">
          <div className="contact__items">
            {contacts.map((item) => (
              <a className="contact__item" href={item.href} key={item.label} target={item.label === 'Location' ? '_blank' : undefined} rel={item.label === 'Location' ? 'noreferrer' : undefined}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </a>
            ))}
          </div>

          <div className="contact__links">
            {links.map((link) => (
              <a className="btn-outline" href={link.href} key={link.label} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noreferrer' : undefined}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
