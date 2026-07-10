import './Navbar.css'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar__brand" href="#home" aria-label="Aarti Sondarva home">
        AS
      </a>
      <nav className="navbar__links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="navbar__cta" href="#contact">
        Hire Me
      </a>
    </header>
  )
}
