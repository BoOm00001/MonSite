// Page de validation visuelle des formes du catalogue.
// NON montée dans l'application : à activer temporairement depuis main.jsx
// (ex. `import PageTestFormes from './testFormes/PageTestFormes.jsx'` puis
// rendre <PageTestFormes /> à la place de <Application />) pour contrôler
// le rendu de chaque forme, puis revenir en arrière.
import { useState } from 'react'
import CadreForme from '../components/EffetsVisuels/CadreForme.jsx'
import { formesCadres } from '../components/EffetsVisuels/formesOrganiques.js'

const styleGrille = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '48px',
  alignItems: 'center',
  justifyItems: 'center',
  padding: '48px',
  background: '#11070b',
  minHeight: '100vh',
}

export default function PageTestFormes() {
  const [forcerOndulation, setForcerOndulation] = useState(false)
  const formes = Object.values(formesCadres)

  return (
    <div className="coquille-application" data-theme="sombre">
      <label
        style={{
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
          color: '#fff8ef',
          padding: '16px 48px',
          background: '#11070b',
        }}
      >
        <input
          type="checkbox"
          checked={forcerOndulation}
          onChange={(evenement) => setForcerOndulation(evenement.target.checked)}
        />
        Forcer l’ondulation animée sur toutes les formes (test double-vague)
      </label>

      <div style={styleGrille}>
        {formes.map((forme) => (
          <div key={forme.id} style={{ textAlign: 'center', width: '100%' }}>
            <CadreForme
              forme={forme.id}
              ondule={forcerOndulation ? true : undefined}
            >
              <p style={{ margin: 0, fontWeight: 600 }}>{forme.nom}</p>
              <p style={{ margin: '8px 0 0', opacity: 0.7, fontSize: '0.85rem' }}>
                {forme.id}
              </p>
            </CadreForme>
          </div>
        ))}
      </div>
    </div>
  )
}
