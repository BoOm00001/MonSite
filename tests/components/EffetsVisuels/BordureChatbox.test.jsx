// Chérif : Ce fichier teste la bordure spécifique du futur Chatbox.
// Elle doit rester une bordure visuelle simple, sans logique de conversation ni dépendance au parcours JSON.
import { render, screen } from '@testing-library/react'
import BordureChatbox from '../../../src/components/EffetsVisuels/BordureChatbox.jsx'

describe('BordureChatbox', () => {
  // Chérif : Ce test vérifie que la bordure du Chatbox peut envelopper un contenu futur.
  // Cela prépare l'ajout des vrais éléments de chat sans modifier le moteur visuel.
  it('affiche son contenu enfant dans une bordure accessible', () => {
    render(
      <BordureChatbox>
        <p>Zone future du Chatbox</p>
      </BordureChatbox>
    )

    expect(screen.getByLabelText('Bordure visuelle du Chatbox')).toBeInTheDocument()
    expect(screen.getByText('Zone future du Chatbox')).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie que la bordure utilise bien le moteur commun CadreOrganique.
  // Il évite de recréer une logique SVG parallèle pour le Chatbox.
  it('utilise les classes du moteur organique et sa classe spécifique', () => {
    render(<BordureChatbox classeSupplementaire="variante-chatbox" />)

    const bordure = screen.getByLabelText('Bordure visuelle du Chatbox')
    expect(bordure).toHaveClass('cadre-organique')
    expect(bordure).toHaveClass('bordure-chatbox')
    expect(bordure).toHaveClass('variante-chatbox')
  })

  // Chérif : Ce test vérifie que la bordure reste purement visuelle.
  // Aucun message, formulaire, JSON ou appel backend ne doit être requis à cette étape.
  it('rend un SVG décoratif sans contenu imposé', () => {
    const { container } = render(<BordureChatbox />)

    expect(container.querySelector('svg.cadre-organique-svg')).toBeInTheDocument()
    expect(container.querySelector('path.cadre-organique-bordure')).toBeInTheDocument()
  })
})