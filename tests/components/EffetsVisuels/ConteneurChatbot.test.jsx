// Chérif : Ce fichier teste la base visuelle du futur ConteneurChatbot.
// Il vérifie que le composant reste simple, accessible et prêt à recevoir plus tard la logique du chatbot.
import { render, screen } from '@testing-library/react'
import ConteneurChatbot from '../../../src/components/EffetsVisuels/ConteneurChatbot.jsx'

describe('ConteneurChatbot', () => {
  // Chérif : Ce test vérifie que le conteneur ne masque pas son contenu enfant.
  // C'est important parce que les futurs messages et boutons du chatbot devront rester lisibles et testables.
  it('affiche le contenu enfant', () => {
    render(
      <ConteneurChatbot>
        <p>Aperçu du futur assistant d'accueil.</p>
      </ConteneurChatbot>
    )

    expect(screen.getByText("Aperçu du futur assistant d'accueil.")).toBeInTheDocument()
  })

  // Chérif : Ce test protège l'étiquette accessible du conteneur.
  // Il évite qu'une future évolution visuelle rende le cadre difficile à identifier dans les tests ou aides techniques.
  it('utilise une étiquette accessible personnalisable', () => {
    render(
      <ConteneurChatbot etiquette="Cadre du chatbot">
        <p>Contenu</p>
      </ConteneurChatbot>
    )

    expect(screen.getByLabelText('Cadre du chatbot')).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie que le parent peut ajouter une variante CSS sans modifier le composant.
  // Cette souplesse servira pour les futurs états visuels du chatbot.
  it('accepte une classe supplémentaire', () => {
    render(
      <ConteneurChatbot classeSupplementaire="classe-test">
        <p>Contenu</p>
      </ConteneurChatbot>
    )

    expect(screen.getByLabelText('Conteneur du chatbot')).toHaveClass('classe-test')
  })

  // Chérif : Ce test vérifie que la couche d'effet reste décorative.
  // Cela garde la structure propre : l'effet visuel ne doit pas interférer avec le contenu du futur assistant.
  it('cache la couche décorative aux lecteurs d’écran', () => {
    const { container } = render(
      <ConteneurChatbot>
        <p>Contenu</p>
      </ConteneurChatbot>
    )

    const effet = container.querySelector('.conteneur-chatbot-effet')
    expect(effet).toBeInTheDocument()
    expect(effet).toHaveAttribute('aria-hidden', 'true')
  })
})