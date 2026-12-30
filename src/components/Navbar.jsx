import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import LanguageToggle from './LanguageToggle'

function Navbar({ lang, onChangeLang, t }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/projects', label: t.nav.projects },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ]

  const handleCloseMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={handleCloseMenu}>
          <span className="brand-name">{t.brand.name}</span>
          <span className="brand-role">{t.brand.role}</span>
        </Link>

        <nav
          className={`navbar-links ${menuOpen ? 'is-open' : ''}`}
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={handleCloseMenu}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'is-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <LanguageToggle
            lang={lang}
            onChangeLang={onChangeLang}
            label={t.toggleLabel}
          />
          <button
            type="button"
            className="navbar-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar