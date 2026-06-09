// Chérif : Ce fichier teste la section d'accueil.
// Cette section est prioritaire parce qu'elle donne la première impression du portfolio au visiteur.
import { render, screen } from '@testing-library/react'
import SectionAccueil from '../../src/components/SectionAccueil.jsx'

describe('SectionAccueil', () => {
  // Chérif : Ce test vérifie que l'identité professionnelle est visible dans la section principale.
  // Il protège les informations que le visiteur doit comprendre dans les premières secondes.
  it('affiche le nom, le titre et la présentation professionnelle', () => {
    render(<SectionAccueil />)

    expect(screen.getByRole('heading', { name: 'Chérif Ouattara' })).toBeInTheDocument()
    expect(screen.getByText(/Développeur junior en programmation/i)).toBeInTheDocument()
    expect(screen.getByText(/Cégep de Sainte-Foy/i)).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie que les actions principales restent disponibles.
  // Il évite une régression où le visiteur ne pourrait plus accéder aux projets ou au contact.
  it('affiche les boutons principaux', () => {
    render(<SectionAccueil />)

    expect(screen.getByRole('link', { name: /Voir mes projets/i })).toHaveAttribute(
      'href',
      '#accueil',
    )
    expect(screen.getByRole('link', { name: /Me contacter/i })).toHaveAttribute(
      'href',
      'mailto:contact@example.com',
    )
  })

  // Chérif : Ce test vérifie les éléments visuels temporaires du accueil.
  // Il protège l'avatar placeholder et les métriques jusqu'à leur remplacement par du contenu final.
  it('affiche l’avatar temporaire et les métriques du profil', () => {
    render(<SectionAccueil />)

    expect(screen.getByText('CO')).toBeInTheDocument()
    expect(screen.getByText('Avatar temporaire')).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('Junior')).toBeInTheDocument()
  })
})
