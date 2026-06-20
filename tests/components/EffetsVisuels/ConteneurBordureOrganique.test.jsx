// Chérif : Ce fichier teste le conteneur visuel organique.
// Il vérifie que le composant peut envelopper du contenu sans imposer une page ou un chatbot complet.
// Ces tests protègent le composant de style avant son intégration future dans l'assistant d'accueil.
import { render, screen } from '@testing-library/react'
import ConteneurBordureOrganique from '../../../src/components/EffetsVisuels/ConteneurBordureOrganique.jsx'

describe('ConteneurBordureOrganique', () => {
  // Chérif : Ce test vérifie que le composant expose un conteneur accessible.
  // C'est important parce que l'effet visuel ne doit pas rendre son contenu invisible aux tests et aux aides techniques.
  it('affiche le contenu transmis dans un conteneur accessible', () => {
    render(
      <ConteneurBordureOrganique etiquette="Assistant visuel">
        <p>Assistant en ligne</p>
      </ConteneurBordureOrganique>
    )

    expect(screen.getByLabelText('Assistant visuel')).toBeInTheDocument()
    expect(screen.getByText('Assistant en ligne')).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie que les options visuelles restent personnalisables.
  // Cela permet de réutiliser le conteneur avec la couleur rouge du portfolio ou une variante future.
  it('applique les classes et couleurs personnalisées', () => {
    render(
      <ConteneurBordureOrganique
        classeSupplementaire="variante-test"
        couleurBordurePersonnalisee="#ff2121"
        couleurFondPersonnalisee="#111111"
      />
    )

    const conteneur = screen.getByLabelText('Conteneur visuel organique')

    expect(conteneur).toHaveClass('conteneur-bordure-organique')
    expect(conteneur).toHaveClass('variante-test')
    expect(conteneur).toHaveStyle({
      '--couleur-bordure-organique': '#ff2121',
      '--couleur-fond-organique': '#111111',
    })
  })
})
