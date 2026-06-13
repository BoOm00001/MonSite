// Chérif : Ce fichier teste le rendu global de l'application.
// Il vérifie que les éléments principaux de la page d'accueil restent visibles.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Application from '../src/Application.jsx'

describe('Application', () => {
  // Chérif : Ce test vérifie que la page principale affiche les zones essentielles.
  // Il évite une régression où l'en-tête, la barre latérale ou l'accueil disparaîtrait.
  it('affiche la page index statique avec ses éléments principaux', () => {
    render(<Application />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByLabelText('Navigation principale du site')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Chérif Ouattara' })).toBeInTheDocument()
    expect(screen.getByText(/Développeur junior en programmation/i)).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie que le bouton de thème change l'état visuel global.
  // C'est utile pour éviter une régression du mode clair/sombre dans l'en-tête.
  it('permet de passer du thème sombre au thème clair', async () => {
    const utilisateur = userEvent.setup()

    render(<Application />)

    const coquille = document.querySelector('.coquille-application')
    expect(coquille).toHaveAttribute('data-theme', 'sombre')

    const [boutonTheme] = screen.getAllByRole('button', { name: 'Activer le thème clair' })
    await utilisateur.click(boutonTheme)

    expect(coquille).toHaveAttribute('data-theme', 'clair')
    expect(screen.getAllByRole('button', { name: 'Activer le thème sombre' }).length).toBeGreaterThan(0)
  })
})
