// Chérif : Ce fichier teste la sidebar du portfolio.
// Il vérifie que les options de navigation visuelle restent affichées correctement.
import { render, screen } from '@testing-library/react'
import Sidebar from '../../src/components/Sidebar.jsx'

describe('Sidebar', () => {
  // Chérif : Ce test vérifie les libellés de navigation affichés dans la sidebar.
  // Il évite une régression où une section importante du portfolio disparaîtrait visuellement.
  it('affiche les options de navigation visuelle', () => {
    render(<Sidebar />)

    expect(screen.getByRole('link', { name: /^Accueil$/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Carrière informatique/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Portfolio \/ Projets/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Parcours hors informatique/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /^CV$/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /^Contact$/i })).toBeInTheDocument()
  })

  // Chérif : Ce test confirme le comportement temporaire actuel des liens.
  // Il cible les liens importants au lieu de supposer que tous les liens ont toujours la même destination.
  it('garde des destinations cohérentes pour les liens principaux', () => {
    render(<Sidebar />)

    expect(screen.getByRole('link', { name: /^Accueil$/i })).toHaveAttribute('href', '#accueil')
    expect(screen.getByRole('link', { name: /^CV$/i })).toHaveAttribute('href', '#accueil')

    const contactLink = screen.getByRole('link', { name: /^Contact$/i })
    expect(contactLink.getAttribute('href')).toMatch(/^(#accueil|mailto:)/)
  })
})
