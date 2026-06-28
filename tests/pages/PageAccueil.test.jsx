// Chérif : Ce fichier teste la page d'accueil.
// Cette page est prioritaire parce qu'elle donne la première impression du portfolio au visiteur.
import { render, screen } from '@testing-library/react'
import PageAccueil from '../../src/pages/PageAccueil.jsx'
import { NavigationProvider } from '../../src/contextes/NavigationContext.jsx'

describe('PageAccueil', () => {
  // Chérif : Ce test vérifie que l'identité professionnelle est visible dans la page principale.
  // Il protège les informations que le visiteur doit comprendre dans les premières secondes.
  it('affiche le nom, le titre et la présentation professionnelle', () => {
    render(
      <NavigationProvider>
        <PageAccueil />
      </NavigationProvider>
    )

    expect(screen.getByRole('heading', { name: 'Chérif Ouattara' })).toBeInTheDocument()
    expect(screen.getByText(/Développeur junior en programmation/i)).toBeInTheDocument()
    expect(screen.getByText(/Cégep de Sainte-Foy/i)).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie que les actions principales restent disponibles.
  // Il évite une régression où le visiteur ne pourrait plus accéder aux projets ou au contact.
  it('affiche les boutons principaux', () => {
    render(
      <NavigationProvider>
        <PageAccueil />
      </NavigationProvider>
    )

    expect(screen.getByRole('link', { name: /Voir mes projets/i })).toHaveAttribute(
      'href',
      '#portfolio',
    )
    expect(screen.getByRole('link', { name: /Voir mon CV/i })).toHaveAttribute(
      'href',
      '#cv',
    )
    expect(screen.getByRole('link', { name: /Me contacter/i })).toHaveAttribute(
      'href',
      'mailto:contact@example.com',
    )
  })

  // Chérif : Ce test vérifie les éléments visuels de la carte profil et les cartes de compétences.
  // Il protège le cercle avatar et les compétences affichées autour.
  it('affiche le profil et les cartes de compétences', () => {
    render(
      <NavigationProvider>
        <PageAccueil />
      </NavigationProvider>
    )

    expect(screen.getByRole('img', { name: 'Chérif Ouattara' })).toBeInTheDocument()
    expect(screen.getAllByText('Chérif Ouattara').length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('Python')).toBeInTheDocument()
  })
})
