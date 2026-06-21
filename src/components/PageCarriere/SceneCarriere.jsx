import React from 'react'
import { motion } from 'framer-motion'
import BulleCategorie from './BulleCategorie'

export default function SceneCarriere({ categories, onOuvrirCategorie, categorieActive }) {
  return (
    <div className="scene-carriere-conteneur">
      {/* 
        Zone principale pour l'animation des bulles.
        On peut imaginer ici un espace en plein écran ou une grille fluide.
      */}
      <div className="zone-bulles">
        {categories.map((cat, index) => (
          <BulleCategorie
            key={cat.id}
            categorie={cat}
            index={index}
            onClick={() => onOuvrirCategorie(cat.id)}
            estActive={categorieActive === cat.id}
            estCachee={categorieActive && categorieActive !== cat.id}
          />
        ))}
      </div>
    </div>
  )
}
