// Chérif : Ce fichier teste la sidebar du portfolio.
// Il vérifie que les options de navigation visuelle restent affichées correctement.
import { render, screen } from '@testing-library/react'
import Sidebar from './Sidebar.jsx'

describe('Sidebar', () => {
  // Chérif : Ce test vérifie les libellés de navigation affichés dans la sidebar.
  // Il évite une régression où une section importante du portfolio disparaîtrait visuellement.
  it('affiche les options de navigation visuelle', () => {
    render(<Sidebar />)

    expect(screen.getByText('Accueil')).toBeInTheDocument()
    expect(screen.getByText('Carrière informatique')).toBeInTheDocument()
    expect(screen.getByText('Portfolio / Projets')).toBeInTheDocument()
    expect(screen.getByText('Parcours hors informatique')).toBeInTheDocument()
    expect(screen.getByText('CV')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()
  })

  // Chérif : Ce test confirme le comportement temporaire actuel des liens.
  // La sidebar pointe vers l'accueil tant que les sections internes ne sont pas rendues.
  it('garde les liens sur l’ancre accueil pour la page statique actuelle', () => {
    render(<Sidebar />)

    for (const link of screen.getAllByRole('link')) {
      expect(link).toHaveAttribute('href', '#accueil')
    }
  })
})
