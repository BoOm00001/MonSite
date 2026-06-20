// Chérif : Ce fichier teste le conteneur visuel organique basé sur SVG.
// Il vérifie que le composant peut envelopper du contenu sans imposer une page ou un chatbot complet.
// Ces tests protègent la structure du composant avant son intégration future dans l'assistant d'accueil.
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

    const conteneur = screen.getByLabelText('Conteneur visuel organique du Chatbox')

    expect(conteneur).toHaveClass('conteneur-bordure-organique')
    expect(conteneur).toHaveClass('variante-test')
    expect(conteneur).toHaveStyle({
      '--couleur-bordure-organique': '#ff2121',
      '--couleur-fond-organique': '#111111',
    })
  })

  // Chérif : Ce test vérifie que le SVG décoratif est présent et caché aux lecteurs d'écran.
  // Le SVG porte la silhouette organique ; il ne doit pas interférer avec l'accessibilité.
  it("contient un SVG décoratif caché aux lecteurs d'écran", () => {
    const { container } = render(
      <ConteneurBordureOrganique>
        <p>Contenu</p>
      </ConteneurBordureOrganique>
    )

    const svg = container.querySelector('svg.forme-organique-svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  // Chérif : Ce test vérifie que la bordure vivante (tracé morphé) est présente et qu'aucune
  // texture de points interne n'est réintroduite (le conteneur reste une coquille transparente).
  it('expose une bordure vivante sans texture de points interne', () => {
    const { container } = render(
      <ConteneurBordureOrganique>
        <p>Contenu</p>
      </ConteneurBordureOrganique>
    )

    expect(container.querySelector('path.forme-organique-bordure-vivante')).toBeInTheDocument()
    expect(container.querySelectorAll('.texture-points-organique').length).toBe(0)
  })
})
