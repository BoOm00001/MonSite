export default function ConteneurChatbot({
  children,
  classeSupplementaire = '',
  etiquette = 'Conteneur du chatbot',
}) {
  return (
    <section
      className={`conteneur-chatbot ${classeSupplementaire}`.trim()}
      aria-label={etiquette}
    >
      <div className="conteneur-chatbot-effet" aria-hidden="true" />

      <div className="conteneur-chatbot-contenu">
        {children}
      </div>
    </section>
  )
}