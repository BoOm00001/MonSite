// Données de la page Carrière — les 4 grandes catégories d'expériences
// Chaque catégorie contient ses expériences détaillées (poste, lieu, dates, responsabilités).

export const categoriesCarriere = [
  {
    id: 'informatique',
    titre: 'Informatique',
    icone: 'code',
    couleur: '#6366f1',
    descriptionCourte: 'Formation et projets en programmation, bases de donnees et serveurs.',
    experiences: [
      {
        poste: 'Etudiant en informatique',
        lieu: 'Cegep de Sainte-Foy',
        dates: '2023 - present',
        description: 'Programme Techniques de l\'informatique : programmation, bases de donnees et serveurs.',
        competences: ['C#', 'JavaScript', 'React', 'SQL', 'PHP', 'Laravel', 'Linux', 'Git'],
      },
    ],
  },
  {
    id: 'cuisine',
    titre: 'Cuisine',
    icone: 'etincelle',
    couleur: '#f59e0b',
    descriptionCourte: 'Experience en restauration : rigueur, rapidite et travail sous pression.',
    experiences: [
      {
        poste: 'Cuisinier',
        lieu: 'Restauration',
        dates: 'Experience professionnelle',
        description: 'Travail en cuisine professionnelle demandant rigueur, organisation et gestion du stress.',
        competences: ['Travail d\'equipe', 'Gestion du stress', 'Rapidite', 'Organisation'],
      },
    ],
  },
  {
    id: 'entretien',
    titre: 'Entretien',
    icone: 'serveur',
    couleur: '#10b981',
    descriptionCourte: 'Maintenance et entretien : autonomie, fiabilite et sens du detail.',
    experiences: [
      {
        poste: 'Prepose a l\'entretien',
        lieu: 'Divers employeurs',
        dates: 'Experience professionnelle',
        description: 'Entretien de locaux et maintenance, demandant autonomie et sens des responsabilites.',
        competences: ['Autonomie', 'Fiabilite', 'Sens du detail', 'Ponctualite'],
      },
    ],
  },
  {
    id: 'responsabilites',
    titre: 'Responsabilites',
    icone: 'parcours',
    couleur: '#ec4899',
    descriptionCourte: 'Roles de confiance : gestion, supervision et prise de decisions.',
    experiences: [
      {
        poste: 'Roles de responsabilite',
        lieu: 'Divers contextes',
        dates: 'Experience professionnelle',
        description: 'Postes impliquant la supervision, la gestion d\'equipe et la prise de decisions.',
        competences: ['Leadership', 'Communication', 'Prise de decision', 'Gestion d\'equipe'],
      },
    ],
  },
]
