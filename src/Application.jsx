import { useState } from 'react'
import BarreLaterale from './components/BarreLaterale.jsx'
import Header from './components/Header.jsx'
import PageAccueil from './pages/PageAccueil.jsx'
import PixelCard from './components/PixelCard.jsx'

function Application() {
  const [themeActuel, definirThemeActuel] = useState('sombre')

  const basculerTheme = () => {
    definirThemeActuel((themeCourant) => (themeCourant === 'sombre' ? 'clair' : 'sombre'))
  }

  return (
    <div className="coquille-application" data-theme={themeActuel}>
      <PixelCard 
        variant="customRed" 
        gap={12} 
        speed={15} 
        colors={themeActuel === 'sombre' ? '#ef4444,#fca5a5,#7f1d1d' : '#ef4444,#b91c1c,#fee2e2'}
      />
      <Header auChangementTheme={basculerTheme} theme={themeActuel} />
      <BarreLaterale />
      <div className="contenu-page">
        <main>
          <PageAccueil />
        </main>
      </div>
    </div>
  )
}

export default Application
