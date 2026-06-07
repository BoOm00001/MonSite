import { highlights } from '../data/siteData.js'

function ProfileHighlights() {
  return (
    <section className="section-shell" id="competences">
      <div className="section-heading">
        <p className="eyebrow">Profil</p>
        <h2>Un profil junior structure, polyvalent et oriente projet.</h2>
      </div>
      <div className="highlight-grid">
        {highlights.map((item) => (
          <article className="info-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProfileHighlights
