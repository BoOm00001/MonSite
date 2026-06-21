// PageCarriere.jsx
// Page principale de la section Carrière.
// Orchestre la scène 3D constellation, le panneau de détails et l'état de sélection.

import React, { useState } from 'react'
import SceneConstellationCarriere from '../components/PageCarriere/SceneConstellationCarriere'
import DetailCarriere from '../components/PageCarriere/DetailCarriere'
import { noeudsCarriere, liensCarriere } from '../data/donneesCarriere'
import '../styles/pages/pageCarriere.css'

export default function PageCarriere() {
  const [noeudActifId, definirNoeudActifId] = useState(null)

  const handleSelectionNoeud = (id) => {
    definirNoeudActifId(id)
  }

  const handleFermerDetail = () => {
    definirNoeudActifId(null)
  }

  const noeudSelectionne = noeudsCarriere.find((n) => n.id === noeudActifId) || null

  return (
    <div className="conteneur-page-carriere">
      <SceneConstellationCarriere
        noeuds={noeudsCarriere}
        liens={liensCarriere}
        noeudActif={noeudActifId}
        onSelectionNoeud={handleSelectionNoeud}
      />

      <DetailCarriere noeud={noeudSelectionne} onFermer={handleFermerDetail} />
    </div>
  )
}
