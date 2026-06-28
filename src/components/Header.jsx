import { useContext } from 'react'
import { NavigationContext } from '../contextes/NavigationContext.jsx'
import { liensNavigation, profil } from '../data/donneesSite.js'
import Icone from './Icone.jsx'

function Header({ auChangementTheme, theme }) {
  const themeEstClair = theme === 'clair'
  const { pageActive, definirPageActive } = useContext(NavigationContext)

  return (
    <header className="header-site">
      <nav className="header-navigation" aria-label="Navigation supérieure">
        <a className="header-marque" href="#accueil" aria-label="Retour à l'accueil">
          <span className="header-sigle">CO</span>
          <span className="header-marque-nom">{profil.nom}</span>
        </a>
        <div className="header-liens">
          {liensNavigation.map((lienNavigation) => {
            const estActif = lienNavigation.lien === `#${pageActive}`
            return (
              <a 
                key={lienNavigation.libelle} 
                href={lienNavigation.lien}
                className={estActif ? 'actif' : ''}
                onClick={(e) => {
                  e.preventDefault()
                  definirPageActive(lienNavigation.lien.replace('#', ''))
                }}
              >
                <Icone nom={lienNavigation.icone} />
                {lienNavigation.libelle}
              </a>
            )
          })}
        </div>
        <div className="header-actions">
          <button
            aria-label={themeEstClair ? 'Activer le thème sombre' : 'Activer le thème clair'}
            aria-pressed={themeEstClair}
            className="theme-button"
            onClick={auChangementTheme}
            type="button"
          >
            <Icone nom={themeEstClair ? 'lune' : 'soleil'} />
            {themeEstClair ? 'Sombre' : 'Clair'}
          </button>
          <a className="header-action" href="mailto:contact@example.com">
            <Icone nom="courriel" />
            Me contacter
          </a>
        </div>
        <div className="header-controles-mobile">
          <button
            aria-label={themeEstClair ? 'Activer le thème sombre' : 'Activer le thème clair'}
            aria-pressed={themeEstClair}
            className="theme-button theme-button-mobile"
            onClick={auChangementTheme}
            type="button"
          >
            <Icone nom={themeEstClair ? 'lune' : 'soleil'} />
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Header
