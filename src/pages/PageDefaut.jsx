// Gabarit d'une page standard du site : section pleine largeur (enveloppe-section)
// réutilisable comme base pour n'importe quelle page. On lui passe son contenu via
// `children` et une étiquette accessible via `etiquette`.
function PageDefaut({ children, etiquette = 'Page par défaut' }) {
  return (
    <section className="page-defaut enveloppe-section" aria-label={etiquette}>
      {children}
    </section>
  )
}

export default PageDefaut
