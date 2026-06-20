// Chérif : Ce fichier teste le panneau visuel du profil sur la page d'accueil.
// Il protège la carte centrale (photo de profil) et les cartes de compétences visibles dans le premier écran du portfolio.
// Ces tests restent centrés sur ce que le visiteur voit, pas sur les détails internes de l'effet Gooey.
import { render, screen, within } from '@testing-library/react'
import PanneauProfil from '../../../src/components/PageAccueil/PanneauProfil.jsx'

describe('PanneauProfil', () => {
  // Chérif : Ce test vérifie que l'identité visuelle du profil reste présente.
  // Il évite une régression où la photo de profil ou le nom complet disparaîtrait pendant une refactorisation CSS/JS.
  it('affiche la carte centrale du profil', () => {
    render(<PanneauProfil />)

    const panneau = screen.getByLabelText('Résumé visuel du profil')

    expect(within(panneau).getByRole('img', { name: 'Chérif Ouattara' })).toBeInTheDocument()
    expect(within(panneau).getByText('Chérif Ouattara')).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie les cartes de compétences actuellement visibles.
  // C'est important parce que le panneau sert de résumé rapide des technologies mises en avant.
  it('affiche les compétences principales du panneau', () => {
    render(<PanneauProfil />)

    const panneau = screen.getByLabelText('Résumé visuel du profil')

    expect(within(panneau).getByText('React')).toBeInTheDocument()
    expect(within(panneau).getByText('Interface Vite')).toBeInTheDocument()
    expect(within(panneau).getByText('Python')).toBeInTheDocument()
    expect(within(panneau).getByText('Scripts et automation')).toBeInTheDocument()
  })
})
