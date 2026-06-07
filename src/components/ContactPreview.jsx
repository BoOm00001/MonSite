import Icon from './Icon.jsx'

function ContactPreview() {
  return (
    <section className="contact-section section-shell" id="contact">
      <div>
        <p className="eyebrow">Contact</p>
        <h2>Discutons d’une opportunité, d’un projet ou d’une collaboration.</h2>
        <p>
          Cette section servira à centraliser les liens professionnels, le contact
          et le CV lorsque les informations finales seront confirmées.
        </p>
      </div>
      <div className="contact-actions">
        <a className="button button-primary" href="mailto:contact@example.com">
          <Icon name="mail" />
          Envoyer un courriel
        </a>
        <a className="button button-secondary" href="#projets" aria-label="Lien GitHub à compléter">
          <Icon name="code" />
          GitHub
        </a>
        <a className="button button-secondary" href="#contact" aria-label="Lien LinkedIn à compléter">
          <Icon name="network" />
          LinkedIn
        </a>
      </div>
    </section>
  )
}

export default ContactPreview
