const dureeAnimation = 8
const couleurBordure = '#ff3b3b'
const couleurFond = '#0b090a'

export default function ConteneurBordureOrganique({
  children: contenu,
  classeSupplementaire = '',
  etiquette = 'Conteneur visuel organique du Chatbox',
  couleurBordurePersonnalisee = couleurBordure,
  couleurFondPersonnalisee = couleurFond,
}) {
  const styleConteneur = {
    '--duree-animation-organique': `${dureeAnimation}s`,
    '--couleur-bordure-organique': couleurBordurePersonnalisee,
    '--couleur-fond-organique': couleurFondPersonnalisee,
  }

  return (
    <section
      aria-label={etiquette}
      className={`conteneur-bordure-organique ${classeSupplementaire}`.trim()}
      style={styleConteneur}
    >
      <svg
        className="forme-organique-svg"
        viewBox="0 0 120 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter id="halo-organique" x="-40%" y="-30%" width="180%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 1
                      0 0 0 0 0.04
                      0 0 0 0 0.04
                      0 0 0 0.85 0"
              result="glow"
            />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Remplissage de la silhouette organique */}
        <path
          className="forme-organique-remplissage"
          d="M58 4
             C72 3 86 8 98 6
             C112 4 120 18 118 36
             C116 52 120 66 118 84
             C116 102 122 122 116 140
             C110 156 90 162 70 160
             C50 158 28 156 16 144
             C4 132 6 116 8 100
             C10 84 2 72 4 56
             C6 40 0 24 10 14
             C20 4 44 5 58 4 Z"
        />

        {/* Bordure néon de la silhouette */}
        <path
          className="forme-organique-bordure"
          d="M58 4
             C72 3 86 8 98 6
             C112 4 120 18 118 36
             C116 52 120 66 118 84
             C116 102 122 122 116 140
             C110 156 90 162 70 160
             C50 158 28 156 16 144
             C4 132 6 116 8 100
             C10 84 2 72 4 56
             C6 40 0 24 10 14
             C20 4 44 5 58 4 Z"
        />

      </svg>

      <span className="texture-points-organique texture-points-organique-gauche" aria-hidden="true" />
      <span className="texture-points-organique texture-points-organique-droite" aria-hidden="true" />

      <div className="contenu-bordure-organique">
        {contenu}
      </div>
    </section>
  )
}
