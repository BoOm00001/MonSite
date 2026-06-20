import PageDefaut from '../pages/PageDefaut.jsx'
import AssistantAccueil from './AssistantAccueil.jsx'
import ConteneurBordureOrganique from '../components/EffetsVisuels/ConteneurBordureOrganique.jsx'

// Page bac à sable : réutilise le gabarit de page standard (PageDefaut) pour
// héberger l'assistant d'accueil (chatbot), entouré du cadre organique.
function PageTestChatbot() {
  return (
    <PageDefaut etiquette="Bac à sable de l'assistant d'accueil">
      <ConteneurBordureOrganique>
        <p> yoooolooo mothafucka</p>
      </ConteneurBordureOrganique>
    </PageDefaut>
  )
}

export default PageTestChatbot
