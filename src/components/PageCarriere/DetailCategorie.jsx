import React from 'react'
import { motion } from 'framer-motion'
import Icone from '../Icone'

export default function DetailCategorie({ categorie, onFermer }) {
  return (
    <motion.div
      className="panneau-detail"
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '100%', opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      style={{ '--couleur-detail': categorie.couleur }}
    >
      <button className="bouton-fermer" onClick={onFermer}>
        <Icone nom="croix" taille={24} />
      </button>

      <div className="entete-detail">
        <div className="icone-detail" style={{ backgroundColor: categorie.couleur }}>
          <Icone nom={categorie.icone} taille={40} couleur="#fff" />
        </div>
        <h2>{categorie.titre}</h2>
        <p className="description-courte">{categorie.descriptionCourte}</p>
      </div>

      <div className="liste-experiences">
        {categorie.experiences.map((exp, index) => (
          <motion.div 
            key={index} 
            className="carte-experience"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <h3>{exp.poste}</h3>
            <div className="meta-experience">
              <span className="lieu">{exp.lieu}</span>
              <span className="separateur">•</span>
              <span className="dates">{exp.dates}</span>
            </div>
            <p className="description-experience">{exp.description}</p>
            
            <div className="liste-competences">
              {exp.competences.map((comp, idx) => (
                <span key={idx} className="badge-competence">{comp}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
