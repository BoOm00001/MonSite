// Chérif : Ce fichier teste la barre de navigation principale.
// Il protège les liens professionnels et les actions visibles dans l'en-tête.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BarreNavigation from '../../src/components/BarreNavigation.jsx'

describe('BarreNavigation', () => {
  // Chérif : Ce test vérifie que l'en-tête présente l'identité et les actions principales.
  // Il évite de perdre les liens visibles que le visiteur utilise pour comprendre le portfolio.
  it('affiche le nom, les liens professionnels et le bouton de contact', () => {
    render(<BarreNavigation auChangementTheme={vi.fn()} theme="sombre" />)

    expect(screen.getByText('Chérif Ouattara')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /GitHub/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /LinkedIn/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /CV/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Me contacter/i })).toHaveAttribute(
      'href',
      'mailto:contact@example.com',
    )
  })

  // Chérif : Ce test vérifie que le bouton de thème appelle bien la fonction reçue en prop.
  // Cela protège le lien entre l'en-tête et l'état de thème géré par Application.
  it('appelle le callback de thème au clic', async () => {
    const utilisateur = userEvent.setup()
    const auChangementTheme = vi.fn()

    render(<BarreNavigation auChangementTheme={auChangementTheme} theme="sombre" />)

    await utilisateur.click(screen.getByRole('button', { name: 'Activer le thème clair' }))

    expect(auChangementTheme).toHaveBeenCalledTimes(1)
  })
})
