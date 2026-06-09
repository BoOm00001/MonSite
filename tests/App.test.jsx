// Chérif : Ce fichier teste le rendu global de l'application.
// Il vérifie que les éléments principaux de la page d'accueil restent visibles.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../src/App.jsx'

describe('App', () => {
  // Chérif : Ce test vérifie que la page principale affiche les zones essentielles.
  // Il évite une régression où le header, la sidebar ou le hero disparaîtrait.
  it('affiche la page index statique avec ses éléments principaux', () => {
    render(<App />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByLabelText('Navigation principale du site')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Chérif Ouattara' })).toBeInTheDocument()
    expect(screen.getByText(/Développeur junior en programmation/i)).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie que le bouton de thème change l'état visuel global.
  // C'est utile pour éviter une régression du mode clair/sombre dans le header.
  it('permet de passer du thème sombre au thème clair', async () => {
    const user = userEvent.setup()

    render(<App />)

    const shell = document.querySelector('.app-shell')
    expect(shell).toHaveAttribute('data-theme', 'dark')

    await user.click(screen.getByRole('button', { name: 'Activer le thème clair' }))

    expect(shell).toHaveAttribute('data-theme', 'light')
    expect(screen.getByRole('button', { name: 'Activer le thème sombre' })).toBeInTheDocument()
  })
})
