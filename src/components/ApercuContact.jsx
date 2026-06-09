import Icone from './Icone.jsx'

function ApercuContact() {
  return (
    <section className="section-contact enveloppe-section" id="contact">
      <div>
        <p className="surtitre">Contact</p>
        <h2>Discutons d’une opportunité, d’un projet ou d’une collaboration.</h2>
        <p>
          Cette section servira à centraliser les liens professionnels, le contact
          et le CV lorsque les informations finales seront confirmées.
        </p>
      </div>
      <div className="actions-contact">
        <a className="bouton bouton-principal" href="mailto:contact@example.com">
          <Icone nom="courriel" />
          Envoyer un courriel
        </a>
        <a className="bouton bouton-secondaire" href="#projets" aria-label="Lien GitHub à compléter">
          <Icone nom="code" />
          GitHub
        </a>
        <a className="bouton bouton-secondaire" href="#contact" aria-label="Lien LinkedIn à compléter">
          <Icone nom="reseau" />
          LinkedIn
        </a>
      </div>
    </section>
  )
}

export default ApercuContact
