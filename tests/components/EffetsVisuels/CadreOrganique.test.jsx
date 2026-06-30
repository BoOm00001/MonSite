// Chérif : Ce fichier teste le moteur réutilisable CadreOrganique.
// Il protège la base commune qui servira à créer plusieurs bordures SVG organiques dans le portfolio.
import { act, render, screen } from '@testing-library/react'
import CadreOrganique, {
  estCheminOndulationCompatible,
} from '../../../src/components/EffetsVisuels/CadreOrganique.jsx'

const cheminTest = 'M0 0 C12 0 24 12 24 24 C12 24 0 12 0 0 Z'

describe('CadreOrganique', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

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

  // Chérif : Ce test vérifie que le fond, la bordure et la poignée partagent
  // exactement le même tracé pendant l'ondulation et après son arrêt.
  it('synchronise le remplissage avec la bordure animée', () => {
    let executerFrame
    vi.stubGlobal('requestAnimationFrame', vi.fn((rappel) => {
      executerFrame = rappel
      return 1
    }))
    vi.stubGlobal('cancelAnimationFrame', vi.fn())

    const { container, rerender } = render(
      <CadreOrganique
        chemin={cheminTest}
        couleurFond="#ffffff"
        ondule
        redimensionnable
      />
    )

    const remplissage = container.querySelector('.cadre-organique-remplissage')
    const bordure = container.querySelector('.cadre-organique-bordure')
    const poignee = container.querySelector('.cadre-organique-poignee')

    expect(executerFrame).toBeTypeOf('function')

    act(() => executerFrame(performance.now() + 1000))

    expect(remplissage).toHaveAttribute('d', bordure.getAttribute('d'))
    expect(poignee).toHaveAttribute('d', bordure.getAttribute('d'))
    expect(bordure).not.toHaveAttribute('d', cheminTest)

    rerender(
      <CadreOrganique
        chemin={cheminTest}
        couleurFond="#ffffff"
        ondule={false}
        redimensionnable
      />
    )

    expect(remplissage).toHaveAttribute('d', cheminTest)
    expect(bordure).toHaveAttribute('d', cheminTest)
    expect(poignee).toHaveAttribute('d', cheminTest)
  })

  // Chérif : Ce garde-fou protège l'animation contre les tracés importés.
  // L'ondulation suppose une structure « M + C… + Z » ; tout autre commande
  // (L, Q, A, H, V…) doit être détectée comme incompatible pour ne pas casser.
  describe('estCheminOndulationCompatible', () => {
    it('accepte un tracé M + C… + Z', () => {
      expect(estCheminOndulationCompatible(cheminTest)).toBe(true)
    })

    it('refuse un tracé contenant des lignes droites (L)', () => {
      expect(estCheminOndulationCompatible('M0 0 L100 0 L100 100 Z')).toBe(false)
    })

    it('refuse un tracé avec des arcs (A) ou des quadratiques (Q)', () => {
      expect(estCheminOndulationCompatible('M0 0 A10 10 0 0 1 20 20 Z')).toBe(false)
      expect(estCheminOndulationCompatible('M0 0 Q10 10 20 0 Z')).toBe(false)
    })

    it('refuse un tracé non fermé par Z', () => {
      expect(estCheminOndulationCompatible('M0 0 C1 1 2 2 3 3')).toBe(false)
    })

    it('refuse une valeur non textuelle', () => {
      expect(estCheminOndulationCompatible(undefined)).toBe(false)
    })
  })
})