import { useId } from 'react'

const dureeAnimationDefaut = 8
const couleurBordureDefaut = '#ff3b3b'
const couleurFondDefaut = 'transparent'

function normaliserIdSvg(idReact) {
  return idReact.replace(/[^a-zA-Z0-9_-]/g, '')
}

export default function CadreOrganique({
  children: contenu,
  chemin,
  viewBox = '0 0 120 160',
  etiquette = 'Cadre organique',
  classeSupplementaire = '',
  largeur = 'min(430px, 90vw)',
  ratio = '561 / 701',
  couleurBordure = couleurBordureDefaut,
  couleurFond = couleurFondDefaut,
  dureeAnimation = dureeAnimationDefaut,
}) {
  const idHalo = `cadre-organique-halo-${normaliserIdSvg(useId())}`
  const styleCadre = {
    '--cadre-largeur': largeur,
    '--cadre-ratio': ratio,
    '--cadre-couleur-bordure': couleurBordure,
    '--cadre-couleur-fond': couleurFond,
    '--cadre-duree-animation': `${dureeAnimation}s`,
  }

  return (
    <section
      aria-label={etiquette}
      className={`cadre-organique ${classeSupplementaire}`.trim()}
      style={styleCadre}
    >
      <svg
        className="cadre-organique-svg"
        viewBox={viewBox}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter id={idHalo} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.2" result="blurFort" />
            <feGaussianBlur stdDeviation="7" result="blurLarge" />

            <feColorMatrix
              in="blurFort"
              type="matrix"
              values="1 0 0 0 1
                      0 0 0 0 0.05
                      0 0 0 0 0.05
                      0 0 0 0.9 0"
              result="glowFort"
            />

            <feColorMatrix
              in="blurLarge"
              type="matrix"
              values="1 0 0 0 1
                      0 0 0 0 0.04
                      0 0 0 0 0.04
                      0 0 0 0.45 0"
              result="glowLarge"
            />

            <feMerge>
              <feMergeNode in="glowLarge" />
              <feMergeNode in="glowFort" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          className="cadre-organique-remplissage"
          d={chemin}
        />

        <path
          className="cadre-organique-bordure"
          d={chemin}
          filter={`url(#${idHalo})`}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="cadre-organique-contenu">
        {contenu}
      </div>
    </section>
  )
}