import { liensNavigation, profil } from '../data/donneesSite.js'
import Icone from './Icone.jsx'

function BarreNavigation({ auChangementTheme, theme }) {
  const themeEstClair = theme === 'clair'

  return (
    <header className="entete-site">
      <nav className="barre-navigation" aria-label="Navigation supérieure">
        <a className="marque" href="#accueil" aria-label="Retour à l’accueil">
          <span className="marque-sigle">CO</span>
          <span>{profil.nom}</span>
        </a>
        <div className="liens-navigation">
          {liensNavigation.map((lienNavigation) => (
            <a key={lienNavigation.libelle} href={lienNavigation.lien}>
              <Icone nom={lienNavigation.icone} />
              {lienNavigation.libelle}
            </a>
          ))}
        </div>
        <div className="actions-entete">
          <button
            aria-label={themeEstClair ? 'Activer le thème sombre' : 'Activer le thème clair'}
            aria-pressed={themeEstClair}
            className="bouton-theme"
            onClick={auChangementTheme}
            type="button"
          >
            <Icone nom={themeEstClair ? 'lune' : 'soleil'} />
            {themeEstClair ? 'Sombre' : 'Clair'}
          </button>
          <a className="action-entete" href="mailto:contact@example.com">
            <Icone nom="courriel" />
            Me contacter
          </a>
        </div>
      </nav>
    </header>
  )
}

export default BarreNavigation
