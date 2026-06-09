// Chérif : Ce fichier teste le composant Icone.
// Il vérifie que les icônes SVG inline peuvent être rendues sans dépendance externe.
import { render, screen } from '@testing-library/react'
import Icone from '../../src/components/Icone.jsx'

describe('Icone', () => {
  // Chérif : Ce test vérifie qu'une icône connue se rend en SVG.
  // Cela protège les boutons et liens qui utilisent les icônes visuelles du portfolio.
  it('rend une icône connue sans erreur', () => {
    const { container: conteneur } = render(<Icone nom="accueil" titre="Accueil" />)

    expect(screen.getByLabelText('Accueil')).toBeInTheDocument()
    expect(conteneur.querySelector('svg')).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie l'icône de secours quand un nom d'icône inconnu est donné.
  // Il évite qu'une faute dans les données statiques casse toute l'interface.
  it('rend une icône de secours pour un nom inconnu', () => {
    const { container: conteneur } = render(<Icone nom="inconnu" titre="Icône de secours" />)

    expect(screen.getByLabelText('Icône de secours')).toBeInTheDocument()
    expect(conteneur.querySelector('svg')).toBeInTheDocument()
  })
})
