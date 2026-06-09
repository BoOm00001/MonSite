// Chérif : Ce fichier teste le composant Icon.
// Il vérifie que les icônes SVG inline peuvent être rendues sans dépendance externe.
import { render, screen } from '@testing-library/react'
import Icon from '../../src/components/Icon.jsx'

describe('Icon', () => {
  // Chérif : Ce test vérifie qu'une icône connue se rend en SVG.
  // Cela protège les boutons et liens qui utilisent les icônes visuelles du portfolio.
  it('rend une icône connue sans erreur', () => {
    const { container } = render(<Icon name="home" title="Accueil" />)

    expect(screen.getByLabelText('Accueil')).toBeInTheDocument()
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie le fallback quand un nom d'icône inconnu est donné.
  // Il évite qu'une faute dans les données statiques casse toute l'interface.
  it('rend une icône de secours pour un nom inconnu', () => {
    const { container } = render(<Icon name="inconnu" title="Icône de secours" />)

    expect(screen.getByLabelText('Icône de secours')).toBeInTheDocument()
    expect(container.querySelector('svg')).toBeInTheDocument()
  })
})
