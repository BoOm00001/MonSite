import { useEffect, useRef, useState } from 'react'

const dureeAnimation = 8
const couleurBordure = '#ff3b3b'
const couleurFond = 'transparent'

// Silhouette de référence (1 M + 23 C + Z). On en extrait les points pour
// recalculer le tracé à chaque frame : une onde se propage le long du contour.
const cheminSilhouetteReference = `
  M23.4 1.6
  C20.3 2.5 18.2 4.5 16.6 6.1
  C15.0 7.7 14.5 5.8 12.2 12.8
  C9.9 19.8 1.0 43.6 0.3 55.5
  C-0.4 67.4 6.6 88.5 7.4 96.5
  C8.2 104.5 7.1 107.7 6.2 111.9
  C5.3 116.1 1.2 122.3 1.0 126.2
  C0.8 130.1 3.3 135.5 5.1 139.1
  C6.9 142.7 10.8 149.1 13.8 151.8
  C16.8 154.5 15.9 157.2 26.0 158.3
  C36.1 159.4 73.9 160.1 85.0 159.9
  C96.1 159.7 100.7 158.0 104.4 156.9
  C108.1 155.8 109.8 154.1 111.4 152.2
  C113.0 150.3 115.2 148.7 115.8 143.7
  C116.4 138.7 115.2 124.4 115.8 117.0
  C116.4 109.6 119.3 97.5 119.7 91.8
  C120.1 86.1 120.0 82.4 118.9 77.0
  C117.8 71.6 112.9 63.6 111.8 54.0
  C110.7 44.4 112.0 19.2 111.2 10.6
  C110.8 6.2 108.4 3.1 104.2 2.0
  C99.8 0.8 94.6 1.5 89.4 2.9
  C84.6 4.2 80.9 5.2 76.8 5.0
  C68.1 4.8 46.0 0.5 38.4 0.0
  C30.8 -0.5 26.5 0.7 23.4 1.6
  Z
`

// Points du tracé de base (chaque point = un point d'ancrage ou de contrôle).
function analyserPoints(chemin) {
  const nombres = chemin.match(/-?\d+\.?\d*/g).map(Number)
  const points = []
  for (let i = 0; i < nombres.length; i += 2) {
    points.push({ x: nombres[i], y: nombres[i + 1] })
  }
  return points
}

// Reconstruit le `d` (même structure : M + 23 C + Z) depuis la liste de points.
function construireChemin(points) {
  let d = `M${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`
  for (let i = 1; i < points.length; i += 3) {
    const a = points[i]
    const b = points[i + 1]
    const c = points[i + 2]
    d += ` C${a.x.toFixed(2)} ${a.y.toFixed(2)} ${b.x.toFixed(2)} ${b.y.toFixed(2)} ${c.x.toFixed(2)} ${c.y.toFixed(2)}`
  }
  return `${d} Z`
}

function mesurerEcartDepuisCentre(evenement, section) {
  const rectangle = section.getBoundingClientRect()
  const centreX = rectangle.left + rectangle.width / 2
  const centreY = rectangle.top + rectangle.height / 2

  return {
    x: evenement.clientX - centreX,
    y: evenement.clientY - centreY,
  }
}

function determinerCurseurRedimensionnement(evenement, section) {
  if (!section) return 'nwse-resize'

  const ecart = mesurerEcartDepuisCentre(evenement, section)
  const distanceX = Math.abs(ecart.x)
  const distanceY = Math.abs(ecart.y)

  if (distanceX > distanceY * 1.8) return 'ew-resize'
  if (distanceY > distanceX * 1.8) return 'ns-resize'

  return ecart.x * ecart.y >= 0 ? 'nwse-resize' : 'nesw-resize'
}

function mesurerDistanceRedimensionnement(evenement, section) {
  if (!section) return 0

  const ecart = mesurerEcartDepuisCentre(evenement, section)
  return Math.hypot(ecart.x, ecart.y)
}
const POINTS_BASE = analyserPoints(cheminSilhouetteReference)
const CENTRE_X = 60
const CENTRE_Y = 80
const NB_VAGUES = 3 // nombre de bosses présentes en même temps autour du contour

