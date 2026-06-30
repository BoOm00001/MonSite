import './pageTestChatbot.css'
import PageDefaut from '../pages/PageDefaut.jsx'
import CadreForme from '../components/EffetsVisuels/CadreForme.jsx'
import { formesCadres } from '../components/EffetsVisuels/formesOrganiques.js'

function PageTestChatbot() {
  const formes = Object.values(formesCadres)

  return (
    <PageDefaut etiquette="Bac à sable de l'assistant d'accueil">
      <h2 className="lab-titre">Catalogue des formes (CadreForme)</h2>

      <div className="lab-grille-formes">
        {formes.map((forme) => (
          <div key={forme.id} className="lab-cellule-forme">
            <CadreForme forme={forme.id} couleurFond="#ffffff">
              <p className="lab-forme-nom">{forme.nom}</p>
              <p className="lab-forme-id">forme="{forme.id}"</p>
            </CadreForme>
          </div>
        ))}
      </div>
    </PageDefaut>
  )
}

export default PageTestChatbot
