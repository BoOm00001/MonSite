import { professionalStrengths, quickLinks, sectionSummaries } from '../data/siteData.js'
import Icon from './Icon.jsx'

function QuickLinks() {
  return (
    <section className="split-section section-shell" id="acces-rapide">
      <div className="quick-intro">
        <p className="eyebrow">Accès rapide</p>
        <h2>Les chemins importants pour comprendre mon profil.</h2>
        <div className="tag-list" aria-label="Qualités professionnelles">
          {professionalStrengths.map((strength) => (
            <span key={strength}>{strength}</span>
          ))}
        </div>
      </div>
      <div className="quick-grid">
        {quickLinks.map((item) => (
          <a className="quick-card" href={item.href} key={item.title}>
            <Icon name={item.icon} className="card-icon" />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </a>
        ))}
      </div>
      <div className="section-summary-grid" aria-label="Sections prévues">
        {sectionSummaries.map((item) => (
          <article className="section-summary" id={item.id} key={item.id}>
            <Icon name={item.icon} className="card-icon" />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default QuickLinks
