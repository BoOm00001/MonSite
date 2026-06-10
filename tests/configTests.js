// Chérif : Ce fichier configure l'environnement global des tests.
// Il ajoute les assertions de Testing Library, comme toBeInTheDocument(),
// pour rendre les tests React plus lisibles et plus proches du comportement utilisateur.
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Chérif : Ce nettoyage force Vitest à vider le DOM après chaque test React.
// Il évite qu'un composant rendu dans un test précédent reste présent et crée des doublons dans Azure DevOps.
afterEach(() => {
  cleanup()
})
