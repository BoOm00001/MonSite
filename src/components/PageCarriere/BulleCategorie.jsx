import React from 'react'
import { motion } from 'framer-motion'
import Icone from '../Icone'

export default function BulleCategorie({ categorie, index, onClick, estActive, estCachee }) {
  // Animation de base : les bulles flottent doucement
  const animationFlottement = {
    y: [0, -10, 0],
    transition: {
      duration: 3 + index, // Désynchronise les animations
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }

  // Si la bulle est cachée (une autre est active), on la réduit et on la fade out
  const variants = {
    initial: { scale: 0, opacity: 0 },
    animate: estCachee 
      ? { scale: 0.5, opacity: 0 } 
      : { scale: 1, opacity: 1, ...(!estActive && animationFlottement) },
    hover: { scale: 1.1, cursor: 'pointer' },
    active: { scale: 1.2, zIndex: 10 }
  }

  return (
    <motion.div
      className={`bulle-categorie ${estActive ? 'active' : ''}`}
      style={{ '--couleur-bulle': categorie.couleur }}
      variants={variants}
      initial="initial"
      animate={estActive ? 'active' : 'animate'}
      whileHover={estCachee || estActive ? {} : 'hover'}
      onClick={onClick}
    >
      <div className="contenu-bulle">
        <Icone nom={categorie.icone} taille={32} couleur="#fff" />
        <span className="titre-bulle">{categorie.titre}</span>
      </div>
    </motion.div>
  )
}
