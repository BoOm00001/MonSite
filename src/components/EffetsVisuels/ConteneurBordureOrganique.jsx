import './ConteneurBordureOrganique.css'

const formeDeBase = '34% 66% 62% 38% / 10% 14% 86% 90%'
const formeAnimee = '42% 58% 54% 46% / 14% 10% 90% 86%'
const dureeAnimation = 8
const couleurBordure = '#ff3b3b'
const couleurFond = '#0b090a'

export default function ConteneurBordureOrganique({
  children: contenu,
  classeSupplementaire = '',
  etiquette = 'Conteneur visuel organique',
  couleurBordurePersonnalisee = couleurBordure,
  couleurFondPersonnalisee = couleurFond,
}) {
  const styleConteneur = {
    '--forme-de-base': formeDeBase,
    '--forme-animee': formeAnimee,
    '--duree-animation': `${dureeAnimation}s`,
    '--couleur-bordure-organique': couleurBordurePersonnalisee,
    '--couleur-fond-organique': couleurFondPersonnalisee,
  }

  return (
    <section
      aria-label={etiquette}
      className={`conteneur-bordure-organique ${classeSupplementaire}`.trim()}
      style={styleConteneur}
    >
      <span className="halo-bordure-organique" aria-hidden="true" />
      <span className="texture-points-organique" aria-hidden="true" />
      <span className="courbe-interne-organique" aria-hidden="true" />
      <div className="contenu-bordure-organique">
        {contenu}
      </div>
    </section>
  )
}
