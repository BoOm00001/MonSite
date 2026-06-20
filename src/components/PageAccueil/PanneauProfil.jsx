import CarteCompetence from '../CarteCompetence.jsx'
import LueurBordure from '../EffetsVisuels/LueurBordure.jsx'

function PanneauProfil() {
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
          <span className="initiales-profil">CO</span>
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
