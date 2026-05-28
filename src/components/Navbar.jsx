import { useState, useEffect } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => { if (window.innerWidth > 768) setMenuOpen(false) }
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const links = [
    { label: 'Inicio', href: '#home' },
    { label: 'Fotografía', href: '#photography' },
    { label: 'Cine', href: '#cine' },
    { label: 'Contacto', href: '#contact' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} aria-label="Principal">
      <div className="navbar__inner">
        <a href="#home" className="navbar__brand" onClick={() => setMenuOpen(false)}>
          Felipe Paladini
        </a>
        <div className="navbar__links" role="list">
          {links.map((l) => (
            <a key={l.href} href={l.href} role="listitem">
              {l.label}
            </a>
          ))}
        </div>
        <button
          className={`navbar__burger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="navbar-mobile-menu"
          type="button"
        >
          <span /><span /><span />
        </button>
      </div>

      <div
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}
        id="navbar-mobile-menu"
        aria-hidden={menuOpen ? undefined : true}
      >
        {links.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? undefined : -1}
            style={{ '--item-i': i }}
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
