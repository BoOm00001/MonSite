import { useEffect, useId, useRef, useState } from 'react'

const dureeAnimationDefaut = 8
const couleurBordureDefaut = '#ff3b3b'
const couleurFondDefaut = 'transparent'

// Paramètres de l'ondulation (onde qui circule le long du contour).
const AMPLITUDE_ONDE = 2.3
const VITESSE_ONDE = 1.0
const NB_VAGUES = 3

function normaliserIdSvg(idReact) {
  return idReact.replace(/[^a-zA-Z0-9_-]/g, '')
}

// L'ondulation reconstruit le tracé en supposant une structure « M + C… + Z ».
// Toute autre commande (L, Q, A, H, V, S…) décalerait la lecture des points et
// casserait l'animation. On n'autorise donc QUE M/C/Z (+ chiffres et séparateurs)
// et un Z final. Sert de garde-fou runtime, notamment pour des tracés importés.
export function estCheminOndulationCompatible(chemin) {
  if (typeof chemin !== 'string') return false
  const trace = chemin.trim()
  if (!/z\s*$/i.test(trace)) return false
  return !/[^mcz0-9.,\-+eE\s]/i.test(trace)
}

// Extrait les points (x,y) d'un tracé "M ... C ... Z".
function analyserPoints(chemin) {
  const nombres = chemin.match(/-?\d+\.?\d*/g)
  if (!nombres) return []
  const valeurs = nombres.map(Number)
  const points = []
  for (let i = 0; i + 1 < valeurs.length; i += 2) {
    points.push({ x: valeurs[i], y: valeurs[i + 1] })
  }
  return points
}

// Reconstruit un "M + C... + Z" à partir des points (même structure que l'entrée).
function construireChemin(points) {
  if (points.length === 0) return ''
  let d = `M${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`
  for (let i = 1; i + 2 < points.length; i += 3) {
    const a = points[i]
    const b = points[i + 1]
    const c = points[i + 2]
    d += ` C${a.x.toFixed(2)} ${a.y.toFixed(2)} ${b.x.toFixed(2)} ${b.y.toFixed(2)} ${c.x.toFixed(2)} ${c.y.toFixed(2)}`
  }
  return `${d} Z`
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
  ondule = false,
  redimensionnable = false,
}) {
  const idHalo = `cadre-organique-halo-${normaliserIdSvg(useId())}`
  const refSection = useRef(null)
  const refRemplissage = useRef(null)
  const refBordure = useRef(null)
  const refPoignee = useRef(null)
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

  // Ondulation : on recalcule le tracé `d` à chaque frame (onde qui voyage
  // tout autour du contour). Désactivée si `ondule` est faux ou mouvement réduit.
  useEffect(() => {
    const appliquerChemin = (nouveauChemin) => {
      refRemplissage.current?.setAttribute('d', nouveauChemin)
      refBordure.current?.setAttribute('d', nouveauChemin)
      refPoignee.current?.setAttribute('d', nouveauChemin)
    }

    if (!ondule) {
      appliquerChemin(chemin)
      return undefined
    }
    if (!refBordure.current) return undefined
    // Garde-fou : un tracé non « M + C… + Z » casserait la reconstruction.
    // On le pose tel quel, sans animer (ex. forme importée avec L/Q/A).
    if (!estCheminOndulationCompatible(chemin)) {
      appliquerChemin(chemin)
      return undefined
    }
    if (animationsReduites) {
      appliquerChemin(chemin)
      return undefined
    }

    const points = analyserPoints(chemin)
    const N = points.length
    if (N === 0) return undefined
    const xs = points.map((p) => p.x)
    const ys = points.map((p) => p.y)
    const centreX = (Math.min(...xs) + Math.max(...xs)) / 2
    const centreY = (Math.min(...ys) + Math.max(...ys)) / 2

    let raf
    const debut = performance.now()
    const animer = (maintenant) => {
      const t = (maintenant - debut) / 1000
      const pts = points.map((p, i) => {
        const dx = p.x - centreX
        const dy = p.y - centreY
        const dist = Math.hypot(dx, dy) || 1
        const onde = Math.sin((2 * Math.PI * NB_VAGUES * i) / N - VITESSE_ONDE * t)
        const k = (AMPLITUDE_ONDE * onde) / dist
        return { x: p.x + dx * k, y: p.y + dy * k }
      })
      const d = construireChemin(pts)
      appliquerChemin(d)
      raf = requestAnimationFrame(animer)
    }
    raf = requestAnimationFrame(animer)
    return () => cancelAnimationFrame(raf)
  }, [ondule, animationsReduites, chemin])

  // Redimensionnement par glisser vertical sur la ligne (impératif, sans
  // re-render, pour ne pas interrompre l'ondulation).
  const auPointerDown = (evenement) => {
    evenement.currentTarget.setPointerCapture(evenement.pointerId)
    glisserRef.current = { yDepart: evenement.clientY, echelleDepart: echelleRef.current }
  }
  const auPointerMove = (evenement) => {
    if (!glisserRef.current || !refSection.current) return
    const delta = (glisserRef.current.yDepart - evenement.clientY) * 0.004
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
  const auPointerUp = (evenement) => {
    glisserRef.current = null
    try {
      evenement.currentTarget.releasePointerCapture(evenement.pointerId)
    } catch {
      // capture déjà relâchée, rien à faire
    }
  }

  const styleCadre = {
    transform: `scale(${echelleRef.current})`,
    '--cadre-largeur': largeur,
    '--cadre-ratio': ratio,
    '--cadre-couleur-bordure': couleurBordure,
    '--cadre-couleur-fond': couleurFond,
    '--cadre-duree-animation': `${dureeAnimation}s`,
  }

  const classes = [
    'cadre-organique',
    redimensionnable ? 'cadre-redimensionnable' : '',
    classeSupplementaire,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section ref={refSection} aria-label={etiquette} className={classes} style={styleCadre}>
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
          ref={refRemplissage}
          className="cadre-organique-remplissage"
          d={chemin}
        />

        <path
          ref={refBordure}
          className="cadre-organique-bordure"
          d={chemin}
          filter={`url(#${idHalo})`}
          vectorEffect="non-scaling-stroke"
        />

        {redimensionnable && (
          <path
            ref={refPoignee}
            className="cadre-organique-poignee"
            d={chemin}
            vectorEffect="non-scaling-stroke"
            onPointerDown={auPointerDown}
            onPointerMove={auPointerMove}
            onPointerUp={auPointerUp}
          />
        )}
      </svg>

      <div className="cadre-organique-contenu">
        {contenu}
      </div>
    </section>
  )
}
