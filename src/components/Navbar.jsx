import { navItems, profile } from '../data/siteData.js'
import Icon from './Icon.jsx'

function Navbar({ onToggleTheme, theme }) {
  const isLightTheme = theme === 'light'

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navigation supérieure">
        <a className="brand" href="#accueil" aria-label="Retour à l’accueil">
          <span className="brand-mark">CO</span>
          <span>{profile.name}</span>
        </a>
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.label} href={item.href}>
              <Icon name={item.icon} />
              {item.label}
            </a>
          ))}
        </div>
        <div className="header-actions">
          <button
            aria-label={isLightTheme ? 'Activer le thème sombre' : 'Activer le thème clair'}
            aria-pressed={isLightTheme}
            className="theme-toggle"
            onClick={onToggleTheme}
            type="button"
          >
            <Icon name={isLightTheme ? 'moon' : 'sun'} />
            {isLightTheme ? 'Sombre' : 'Clair'}
          </button>
          <a className="header-action" href="mailto:contact@example.com">
            <Icon name="mail" />
            Me contacter
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
