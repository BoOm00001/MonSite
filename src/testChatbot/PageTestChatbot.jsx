import PageDefaut from '../pages/PageDefaut.jsx'
import CadreForme from '../components/EffetsVisuels/CadreForme.jsx'
import { formesCadres } from '../components/EffetsVisuels/formesOrganiques.js'

const styleGrilleFormes = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
  gap: '56px',
  alignItems: 'center',
  justifyItems: 'center',
  padding: '48px',
}

function PageTestChatbot() {
  const formes = Object.values(formesCadres)

  return (
    <PageDefaut etiquette="Bac à sable de l'assistant d'accueil">
      <h2 style={{ textAlign: 'center', margin: '24px 0 0' }}>
        Catalogue des formes (CadreForme)
      </h2>

      <div style={styleGrilleFormes}>
        {formes.map((forme) => (
          <div key={forme.id} style={{ textAlign: 'center', width: '100%' }}>
            <CadreForme
              forme={forme.id}
              couleurFond={forme.id === 'carre' ? '#ffffff' : 'transparent'}
            >
              <p
                style={{
                  margin: 0,
                  fontWeight: 600,
                  color: forme.id === 'carre' ? '#171111' : 'inherit',
                }}
              >
                {forme.nom}
              </p>
              <p
                style={{
                  margin: '8px 0 0',
                  opacity: 0.7,
                  fontSize: '0.85rem',
                  color: forme.id === 'carre' ? '#171111' : 'inherit',
                }}
              >
                forme="{forme.id}"
              </p>
            </CadreForme>
          </div>
        ))}
      </div>
    </PageDefaut>
  )
}

export default PageTestChatbot
