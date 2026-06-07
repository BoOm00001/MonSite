import { profile } from '../data/siteData.js'
import Icon from './Icon.jsx'

function Hero() {
  return (
    <section className="hero section-shell" id="accueil">
      <div className="hero-content">
        <p className="eyebrow">{profile.availability}</p>
        <h1>{profile.name}</h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-text">{profile.shortIntro}</p>
        <div className="hero-actions" aria-label="Actions principales">
          <a className="button button-primary" href="#accueil">
            <Icon name="portfolio" />
            Voir mes projets
          </a>
          <a className="button button-secondary" href="mailto:contact@example.com">
            <Icon name="mail" />
            Me contacter
          </a>
        </div>
      </div>

      <div className="hero-visual" aria-label="Résumé visuel du profil">
        <div className="profile-panel" aria-label="Avatar temporaire">
          <div className="profile-card">
            <span className="profile-initials">CO</span>
            <strong>Avatar temporaire</strong>
            <small>{profile.location}</small>
          </div>
          <div className="profile-metric metric-top">
            <Icon name="code" />
            <strong>React</strong>
            <span>Interface Vite</span>
          </div>
          <div className="profile-metric metric-bottom">
            <Icon name="server" />
            <strong>Junior</strong>
            <span>Programmation, BD, serveurs</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
