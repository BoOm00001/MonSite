// Chérif : Ce fichier teste la structure des données statiques du portfolio.
// Il protège les informations principales du site, comme le profil, la navigation et les projets.
import {
  forcesProfessionnelles,
  liensNavigation,
  liensNavigationLaterale,
  liensRapides,
  profil,
  projets,
  resumesSections,
} from '../../src/data/donneesSite.js'

describe('données statiques du portfolio', () => {
  // Chérif : Ce test vérifie que les informations principales du profil sont présentes.
  // C'est important parce que le portfolio doit toujours afficher clairement son propriétaire et son rôle.
  it('contient le profil professionnel principal', () => {
    expect(profil).toEqual(
      expect.objectContaining({
        nom: 'Chérif Ouattara',
        titre: expect.stringContaining('Développeur junior'),
      }),
    )
    expect(profil.courtePresentation).toContain('Cégep de Sainte-Foy')
    expect(profil.disponibilite).not.toHaveLength(0)
  })

  // Chérif : Ce test protège la navigation supérieure.
  // Il évite une régression où les liens professionnels disparaîtraient de l'en-tête.
  it("déclare les liens de l'en-tête avec des libellés et des ancres", () => {
    expect(liensNavigation).toEqual(expect.any(Array))
    expect(liensNavigation.length).toBeGreaterThanOrEqual(3)

    for (const lienNavigation of liensNavigation) {
      expect(lienNavigation.libelle).toEqual(expect.any(String))
      expect(lienNavigation.lien).toMatch(/^#/)
      expect(lienNavigation.icone).toEqual(expect.any(String))
    }
  })

  // Chérif : Ce test vérifie la barre latérale actuelle.
  // Il confirme que les entrées visuelles restent cohérentes avec la page index statique.
  it('déclare les entrées de barre latérale sans valeur vide', () => {
    expect(liensNavigationLaterale).toEqual(expect.any(Array))
    expect(liensNavigationLaterale.map((lienNavigation) => lienNavigation.libelle)).toEqual([
      'Accueil',
      'Carrière informatique',
      'Portfolio / Projets',
      'Parcours hors informatique',
      'CV',
      'Contact',
    ])

    for (const lienNavigation of liensNavigationLaterale) {
      expect(lienNavigation.lien).toBe('#accueil')
      expect(lienNavigation.icone).toEqual(expect.any(String))
    }
  })

  // Chérif : Ce test vérifie les projets déclarés dans les données.
  // Il protège la future section portfolio, même si elle n'est pas affichée dans Application pour l'instant.
  it('contient des projets structurés pour les futures sections', () => {
    expect(projets).toEqual(expect.any(Array))
    expect(projets.length).toBeGreaterThan(0)

    for (const projet of projets) {
      expect(projet.titre).not.toHaveLength(0)
      expect(projet.description).not.toHaveLength(0)
      expect(projet.technologies).toEqual(expect.any(Array))
      expect(projet.statut).not.toHaveLength(0)
    }
  })

  // Chérif : Ce test confirme que les données prévues pour les sections futures restent sous forme de tableaux.
  // Cela évite de casser les composants non rendus qui les consommeront plus tard.
  it('garde les collections futures sous forme de tableaux', () => {
    expect(liensRapides).toEqual(expect.any(Array))
    expect(resumesSections).toEqual(expect.any(Array))
    expect(forcesProfessionnelles).toEqual(expect.any(Array))
  })
})
