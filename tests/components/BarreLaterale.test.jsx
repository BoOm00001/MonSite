// Chérif : Ce fichier teste la barre latérale du portfolio.
// Il vérifie que les options de navigation visuelle restent affichées correctement.
import { render, screen } from '@testing-library/react'
import BarreLaterale from '../../src/components/BarreLaterale.jsx'
import { NavigationProvider } from '../../src/contextes/NavigationContext.jsx'

describe('BarreLaterale', () => {
  // Chérif : Ce test vérifie les libellés de navigation affichés dans la barre latérale.
  // Il évite une régression où une section importante du portfolio disparaîtrait visuellement.
  it('affiche les options de navigation visuelle', () => {
    render(
      <NavigationProvider>
        <BarreLaterale />
      </NavigationProvider>
    )

    expect(screen.getByRole('link', { name: /^Accueil$/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /^Carrière$/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /^Portfolio$/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /^Parcours$/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /^CV$/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /^Contact$/i })).toBeInTheDocument()
  })

  // Chérif : Ce test confirme le comportement temporaire actuel des liens.
  // Il cible les liens importants au lieu de supposer que tous les liens ont toujours la même destination.
  it('garde des destinations cohérentes pour les liens principaux', () => {
    render(
      <NavigationProvider>
        <BarreLaterale />
      </NavigationProvider>
    )

    expect(screen.getByRole('link', { name: /^Accueil$/i })).toHaveAttribute('href', '#accueil')
    expect(screen.getByRole('link', { name: /^CV$/i })).toHaveAttribute('href', '#cv')

    const lienContact = screen.getByRole('link', { name: /^Contact$/i })
    expect(lienContact.getAttribute('href')).toMatch(/^(#accueil|#contact|mailto:)/)
  })
})
