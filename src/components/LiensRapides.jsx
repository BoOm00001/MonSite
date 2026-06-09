import { forcesProfessionnelles, liensRapides, resumesSections } from '../data/donneesSite.js'
import Icone from './Icone.jsx'

function LiensRapides() {
  return (
    <section className="section-divisee enveloppe-section" id="acces-rapide">
      <div className="intro-rapide">
        <p className="surtitre">Accès rapide</p>
        <h2>Les chemins importants pour comprendre mon profil.</h2>
        <div className="liste-etiquettes" aria-label="Qualités professionnelles">
          {forcesProfessionnelles.map((force) => (
            <span key={force}>{force}</span>
          ))}
        </div>
      </div>
      <div className="grille-rapide">
        {liensRapides.map((lienRapide) => (
          <a className="carte-rapide" href={lienRapide.lien} key={lienRapide.titre}>
            <Icone nom={lienRapide.icone} classeSupplementaire="icone-carte" />
            <h3>{lienRapide.titre}</h3>
            <p>{lienRapide.texte}</p>
          </a>
        ))}
      </div>
      <div className="grille-resumes-sections" aria-label="Sections prévues">
        {resumesSections.map((resumeSection) => (
          <article className="resume-section" id={resumeSection.id} key={resumeSection.id}>
            <Icone nom={resumeSection.icone} classeSupplementaire="icone-carte" />
            <h3>{resumeSection.titre}</h3>
            <p>{resumeSection.texte}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default LiensRapides
