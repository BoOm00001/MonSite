import AssistantAccueil from './AssistantAccueil.jsx'

// Page bac à sable : héberge l'assistant d'accueil (chatbot) pour le tester
// isolément, sans le reste du contenu de la page d'accueil.
function PageDefaut() {
  return (
    <section className="page-defaut enveloppe-section" aria-label="Bac à sable de l'assistant d'accueil">
      <AssistantAccueil />
    </section>
  )
}

export default PageDefaut
