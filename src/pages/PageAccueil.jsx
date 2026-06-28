import { profil } from '../data/donneesSite.js'
import Icone from '../components/Icone.jsx'
import PanneauProfil from '../components/PageAccueil/PanneauProfil.jsx'
import TexteDecrypte from '../components/EffetsVisuels/TexteDecrypte.jsx'
import { useContext } from 'react'
import { NavigationContext } from '../contextes/NavigationContext.jsx'

function PageAccueil() {
  const { definirPageActive } = useContext(NavigationContext)
  return (
    <section className="accueil enveloppe-section" id="accueil">
      <div className="contenu-accueil">
        <p className="salutation">
          <TexteDecrypte
            text="Bonjour, comment ça va ?"
            animateOn="view"
            speed={120}
            maxIterations={20}
            revealDirection="start"
            sequential={true}
            loopInterval={10000}
            parentClassName="texte-decrypte-salutation"
            className="lettre-revelee"
            encryptedClassName="lettre-cryptee"
          />
        </p>
        <p className="surtitre">{profil.disponibilite}</p>
        <h1>
          <TexteDecrypte
            text={profil.nom}
            animateOn="view"
            speed={120}
            maxIterations={20}
            revealDirection="start"
            sequential={true}
            loopInterval={10000}
            className="lettre-revelee"
            encryptedClassName="lettre-cryptee"
          />
        </h1>
        <p className="titre-accueil">{profil.titre}</p>
        <p className="texte-accueil">{profil.courtePresentation}</p>
        <div className="actions-accueil" aria-label="Actions principales">
          <a 
            className="bouton bouton-principal" 
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault()
              definirPageActive('portfolio')
            }}
          >
            <Icone nom="portfolio" />
            Voir mes projets
          </a>
          <a 
            className="bouton bouton-secondaire" 
            href="#cv" 
            onClick={(e) => {
              e.preventDefault()
              definirPageActive('cv')
            }}
          >
            <Icone nom="fichier" />
            Voir mon CV
          </a>
          <a className="bouton bouton-secondaire" href="mailto:contact@example.com">
            <Icone nom="courriel" />
            Me contacter
          </a>
        </div>
      </div>

      <div className="visuel-accueil">
        <PanneauProfil />
      </div>
    </section>
  )
}

export default PageAccueil
