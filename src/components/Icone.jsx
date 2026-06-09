const tracesIcones = {
  accueil: (
    <>
      <path d="M3 10.6 12 3l9 7.6" />
      <path d="M5.5 9.5V21h13V9.5" />
      <path d="M9.5 21v-6h5v6" />
    </>
  ),
  code: (
    <>
      <path d="m9 18-6-6 6-6" />
      <path d="m15 6 6 6-6 6" />
      <path d="m14 4-4 16" />
    </>
  ),
  baseDonnees: (
    <>
      <ellipse cx="12" cy="5.5" rx="7" ry="3" />
      <path d="M5 5.5v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
      <path d="M5 11.5v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </>
  ),
  serveur: (
    <>
      <rect width="16" height="6" x="4" y="4" rx="1.5" />
      <rect width="16" height="6" x="4" y="14" rx="1.5" />
      <path d="M8 7h.01" />
      <path d="M8 17h.01" />
      <path d="M12 7h4" />
      <path d="M12 17h4" />
    </>
  ),
  portfolio: (
    <>
      <rect width="16" height="12" x="4" y="7" rx="2" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
      <path d="M4 12h16" />
      <path d="M12 11v2" />
    </>
  ),
  parcours: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.5 6h3.25A4.25 4.25 0 0 1 16 10.25v3.25" />
    </>
  ),
  fichier: (
    <>
      <path d="M7 3h6l4 4v14H7z" />
      <path d="M13 3v5h4" />
      <path d="M9.5 13h5" />
      <path d="M9.5 17h5" />
    </>
  ),
  courriel: (
    <>
      <rect width="18" height="14" x="3" y="5" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  reseau: (
    <>
      <circle cx="6" cy="7" r="2.5" />
      <circle cx="18" cy="7" r="2.5" />
      <circle cx="12" cy="17" r="2.5" />
      <path d="m8 9 2.5 5.5" />
      <path d="m16 9-2.5 5.5" />
      <path d="M8.5 7h7" />
    </>
  ),
  etincelle: (
    <>
      <path d="M12 3v5" />
      <path d="M12 16v5" />
      <path d="M3 12h5" />
      <path d="M16 12h5" />
      <path d="m5.6 5.6 3.5 3.5" />
      <path d="m14.9 14.9 3.5 3.5" />
      <path d="m18.4 5.6-3.5 3.5" />
      <path d="m9.1 14.9-3.5 3.5" />
    </>
  ),
  soleil: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </>
  ),
  lune: (
    <path d="M20.5 14.5A8.6 8.6 0 0 1 9.5 3.5 7.3 7.3 0 1 0 20.5 14.5Z" />
  ),
  fleche: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
}

function Icone({ nom, classeSupplementaire = '', titre }) {
  const traces = tracesIcones[nom] ?? tracesIcones.etincelle

  return (
    <svg
      aria-hidden={titre ? undefined : true}
      aria-label={titre}
      className={`icone ${classeSupplementaire}`.trim()}
      fill="none"
      focusable="false"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {traces}
    </svg>
  )
}

export default Icone
