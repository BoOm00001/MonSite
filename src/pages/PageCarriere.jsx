// PageCarriere.jsx
// Page principale de la section Carrière.

import React from 'react'
import { Constellation3D } from '../components/Constellation3D/index.js'
import '../styles/pages/pageCarriere.css'

export default function PageCarriere({ theme }) {
  return (
    <div className="conteneur-page-carriere">
      <div className="scene-constellation-conteneur" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <Constellation3D theme={theme} />
      </div>
    </div>
  )
}
