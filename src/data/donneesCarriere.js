// Données de la page Carrière — vue constellation 3D
// Structure : noeuds (bulles de carrière) et liens (connexions entre les noeuds).
// Les positions 3D servent de placement initial dans la scène.

export const noeudsCarriere = [
  {
    id: 'informatique',
    titre: 'Informatique',
    icone: 'code',
    couleur: '#6366f1',
    position: [0, 2, 0],
    taille: 1.2,
    descriptionCourte: 'Formation et projets en programmation, bases de données et serveurs.',
    experiences: [
      {
        poste: 'Étudiant en informatique',
        lieu: 'Cégep de Sainte-Foy',
        dates: '2023 – présent',
        description:
          "Programme Techniques de l'informatique : programmation, bases de données et serveurs.",
        competences: ['C#', 'JavaScript', 'React', 'SQL', 'PHP', 'Laravel', 'Linux', 'Git'],
      },
    ],
    forces: ['Logique', 'Résolution de problèmes', 'Apprentissage rapide'],
  },
  {
    id: 'cuisine',
    titre: 'Cuisine',
    icone: 'etincelle',
    couleur: '#f59e0b',
    position: [-3, -1, 1],
    taille: 1.0,
    descriptionCourte: 'Expérience en restauration : rigueur, rapidité et travail sous pression.',
    experiences: [
      {
        poste: 'Cuisinier',
        lieu: 'Restauration',
        dates: 'Expérience professionnelle',
        description:
          'Travail en cuisine professionnelle demandant rigueur, organisation et gestion du stress.',
        competences: ["Travail d'équipe", 'Gestion du stress', 'Rapidité', 'Organisation'],
      },
    ],
    forces: ['Rigueur', 'Rapidité', 'Gestion du stress'],
  },
  {
    id: 'entretien',
    titre: 'Entretien',
    icone: 'serveur',
    couleur: '#10b981',
    position: [3, -1, -1],
    taille: 1.0,
    descriptionCourte: 'Maintenance et entretien : autonomie, fiabilité et sens du détail.',
    experiences: [
      {
        poste: "Préposé à l'entretien",
        lieu: 'Divers employeurs',
        dates: 'Expérience professionnelle',
        description:
          'Entretien de locaux et maintenance, demandant autonomie et sens des responsabilités.',
        competences: ['Autonomie', 'Fiabilité', 'Sens du détail', 'Ponctualité'],
      },
    ],
    forces: ['Autonomie', 'Fiabilité', 'Sens du détail'],
  },
  {
    id: 'responsabilites',
    titre: 'Responsabilités',
    icone: 'parcours',
    couleur: '#ec4899',
    position: [0, -3, 2],
    taille: 1.0,
    descriptionCourte: 'Rôles de confiance : gestion, supervision et prise de décisions.',
    experiences: [
      {
        poste: 'Rôles de responsabilité',
        lieu: 'Divers contextes',
        dates: 'Expérience professionnelle',
        description:
          "Postes impliquant la supervision, la gestion d'équipe et la prise de décisions.",
        competences: ['Leadership', 'Communication', 'Prise de décision', "Gestion d'équipe"],
      },
    ],
    forces: ['Leadership', 'Communication', 'Prise de décision'],
  },
]

// Liens entre les noeuds : chaque lien relie deux id de noeuds.
// Ils seront affichés comme des lignes subtiles dans la scène constellation.
export const liensCarriere = [
  { source: 'informatique', cible: 'cuisine' },
  { source: 'informatique', cible: 'entretien' },
  { source: 'informatique', cible: 'responsabilites' },
  { source: 'cuisine', cible: 'responsabilites' },
  { source: 'entretien', cible: 'responsabilites' },
]
