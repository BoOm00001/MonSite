import { useState, useEffect } from 'react'
import CarteCompetence from '../CarteCompetence.jsx'
import LueurBordure from '../EffetsVisuels/LueurBordure.jsx'

// Toutes les photos de profil du dossier images, chargées/optimisées par Vite.
// import.meta.glob gère les noms de fichiers compliqués (ex. avec parenthèses).
const modulesPhotos = import.meta.glob('../../data/images/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})
const photosProfil = Object.keys(modulesPhotos)
  .sort()
  .map((cle) => modulesPhotos[cle])

function PanneauProfil() {
  const [indexPhoto, setIndexPhoto] = useState(0)

  // Fait alterner les photos en fondu toutes les 5 secondes.
  useEffect(() => {
    if (photosProfil.length <= 1) return undefined
    const minuterie = setInterval(() => {
      setIndexPhoto((precedent) => (precedent + 1) % photosProfil.length)
    }, 5000)
    return () => clearInterval(minuterie)
  }, [])

  return (
    <LueurBordure
      className="panneau-profil"
      animated={true}
      aria-label="Résumé visuel du profil"
    >
      <div className="panneau-profil-scene">
        <svg
          className="filtre-gooey-profil"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <filter id="gooey-profil">
              <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="flou" />
              <feColorMatrix
                in="flou"
                type="matrix"
                values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 18 -8
                "
                result="gooey"
              />
              <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
            </filter>
          </defs>
        </svg>

        <div className="couche-liquide-profil" aria-hidden="true">
          <span className="forme-liquide forme-liquide-sphere" />
          <span className="forme-liquide forme-liquide-react" />
          <span className="forme-liquide forme-liquide-python" />
        </div>

        <div className="carte-profil">
          {photosProfil.length > 0 ? (
            photosProfil.map((source, index) => (
              <img
                key={source}
                className={`photo-profil${index === indexPhoto ? ' photo-profil--active' : ''}`}
                src={source}
                alt={index === indexPhoto ? 'Chérif Ouattara' : ''}
                aria-hidden={index === indexPhoto ? undefined : 'true'}
              />
            ))
          ) : (
            <span className="initiales-profil">CO</span>
          )}
          <strong>Chérif Ouattara</strong>
        </div>

        <CarteCompetence
          icone="react"
          titre="React"
          description="Interface Vite"
          classeSupplementaire="competence-haut-droite"
        />

        <CarteCompetence
          icone="python"
          titre="Python"
          description="Scripts et automation"
          classeSupplementaire="competence-bas-gauche"
        />
      </div>
    </LueurBordure>
  )
}

export default PanneauProfil
