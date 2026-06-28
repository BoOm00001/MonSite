import cv from '../data/cv.json'
import Icone from '../components/Icone.jsx'

const { identite, entete } = cv
const iconeParInformation = {
  localisation: 'localisation',
  disponibilite: 'portfolio',
  profil: 'code',
}

function EnTeteCV() {
  return (
    <section className="entete-cv" aria-labelledby="cv-titre-principal">
      <p className="entete-cv-surtitre">{entete.surtitre}</p>

      <h1 id="cv-titre-principal" className="entete-cv-titre">
        {identite.nomComplet}
      </h1>

      <p className="entete-cv-sous-titre">{identite.titreProfessionnel}</p>

      <p className="entete-cv-description">{entete.description}</p>

      <ul className="entete-cv-infos" aria-label="Informations rapides">
        {entete.informationsRapides.map((info) => (
          <li key={info.id} className="entete-cv-info">
            <Icone
              nom={iconeParInformation[info.id] ?? 'etincelle'}
              classeSupplementaire="entete-cv-info-icone"
            />
            <span>{info.libelle}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function PageCV() {
  return (
    <main className="page-cv" aria-label="Page Curriculum Vitae">
      <EnTeteCV />
      {/* Les autres sections (résumé, compétences, expériences…) seront ajoutées ici */}
    </main>
  )
}

export default PageCV
