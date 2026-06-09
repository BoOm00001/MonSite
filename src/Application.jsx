import { useState } from 'react'
import BarreLaterale from './components/BarreLaterale.jsx'
import BarreNavigation from './components/BarreNavigation.jsx'
import SectionAccueil from './components/SectionAccueil.jsx'

function Application() {
  const [themeActuel, definirThemeActuel] = useState('sombre')

  const basculerTheme = () => {
    definirThemeActuel((themeCourant) => (themeCourant === 'sombre' ? 'clair' : 'sombre'))
  }

  return (
    <div className="coquille-application" data-theme={themeActuel}>
      <BarreNavigation auChangementTheme={basculerTheme} theme={themeActuel} />
      <BarreLaterale />
      <div className="contenu-page">
        <main>
          <SectionAccueil />
        </main>
      </div>
    </div>
  )
}

export default Application
