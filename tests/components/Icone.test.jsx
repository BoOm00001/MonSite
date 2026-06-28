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

  // Chérif : Ce test vérifie que les icônes technologiques personnalisées restent disponibles.
  // Il protège les futures cartes de compétences React, C# et Python contre une régression dans Icone.jsx.
  it('rend les icônes personnalisées React, C# et Python', () => {
    const { container: conteneur } = render(
      <>
        <Icone nom="react" titre="React" />
        <Icone nom="reactBleu" titre="React bleu" />
        <Icone nom="csharp" titre="C Sharp" />
        <Icone nom="python" titre="Python" />
      </>,
    )

    expect(screen.getByLabelText('React')).toBeInTheDocument()
    expect(screen.getByLabelText('React bleu')).toBeInTheDocument()
    expect(screen.getByLabelText('C Sharp')).toBeInTheDocument()
    expect(screen.getByLabelText('Python')).toBeInTheDocument()
    expect(screen.getByLabelText('React bleu')).toHaveAttribute('viewBox', '0 0 32 32')
    expect(conteneur.querySelectorAll('svg')).toHaveLength(4)
  })

  // Chérif : Ce test vérifie que l'icône de localisation utilisée dans le CV reste disponible.
  // Il évite que l'information géographique perde son repère visuel lors d'une refactorisation.
  it('rend une icône de localisation', () => {
    const { container: conteneur } = render(
      <Icone nom="localisation" titre="Localisation" />,
    )

    expect(screen.getByLabelText('Localisation')).toBeInTheDocument()
    expect(conteneur.querySelectorAll('path')).toHaveLength(1)
    expect(conteneur.querySelector('circle')).toBeInTheDocument()
  })
})
