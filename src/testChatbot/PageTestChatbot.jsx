import PageDefaut from '../pages/PageDefaut.jsx'
import ConteneurBordureOrganique from '../components/EffetsVisuels/ConteneurBordureOrganique.jsx'

// Test de silhouette : on affiche uniquement le conteneur organique vide pour
// valider la forme extérieure (sans AssistantAccueil, qui a son propre cadre).
function PageTestChatbot() {
  return (
    <PageDefaut etiquette="Bac à sable de la bordure organique">
      <div style={{ display: 'flex', justifyContent: 'center', padding: '48px' }}>
        <ConteneurBordureOrganique />
      </div>
    </PageDefaut>
  )
}

export default PageTestChatbot