export default function ConteneurBordureOrganique({
  children: contenu,
  classeSupplementaire = '',
  etiquette = 'Conteneur visuel organique du Chatbox',
  couleurBordurePersonnalisee = couleurBordure,
  couleurFondPersonnalisee = couleurFond,
}) {
  const refBordure = useRef(null)
  const refZoneRedimensionnement = useRef(null)
  const refSection = useRef(null)
  const echelleRef = useRef(1)
  const glisserRef = useRef(null)
  const [animationsReduites, setAnimationsReduites] = useState(false)

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setAnimationsReduites(media.matches)
    const auChangement = (evenement) => setAnimationsReduites(evenement.matches)
    media.addEventListener('change', auChangement)
    return () => media.removeEventListener('change', auChangement)
  }, [])

  useEffect(() => {
    const path = refBordure.current
    if (!path) return undefined

    const mettreAJourCheminBordure = (chemin) => {
      path.setAttribute('d', chemin)
      refZoneRedimensionnement.current?.setAttribute('d', chemin)
    }

    // Mouvement réduit : on fige la silhouette de base, sans boucle d'animation.
    if (animationsReduites) {
      mettreAJourCheminBordure(construireChemin(POINTS_BASE))
      return undefined
    }

    const N = POINTS_BASE.length
    let raf
    const debut = performance.now()
    const amplitude = 4.5 // unités SVG
    const vitesse = 1.0 // rad/s de propagation

    const animer = (maintenant) => {
      const t = (maintenant - debut) / 1000

      const points = POINTS_BASE.map((p, i) => {
        const dx = p.x - CENTRE_X
        const dy = p.y - CENTRE_Y
        const dist = Math.hypot(dx, dy) || 1
        // Onde qui voyage le long du contour (déphasage selon l'index + le temps).
        const onde = Math.sin((2 * Math.PI * NB_VAGUES * i) / N - vitesse * t)
        const k = (amplitude * onde) / dist // décalage radial (vers/depuis le centre)
        return { x: p.x + dx * k, y: p.y + dy * k }
      })

      mettreAJourCheminBordure(construireChemin(points))
      raf = requestAnimationFrame(animer)
    }

    raf = requestAnimationFrame(animer)
    return () => cancelAnimationFrame(raf)
  }, [animationsReduites])

  // Redimensionnement par glisser sur la ligne invisible : le mouvement est calcule
  // depuis le centre pour que les cotes et les angles reagissent naturellement.
  const appliquerCurseurRedimensionnement = (evenement) => {
    const curseur = determinerCurseurRedimensionnement(evenement, refSection.current)
    evenement.currentTarget.style.cursor = curseur
  }

  const auPointerDownBordure = (evenement) => {
    appliquerCurseurRedimensionnement(evenement)
    evenement.currentTarget.setPointerCapture(evenement.pointerId)
    glisserRef.current = {
      distanceDepart: mesurerDistanceRedimensionnement(evenement, refSection.current),
      echelleDepart: echelleRef.current,
    }
  }

  const auPointerMoveBordure = (evenement) => {
    appliquerCurseurRedimensionnement(evenement)
    if (!glisserRef.current || !refSection.current) return

    const distanceActuelle = mesurerDistanceRedimensionnement(evenement, refSection.current)
    const delta = (distanceActuelle - glisserRef.current.distanceDepart) * 0.004
    // Echelle max dynamique : la silhouette ne depasse jamais la page (offsetWidth
    // /offsetHeight sont la taille de base, hors transform).
    const baseLargeur = refSection.current.offsetWidth || 1
    const baseHauteur = refSection.current.offsetHeight || 1
    const echelleMax = Math.min(
      2,
      (window.innerWidth * 0.96) / baseLargeur,
      (window.innerHeight * 0.94) / baseHauteur,
    )
    const echelle = Math.min(echelleMax, Math.max(0.5, glisserRef.current.echelleDepart + delta))
    echelleRef.current = echelle
    refSection.current.style.transform = `scale(${echelle})`
  }

  const auPointerUpBordure = (evenement) => {
    appliquerCurseurRedimensionnement(evenement)
    glisserRef.current = null
    try {
      evenement.currentTarget.releasePointerCapture(evenement.pointerId)
    } catch {
      // Capture deja relachee, rien a faire.
    }
  }

  const auPointerLeaveBordure = (evenement) => {
    if (!glisserRef.current) evenement.currentTarget.style.cursor = ''
  }
  const styleConteneur = {
    transform: `scale(${echelleRef.current})`,
    '--duree-animation-organique': `${dureeAnimation}s`,
    '--couleur-bordure-organique': couleurBordurePersonnalisee,
    '--couleur-fond-organique': couleurFondPersonnalisee,
  }

  return (
    <section
      ref={refSection}
      aria-label={etiquette}
      className={`conteneur-bordure-organique ${classeSupplementaire}`.trim()}
      style={styleConteneur}
    >
      <svg
        className="forme-organique-svg"
        viewBox="-6 -6 132 172"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter id="halo-organique" x="-60%" y="-60%" width="220%" height="220%">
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

        {/* Remplissage transparent de la silhouette */}
        <path
          className="forme-organique-remplissage"
          d={cheminSilhouetteReference}
        />

        {/* Bordure rouge vivante : son tracé `d` est recalculé à chaque frame
            pour faire circuler une onde tout autour du contour. */}
        <path
          ref={refBordure}
          className="forme-organique-bordure-vivante"
          d={cheminSilhouetteReference}
        />

        {/* Zone invisible plus epaisse : elle rend la bordure facile a attraper
            sans modifier l'apparence visuelle du conteneur. */}
        <path
          ref={refZoneRedimensionnement}
          className="forme-organique-zone-redimensionnement"
          d={cheminSilhouetteReference}
          onPointerEnter={appliquerCurseurRedimensionnement}
          onPointerDown={auPointerDownBordure}
          onPointerMove={auPointerMoveBordure}
          onPointerUp={auPointerUpBordure}
          onPointerLeave={auPointerLeaveBordure}
        />
      </svg>

      <div className="contenu-bordure-organique">
        {contenu}
      </div>
    </section>
  )
}
