// Chérif : Ce fichier teste le conteneur organique principal.
// Il vérifie que le composant public continue de fonctionner tout en utilisant le moteur réutilisable CadreOrganique.
import { render, screen } from '@testing-library/react'
import ConteneurBordureOrganique from '../../../src/components/EffetsVisuels/ConteneurBordureOrganique.jsx'

describe('ConteneurBordureOrganique', () => {
  // Chérif : Ce test vérifie que le composant expose toujours un conteneur accessible.
  // C'est important parce que son refactor ne doit pas casser les tests ni l'accessibilité du contenu enfant.
  it('affiche le contenu transmis dans un conteneur accessible', () => {
    render(
      <ConteneurBordureOrganique etiquette="Assistant visuel">
        <p>Assistant en ligne</p>
      </ConteneurBordureOrganique>
    )

    expect(screen.getByLabelText('Assistant visuel')).toBeInTheDocument()
    expect(screen.getByText('Assistant en ligne')).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie que l'API publique du conteneur conserve les options visuelles.
  // Cela évite une régression si la couleur rouge ou une variante CSS est ajustée plus tard.
  it('applique les classes et couleurs personnalisées au moteur organique', () => {
    render(
      <ConteneurBordureOrganique
        classeSupplementaire="variante-test"
        couleurBordurePersonnalisee="#ff2121"
        couleurFondPersonnalisee="#111111"
      />
    )

    const conteneur = screen.getByLabelText('Conteneur visuel organique du Chatbox')

    expect(conteneur).toHaveClass('cadre-organique')
    expect(conteneur).toHaveClass('conteneur-bordure-organique')
    expect(conteneur).toHaveClass('variante-test')
    expect(conteneur).toHaveStyle({
      '--cadre-couleur-bordure': '#ff2121',
      '--cadre-couleur-fond': '#111111',
    })
  })

  // Chérif : Ce test confirme que le SVG décoratif est encore caché aux lecteurs d'écran.
  // Le dessin organique doit rester visuel seulement ; le contenu React doit porter le sens.
  it("contient un SVG décoratif générique caché aux lecteurs d'écran", () => {
    const { container } = render(
      <ConteneurBordureOrganique>
        <p>Contenu</p>
      </ConteneurBordureOrganique>
    )

    const svg = container.querySelector('svg.cadre-organique-svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('path.cadre-organique-bordure')).toBeInTheDocument()
  })

  // Chérif : Ce test protège le nettoyage du vieux code expérimental.
  // Il évite de réintroduire des textures ou anciennes classes SVG inutilisées dans cette base réutilisable.
  it('ne réintroduit pas les anciennes textures ou lignes expérimentales', () => {
    const { container } = render(
      <ConteneurBordureOrganique>
        <p>Contenu</p>
      </ConteneurBordureOrganique>
    )

    expect(container.querySelectorAll('.texture-points-organique').length).toBe(0)
    expect(container.querySelectorAll('.forme-organique-ligne-vivante').length).toBe(0)
    expect(container.querySelectorAll('.forme-organique-ligne-vivante-secondaire').length).toBe(0)
  })
})