// Chérif : Ce fichier teste la barre de navigation principale.
// Il protège les liens professionnels et les actions visibles dans le header.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from '../../src/components/Navbar.jsx'

describe('Navbar', () => {
  // Chérif : Ce test vérifie que le header présente l'identité et les actions principales.
  // Il évite de perdre les liens visibles que le visiteur utilise pour comprendre le portfolio.
  it('affiche le nom, les liens professionnels et le bouton de contact', () => {
    render(<Navbar onToggleTheme={vi.fn()} theme="dark" />)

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
  // Cela protège le lien entre le header et l'état de thème géré par App.
  it('appelle le callback de thème au clic', async () => {
    const user = userEvent.setup()
    const onToggleTheme = vi.fn()

    render(<Navbar onToggleTheme={onToggleTheme} theme="dark" />)

    await user.click(screen.getByRole('button', { name: 'Activer le thème clair' }))

    expect(onToggleTheme).toHaveBeenCalledTimes(1)
  })
})
