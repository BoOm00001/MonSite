import { projets } from '../../data/donneesSite.js'
import Icone from '../Icone.jsx'

function SectionProjets() {
  return (
    <section className="enveloppe-section section-projets" id="projets">
      <div className="entete-section">
        <p className="surtitre">Portfolio</p>
        <h2>Projets mis en avant.</h2>
      </div>
      <div className="grille-projets">
        {projets.map((projet) => (
          <article className="carte-projet" key={projet.titre}>
            <div className="entete-carte-projet">
              <span>{projet.categorie}</span>
              <span>{projet.statut}</span>
            </div>
            <Icone nom={projet.icone} classeSupplementaire="icone-carte" />
            <h3>{projet.titre}</h3>
            <p>{projet.description}</p>
            <div className="liste-techno">
              {projet.technologies.map((technologie) => (
                <span key={technologie}>{technologie}</span>
              ))}
            </div>
            <a className="lien-carte" href="#contact">
              <Icone nom="fleche" />
              Détails à venir
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default SectionProjets
