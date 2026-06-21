// DetailCarriere.jsx
// Panneau d'information affiché quand un noeud de carrière est sélectionné.
// Affiche les détails : titre, description, expériences, compétences, forces.
// Ce composant est en dehors du Canvas 3D (overlay HTML).

import React from 'react'

export default function DetailCarriere({ noeud, onFermer }) {
  if (!noeud) return null

  // TODO (Tâche 9) : Implémenter le panneau de détails complet
  return (
    <div className="detail-carriere-panneau">
      <button className="detail-carriere-fermer" onClick={onFermer}>
        ✕
      </button>
      <h2>{noeud.titre}</h2>
      <p>{noeud.descriptionCourte}</p>
    </div>
  )
}
