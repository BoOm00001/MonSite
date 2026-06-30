import CadreOrganique from './CadreOrganique.jsx'
import { formesCadres } from './formesOrganiques.js'

// Wrapper générique : choisit une forme du catalogue via `forme="..."` et
// transmet sa configuration (tracé, viewBox, ratio, classe) au moteur
// CadreOrganique. Une forme inconnue retombe sur la forme « organique ».
export default function CadreForme({
  children: contenu,
  forme = 'organique',
  classeSupplementaire = '',
  etiquette,
  couleurBordure = '#ff3b3b',
  couleurFond = 'transparent',
  dureeAnimation = 8,
  ondule,
  redimensionnable = false,
}) {
  const configuration = formesCadres[forme] ?? formesCadres.organique

  // `ondule` non précisé → on suit l'intention du catalogue (onduleParDefaut).
  // Dans tous les cas, on n'anime jamais une forme marquée incompatible.
  const ondulationDemandee = ondule ?? configuration.onduleParDefaut
  const ondulationActive = ondulationDemandee && configuration.ondulationCompatible

  return (
    <CadreOrganique
      etiquette={etiquette ?? configuration.nom}
      classeSupplementaire={`cadre-forme ${configuration.classeForme} ${classeSupplementaire}`.trim()}
      chemin={configuration.chemin}
      viewBox={configuration.viewBox}
      largeur={configuration.largeur}
      ratio={configuration.ratio}
      couleurBordure={couleurBordure}
      couleurFond={couleurFond}
      dureeAnimation={dureeAnimation}
      ondule={ondulationActive}
      redimensionnable={redimensionnable}
    >
      {contenu}
    </CadreOrganique>
  )
}
