// Chérif : Ce fichier teste le rendu global de l'application.
// Il vérifie que les éléments principaux de la page d'accueil restent visibles.
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Application from '../src/Application.jsx'

const selecteurActionsThematiques = [
  'button',
  'a.bouton',
  'a.header-action',
  'a.lien-navigation-laterale',
  'a[role="button"]',
].join(',')

const classesActionsThematiques = [
  'theme-button',
  'bouton',
  'header-action',
  'lien-navigation-laterale',
]

function obtenirActionsThematiques() {
  return Array.from(document.querySelectorAll(selecteurActionsThematiques))
}

function elementSuitLeTheme(element) {
  return classesActionsThematiques.some((nomClasse) => element.classList.contains(nomClasse))
}

describe('Application', () => {
  // Chérif : Ce test vérifie que la page principale affiche les zones essentielles.
  // Il évite une régression où l'en-tête, la barre latérale ou l'accueil disparaîtrait.
  it('affiche la page index statique avec ses éléments principaux', () => {
    render(<Application />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByLabelText('Navigation principale du site')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Chérif Ouattara' })).toBeInTheDocument()
    expect(screen.getByText(/Développeur junior en programmation/i)).toBeInTheDocument()
  })

  // Chérif : Ce test vérifie que le bouton de thème change l'état visuel global.
  // C'est utile pour éviter une régression du mode clair/sombre dans l'en-tête.
  it('permet de passer du thème sombre au thème clair', async () => {
    const utilisateur = userEvent.setup()

    render(<Application />)

    const coquille = document.querySelector('.coquille-application')
    expect(coquille).toHaveAttribute('data-theme', 'sombre')

    const [boutonTheme] = screen.getAllByRole('button', { name: 'Activer le thème clair' })
    await utilisateur.click(boutonTheme)

    expect(coquille).toHaveAttribute('data-theme', 'clair')
    expect(screen.getAllByRole('button', { name: 'Activer le thème sombre' }).length).toBeGreaterThan(0)
  })

  // Chérif : Ce test sert de garde pour les prochains boutons ajoutés dans l'application.
  // Si un nouveau bouton est rendu sans classe du système de thème, le test échouera pour forcer une correction.
  it('rend les boutons avec une classe compatible avec le thème actif', async () => {
    const utilisateur = userEvent.setup()

    render(<Application />)

    let actionsThematiques = obtenirActionsThematiques()

    expect(actionsThematiques.length).toBeGreaterThan(0)
    actionsThematiques.forEach((action) => {
      expect(action.closest('.coquille-application')).toHaveAttribute('data-theme', 'sombre')
      expect(elementSuitLeTheme(action)).toBe(true)
    })

    const [boutonTheme] = screen.getAllByRole('button', { name: 'Activer le thème clair' })
    await utilisateur.click(boutonTheme)

    actionsThematiques = obtenirActionsThematiques()

    actionsThematiques.forEach((action) => {
      expect(action.closest('.coquille-application')).toHaveAttribute('data-theme', 'clair')
      expect(elementSuitLeTheme(action)).toBe(true)
    })
  })

  // Chérif : Ce test vérifie la première navigation interne sans router.
  // Le bac à sable affiche maintenant la bordure Chatbox à l'intérieur du conteneur organique principal.
  it("affiche le bac à sable de l'assistant quand le bouton Accueil est cliqué", async () => {
    const utilisateur = userEvent.setup()

    render(<Application />)

    expect(screen.getByRole('heading', { name: 'Chérif Ouattara' })).toBeInTheDocument()

    await utilisateur.click(screen.getByRole('link', { name: /^Accueil$/i }))

    expect(screen.getByLabelText("Bac à sable de l'assistant d'accueil")).toBeInTheDocument()
    expect(screen.getByLabelText('Conteneur visuel organique du Chatbox')).toBeInTheDocument()
    expect(screen.getByLabelText('Bordure visuelle du Chatbox')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Chérif Ouattara' })).not.toBeInTheDocument()
  })
})