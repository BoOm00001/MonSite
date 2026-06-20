import Icone from '../components/Icone.jsx'
import CarteCompetence from '../components/CarteCompetence.jsx'

function PageDefaut() {

  
  return (
    
    <section className="page-defaut enveloppe-section" aria-label="Page par défaut" >

<CarteCompetence
          icone="react"
          titre="React"
          description="Interface Vite"
          classeSupplementaire="competence-haut-droite"
        />
      </section>
    
  )

}

export default PageDefaut
