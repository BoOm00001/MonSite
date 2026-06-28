// Chérif : Ce fichier teste l'en-tête de la page CV.
// Il vérifie que les informations professionnelles rapides restent accompagnées de leurs repères visuels.
import { render, screen } from '@testing-library/react'
import PageCV from '../../src/pages/PageCV.jsx'

describe('PageCV', () => {
  // Chérif : Ce test protège le nom et les trois informations rapides visibles en premier dans le CV.
  // Il évite qu'une modification des données ou des icônes rende l'en-tête incomplet.
  it('affiche les informations rapides avec une icône pour chacune', () => {
    const { container: conteneur } = render(<PageCV />)

    expect(screen.getByRole('heading', { name: 'Chérif Ouattara' })).toBeInTheDocument()
    expect(screen.getByText('Québec, Canada')).toBeInTheDocument()
    expect(screen.getByText(/Disponible pour un stage/i)).toBeInTheDocument()
    expect(screen.getByText('Développeur-analyste junior')).toBeInTheDocument()
    expect(conteneur.querySelectorAll('.entete-cv-info-icone')).toHaveLength(3)
  })
})
