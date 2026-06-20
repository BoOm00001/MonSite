import CadreOrganique from './CadreOrganique.jsx'
import { cheminChatbox } from './formesOrganiques.js'

export default function BordureChatbox({
  children: contenu,
  classeSupplementaire = '',
  etiquette = 'Bordure visuelle du Chatbox',
}) {
  return (
    <CadreOrganique
      etiquette={etiquette}
      classeSupplementaire={`bordure-chatbox ${classeSupplementaire}`.trim()}
      chemin={cheminChatbox}
      viewBox="0 0 120 160"
      largeur="min(320px, 100%)"
      ratio="360 / 520"
      couleurBordure="#ff3b3b"
      couleurFond="transparent"
      dureeAnimation={7}
    >
      {contenu}
    </CadreOrganique>
  )
}