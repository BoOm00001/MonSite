import { liensNavigationLaterale } from '../data/donneesSite.js'
import Icone from './Icone.jsx'

function BarreLaterale({ auChoixNavigation }) {
  return (
    <aside className="rail-lateral" aria-label="Navigation principale du site">
      <div className="ligne-rail-lateral" aria-hidden="true" />
      <nav className="navigation-laterale">
        {liensNavigationLaterale.map((lienNavigation) => (
          <a
            className="lien-navigation-laterale"
            href={lienNavigation.lien}
            key={lienNavigation.libelle}
            onClick={(evenement) => auChoixNavigation?.(lienNavigation, evenement)}
          >
            <Icone nom={lienNavigation.icone} />
            {lienNavigation.libelle}
          </a>
        ))}
      </nav>
    </aside>
  )
}

export default BarreLaterale
