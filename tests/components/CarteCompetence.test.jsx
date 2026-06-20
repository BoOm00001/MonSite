// Chérif : Ce fichier teste le composant réutilisable CarteCompetence.
// Il vérifie que les cartes de compétences affichent leur icône, leur titre et leur description.
// Ces tests protègent les futures cartes React, Python, C#, SQL ou Kubernetes contre les régressions simples.
import { render, screen } from '@testing-library/react'
import CarteCompetence from '../../src/components/CarteCompetence.jsx'

describe('CarteCompetence', () => {
  // Chérif : Ce test vérifie le contrat principal du composant.
  // C'est important parce que les futures pages réutiliseront cette carte pour présenter les compétences techniques.
  it('affiche le titre, la description et une icône', () => {
    render(
      <CarteCompetence
        icone="csharp"
        titre="C#"
        description="API .NET et logique serveur"
      />
    )

    const carte = screen.getByText('C#').closest('.carte-competence')

    expect(screen.getByText('C#')).toBeInTheDocument()
    expect(screen.getByText('API .NET et logique serveur')).toBeInTheDocument()
    expect(carte).toBeInTheDocument()
    expect(carte.querySelector('svg.icone')).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie que le composant conserve les classes de positionnement reçues.
  // Cela évite de casser les emplacements visuels des cartes dans le panneau de profil.
  it('conserve la classe supplémentaire fournie par le parent', () => {
    render(
      <CarteCompetence
        icone="python"
        titre="Python"
        description="Scripts et automation"
        classeSupplementaire="competence-test"
      />
    )

    expect(screen.getByText('Python').closest('.carte-competence')).toHaveClass('competence-test')
  })
})
