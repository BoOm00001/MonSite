// Chérif : Ce fichier teste le header principal.
// Il protège les liens professionnels et les actions visibles dans l'en-tête.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Header from '../../src/components/Header.jsx'
import { NavigationProvider } from '../../src/contextes/NavigationContext.jsx'

describe('Header', () => {
  // Chérif : Ce test vérifie que le header présente l'identité et les actions principales.
  // Il évite de perdre les liens visibles que le visiteur utilise pour comprendre le portfolio.
  it('affiche le nom, les liens professionnels et le bouton de contact', () => {
    render(
      <NavigationProvider>
        <Header auChangementTheme={vi.fn()} theme="sombre" />
      </NavigationProvider>
    )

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
  // Cela protège le lien entre le header et l'état de thème géré par Application.
  it('appelle le callback de thème au clic', async () => {
    const utilisateur = userEvent.setup()
    const auChangementTheme = vi.fn()

    render(
      <NavigationProvider>
        <Header auChangementTheme={auChangementTheme} theme="sombre" />
      </NavigationProvider>
    )

    const [boutonTheme] = screen.getAllByRole('button', { name: 'Activer le thème clair' })
    await utilisateur.click(boutonTheme)

    expect(auChangementTheme).toHaveBeenCalledTimes(1)
  })
})
