import { profil } from '../data/donneesSite.js'
import Icone from './Icone.jsx'

function SectionAccueil() {
  return (
    <section className="accueil enveloppe-section" id="accueil">
      <div className="contenu-accueil">
        <p className="surtitre">{profil.disponibilite}</p>
        <h1>{profil.nom}</h1>
        <p className="titre-accueil">{profil.titre}</p>
        <p className="texte-accueil">{profil.courtePresentation}</p>
        <div className="actions-accueil" aria-label="Actions principales">
          <a className="bouton bouton-principal" href="#accueil">
            <Icone nom="portfolio" />
            Voir mes projets
          </a>
          <a className="bouton bouton-secondaire" href="mailto:contact@example.com">
            <Icone nom="courriel" />
            Me contacter
          </a>
        </div>
      </div>

      <div className="visuel-accueil" aria-label="Résumé visuel du profil">
        <div className="panneau-profil" aria-label="Avatar temporaire">
          <div className="carte-profil">
            <span className="initiales-profil">CO</span>
            <strong>Avatar temporaire</strong>
            <small>{profil.localisation}</small>
          </div>
          <div className="metrique-profil metrique-haut">
            <Icone nom="code" />
            <strong>React</strong>
            <span>Interface Vite</span>
          </div>
          <div className="metrique-profil metrique-bas">
            <Icone nom="serveur" />
            <strong>Junior</strong>
            <span>Programmation, BD, serveurs</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SectionAccueil
