import { useState, useContext } from 'react'
import BarreLaterale from './components/BarreLaterale.jsx'
import Header from './components/Header.jsx'
import PageAccueil from './pages/PageAccueil.jsx'
import PageTestChatbot from './testChatbot/PageTestChatbot.jsx'
import PageCarriere from './pages/PageCarriere.jsx'
import PageCV from './pages/PageCV.jsx'
import PixelCard from './components/EffetsVisuels/PixelCard.jsx'
import { NavigationContext } from './contextes/NavigationContext.jsx'

function Application() {
  const [themeActuel, definirThemeActuel] = useState('sombre')
  const { pageActive } = useContext(NavigationContext)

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
          {pageActive === 'defaut' ? (
            <PageTestChatbot />
          ) : pageActive === 'carriere' ? (
            <PageCarriere theme={themeActuel} />
          ) : pageActive === 'cv' ? (
            <PageCV theme={themeActuel} />
          ) : (
            <PageAccueil />
          )}
        </main>
      </div>
    </div>
  )
}

export default Application
