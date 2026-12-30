import { Link } from 'react-router-dom'
import LanguageToggle from './LanguageToggle'

function Footer({ lang, onChangeLang, t }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-name">{t.brand.name}</p>
          <p className="footer-role">{t.brand.role}</p>
          <p className="footer-copy">{t.footer.copyright}</p>
        </div>

        <div className="footer-right">
          <nav className="footer-nav" aria-label={t.footer.navLabel}>
            <Link to="/">{t.nav.home}</Link>
            <Link to="/projects">{t.nav.projects}</Link>
            <Link to="/about">{t.nav.about}</Link>
            <Link to="/contact">{t.nav.contact}</Link>
          </nav>
          <LanguageToggle
            lang={lang}
            onChangeLang={onChangeLang}
            label={t.toggleLabel}
          />
        </div>
      </div>
    </footer>
  )
}

export default Footer