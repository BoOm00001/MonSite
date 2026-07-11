// Chérif : Ce fichier teste le wrapper CadreForme, qui choisit une forme du
// catalogue (carré, rectangle, triangle, rond, ovale…) et la passe au moteur.
import { render, screen } from '@testing-library/react'
import CadreForme from '../../../src/components/EffetsVisuels/CadreForme.jsx'

describe('CadreForme', () => {
  // Chaque forme connue doit rendre un cadre accessible avec sa classe dédiée.
  const formes = [
    ['carre', 'Carré'],
    ['rectangle', 'Rectangle'],
    ['triangle', 'Triangle'],
    ['rond', 'Rond'],
    ['ovale', 'Ovale'],
  ]

  it.each(formes)('rend la forme "%s" avec sa classe et son étiquette', (id, nom) => {
    render(
      <CadreForme forme={id}>
        <p>Contenu {nom}</p>
      </CadreForme>
    )

    const cadre = screen.getByLabelText(nom)
    expect(cadre).toHaveClass('cadre-organique')
    expect(cadre).toHaveClass('cadre-forme')
    expect(cadre).toHaveClass(`cadre-forme-${id}`)
    expect(screen.getByText(`Contenu ${nom}`)).toBeInTheDocument()
  })

  // Une forme inconnue ne doit pas casser : elle retombe sur « rectangle ».
  it('retombe sur la forme rectangle si la forme est inconnue', () => {
    render(<CadreForme forme="inexistante">Repli</CadreForme>)

    const cadre = screen.getByLabelText('Rectangle')
    expect(cadre).toHaveClass('cadre-forme-rectangle')
    expect(screen.getByText('Repli')).toBeInTheDocument()
  })

  // Le SVG décoratif et sa bordure doivent être rendus pour toute forme.
  it('rend le SVG décoratif et la bordure', () => {
    const { container } = render(<CadreForme forme="rond">Disque</CadreForme>)

    const svg = container.querySelector('svg.cadre-organique-svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('path.cadre-organique-bordure')).toBeInTheDocument()
  })

  // Une étiquette personnalisée doit primer sur le nom par défaut du catalogue.
  it('accepte une étiquette personnalisée', () => {
    render(<CadreForme forme="carre" etiquette="Bloc projet">Contenu</CadreForme>)

    expect(screen.getByLabelText('Bloc projet')).toBeInTheDocument()
  })
})
