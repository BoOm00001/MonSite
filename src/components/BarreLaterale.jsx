import { useContext } from 'react'
import { NavigationContext } from '../contextes/NavigationContext.jsx'
import { liensNavigationLaterale } from '../data/donneesSite.js'
import Icone from './Icone.jsx'

function BarreLaterale() {
  const { pageActive, definirPageActive } = useContext(NavigationContext)

  return (
    <aside className="rail-lateral" aria-label="Navigation principale du site">
      <div className="ligne-rail-lateral" aria-hidden="true" />
      <nav className="navigation-laterale">
        {liensNavigationLaterale.map((lienNavigation) => {
          const estActif = lienNavigation.lien === `#${pageActive}`
          return (
            <a
              className={`lien-navigation-laterale ${estActif ? 'actif' : ''}`}
              href={lienNavigation.lien}
              key={lienNavigation.libelle}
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
      </nav>
    </aside>
  )
}

export default BarreLaterale
