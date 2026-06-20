// Chérif : Ce fichier teste le moteur réutilisable CadreOrganique.
// Il protège la base commune qui servira à créer plusieurs bordures SVG organiques dans le portfolio.
import { render, screen } from '@testing-library/react'
import CadreOrganique from '../../../src/components/EffetsVisuels/CadreOrganique.jsx'

const cheminTest = 'M0 0 C12 0 24 12 24 24 C12 24 0 12 0 0 Z'

describe('CadreOrganique', () => {
  // Chérif : Ce test vérifie que le moteur accepte du contenu React enfant.
  // C'est essentiel pour placer plus tard les messages ou cartes au-dessus de la bordure.
  it('affiche le contenu enfant dans un cadre accessible', () => {
    render(
      <CadreOrganique chemin={cheminTest} etiquette="Cadre de test">
        <p>Contenu organique</p>
      </CadreOrganique>
    )

    expect(screen.getByLabelText('Cadre de test')).toBeInTheDocument()
    expect(screen.getByText('Contenu organique')).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie que les dimensions et couleurs sont pilotées par props.
  // Cela permet de créer plusieurs formes sans copier le même composant SVG.
  it('expose les variables CSS pilotées par les props', () => {
    render(
      <CadreOrganique
        chemin={cheminTest}
        largeur="320px"
        ratio="1 / 1"
        couleurBordure="#ff2121"
        couleurFond="#111111"
        dureeAnimation={5}
      />
    )

    expect(screen.getByLabelText('Cadre organique')).toHaveStyle({
      '--cadre-largeur': '320px',
      '--cadre-ratio': '1 / 1',
      '--cadre-couleur-bordure': '#ff2121',
      '--cadre-couleur-fond': '#111111',
      '--cadre-duree-animation': '5s',
    })
  })

  // Chérif : Ce test vérifie que le SVG reste décoratif.
  // La bordure ne doit pas ajouter de bruit aux aides techniques.
  it("cache le SVG décoratif aux lecteurs d'écran", () => {
    const { container } = render(<CadreOrganique chemin={cheminTest} />)

    const svg = container.querySelector('svg.cadre-organique-svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })
})