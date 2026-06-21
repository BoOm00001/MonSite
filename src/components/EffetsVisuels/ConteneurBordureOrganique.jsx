import CadreOrganique from './CadreOrganique.jsx'
import { cheminConteneurPrincipal } from './formesOrganiques.js'

export default function ConteneurBordureOrganique({
  children: contenu,
  classeSupplementaire = '',
  etiquette = 'Conteneur visuel organique du Chatbox',
  couleurBordurePersonnalisee = '#ff3b3b',
  couleurFondPersonnalisee = 'transparent',
  ondule = true,
  redimensionnable = true,
}) {
  return (
    <CadreOrganique
      etiquette={etiquette}
      classeSupplementaire={`conteneur-bordure-organique ${classeSupplementaire}`.trim()}
      chemin={cheminConteneurPrincipal}
      viewBox="-6 -6 132 172"
      largeur="min(94vw, 66dvh)"
      ratio="561 / 701"
      couleurBordure={couleurBordurePersonnalisee}
      couleurFond={couleurFondPersonnalisee}
      dureeAnimation={8}
      ondule={ondule}
      redimensionnable={redimensionnable}
    >
      {contenu}
    </CadreOrganique>
  )
}