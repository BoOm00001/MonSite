import { pointsForts } from '../data/donneesSite.js'

function PointsFortsProfil() {
  return (
    <section className="enveloppe-section" id="competences">
      <div className="entete-section">
        <p className="surtitre">Profil</p>
        <h2>Un profil junior structure, polyvalent et oriente projet.</h2>
      </div>
      <div className="grille-points-forts">
        {pointsForts.map((pointFort) => (
          <article className="carte-info" key={pointFort.titre}>
            <h3>{pointFort.titre}</h3>
            <p>{pointFort.texte}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default PointsFortsProfil
