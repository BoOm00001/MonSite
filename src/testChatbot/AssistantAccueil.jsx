import { useState } from 'react'
import LueurBordure from '../components/EffetsVisuels/LueurBordure.jsx'
import parcours from '../data/parcoursAssistantAccueil.json'

function AssistantAccueil({ sansCadre = false }) {
  const [messages, setMessages] = useState([
    { id: 'bienvenue', auteur: 'assistant', texte: parcours.messageBienvenue },
  ])
  const [brouillon, setBrouillon] = useState('')

  const envoyer = (evenement) => {
    evenement.preventDefault()
    const texte = brouillon.trim()
    if (!texte) return
    setMessages((precedents) => [
      ...precedents,
      { id: `visiteur-${precedents.length}`, auteur: 'visiteur', texte },
    ])
    setBrouillon('')
  }

  const contenuAssistant = (
    <div className="assistant-accueil-coquille">
      <header className="assistant-accueil-entete">
        <span className="assistant-accueil-pastille" aria-hidden="true" />
        <strong>Assistant d'accueil</strong>
      </header>

      <ul className="assistant-accueil-fil" aria-live="polite">
        {messages.map((message) => (
          <li
            key={message.id}
            className={`assistant-accueil-bulle assistant-accueil-bulle--${message.auteur}`}
          >
            {message.texte}
          </li>
        ))}
      </ul>

      <form className="assistant-accueil-saisie" onSubmit={envoyer}>
        <label className="visuellement-cache" htmlFor="assistant-accueil-champ">
          Votre message
        </label>
        <input
          id="assistant-accueil-champ"
          type="text"
          value={brouillon}
          onChange={(evenement) => setBrouillon(evenement.target.value)}
          placeholder="Écrivez votre message…"
          autoComplete="off"
        />
        <button type="submit" disabled={!brouillon.trim()}>
          Envoyer
        </button>
      </form>
    </div>
  )

  // Mode sans cadre : utilisé quand l'assistant est déjà entouré d'un autre
  // conteneur visuel (ex. ConteneurBordureOrganique), pour éviter un double cadre.
  if (sansCadre) {
    return (
      <section
        className="assistant-accueil assistant-accueil--sans-cadre"
        role="region"
        aria-label="Assistant d'accueil"
      >
        {contenuAssistant}
      </section>
    )
  }

  return (
    <LueurBordure
      className="assistant-accueil"
      glowColor="hsl(40deg 90% 60%)"
      role="region"
      aria-label="Assistant d'accueil"
    >
      {contenuAssistant}
    </LueurBordure>
  )
}

export default AssistantAccueil
