import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SceneCarriere from '../components/PageCarriere/SceneCarriere'
import DetailCategorie from '../components/PageCarriere/DetailCategorie'
import { categoriesCarriere } from '../data/donneesCarriere'
import '../styles/pages/pageCarriere.css'

export default function PageCarriere() {
  const [categorieActive, setCategorieActive] = useState(null)

  const handleOuvrirCategorie = (id) => {
    setCategorieActive(id)
  }

  const handleFermerDetail = () => {
    setCategorieActive(null)
  }

  const categorieSelectionnee = categoriesCarriere.find((c) => c.id === categorieActive)

  return (
    <div className="conteneur-page-carriere">
      {/* 
        La SceneCarriere gère l'affichage des "bulles" flottantes.
        Elle prend en paramètre les données et la fonction pour ouvrir le détail.
      */}
      <SceneCarriere 
        categories={categoriesCarriere} 
        onOuvrirCategorie={handleOuvrirCategorie} 
        categorieActive={categorieActive}
      />

      {/* 
        Le panneau de détail s'affiche en surimpression (modal/panneau latéral)
        quand une catégorie est active.
      */}
      <AnimatePresence>
        {categorieActive && categorieSelectionnee && (
          <DetailCategorie 
            categorie={categorieSelectionnee} 
            onFermer={handleFermerDetail} 
          />
        )}
      </AnimatePresence>
    </div>
  )
}
