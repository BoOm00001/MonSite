import PageDefaut from '../pages/PageDefaut.jsx'
import ConteneurBordureOrganique from '../components/EffetsVisuels/ConteneurBordureOrganique.jsx'
import BordureChatbox from '../components/EffetsVisuels/BordureChatbox.jsx'

function PageTestChatbot() {
  return (
    <PageDefaut etiquette="Bac à sable de l'assistant d'accueil">
      <div style={{ display: 'flex', justifyContent: 'center', padding: '48px' }}>
        <ConteneurBordureOrganique>
          <BordureChatbox />
        </ConteneurBordureOrganique>
      </div>
    </PageDefaut>
  )
}

export default PageTestChatbot