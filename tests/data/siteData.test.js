// Chérif : Ce fichier teste la structure des données statiques du portfolio.
// Il protège les informations principales du site, comme le profil, la navigation et les projets.
import {
  navItems,
  profile,
  projects,
  quickLinks,
  sectionSummaries,
  sideNavItems,
} from '../../src/data/siteData.js'

describe('données statiques du portfolio', () => {
  // Chérif : Ce test vérifie que les informations principales du profil sont présentes.
  // C'est important parce que le portfolio doit toujours afficher clairement son propriétaire et son rôle.
  it('contient le profil professionnel principal', () => {
    expect(profile).toEqual(
      expect.objectContaining({
        name: 'Chérif Ouattara',
        title: expect.stringContaining('Développeur junior'),
      }),
    )
    expect(profile.shortIntro).toContain('Cégep de Sainte-Foy')
    expect(profile.availability).not.toHaveLength(0)
  })

  // Chérif : Ce test protège la navigation supérieure.
  // Il évite une régression où les liens professionnels disparaîtraient du header.
  it('déclare les liens du header avec des libellés et des ancres', () => {
    expect(navItems).toEqual(expect.any(Array))
    expect(navItems.length).toBeGreaterThanOrEqual(3)

    for (const item of navItems) {
      expect(item.label).toEqual(expect.any(String))
      expect(item.href).toMatch(/^#/)
      expect(item.icon).toEqual(expect.any(String))
    }
  })

  // Chérif : Ce test vérifie la sidebar actuelle.
  // Il confirme que les entrées visuelles restent cohérentes avec la page index statique.
  it('déclare les entrées de sidebar sans valeur vide', () => {
    expect(sideNavItems).toEqual(expect.any(Array))
    expect(sideNavItems.map((item) => item.label)).toEqual([
      'Accueil',
      'Carrière informatique',
      'Portfolio / Projets',
      'Parcours hors informatique',
      'CV',
      'Contact',
    ])

    for (const item of sideNavItems) {
      expect(item.href).toBe('#accueil')
      expect(item.icon).toEqual(expect.any(String))
    }
  })

  // Chérif : Ce test vérifie les projets déclarés dans les données.
  // Il protège la future section portfolio, même si elle n'est pas affichée dans App pour l'instant.
  it('contient des projets structurés pour les futures sections', () => {
    expect(projects).toEqual(expect.any(Array))
    expect(projects.length).toBeGreaterThan(0)

    for (const project of projects) {
      expect(project.title).not.toHaveLength(0)
      expect(project.description).not.toHaveLength(0)
      expect(project.technologies).toEqual(expect.any(Array))
      expect(project.status).not.toHaveLength(0)
    }
  })

  // Chérif : Ce test confirme que les données prévues pour les sections futures restent sous forme de tableaux.
  // Cela évite de casser les composants non rendus qui les consommeront plus tard.
  it('garde les collections futures sous forme de tableaux', () => {
    expect(quickLinks).toEqual(expect.any(Array))
    expect(sectionSummaries).toEqual(expect.any(Array))
  })
})
