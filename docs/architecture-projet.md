# Architecture du projet

## Objectif du fichier

Ce fichier présente l’architecture générale du site personnel / portfolio.

Il sert à documenter la structure du site avant le développement afin d’éviter de commencer à coder sans plan clair.

L’architecture doit rester simple, lisible et adaptée à un site personnel.

---

## Type de projet

Site web personnel / portfolio.

Le site a pour objectif de présenter :

- l’identité professionnelle de Chérif ;
- son parcours informatique ;
- ses compétences techniques ;
- ses projets ;
- son parcours hors informatique ;
- son parcours d’emploi ;
- ses qualités professionnelles ;
- son CV ;
- ses moyens de contact.

---

## Technologies prévues

Choix recommandé pour le démarrage :

- React ;
- Vite ;
- CSS classique ;
- JavaScript ;
- Git / GitHub pour le versionnement ;
- PlantUML pour les diagrammes de planification ;
- Vercel ou Netlify pour le déploiement futur.

React avec Vite permet de créer une application moderne et rapide sans complexité excessive.

Le CSS classique est retenu au départ pour garder une bonne maîtrise du design et éviter d’ajouter une dépendance de style trop tôt.

---

## Structure globale des pages

La structure globale validée du site est la suivante :

```text
Accueil
├── Carrière informatique
│   ├── Compétences techniques
│   └── Portfolio / Projets
│       └── Détails d’un projet
├── Parcours hors informatique
│   ├── Parcours d’emploi
│   └── Compétences / qualités professionnelles
├── CV
└── Contact
```

---

## Diagramme de navigation des pages

Ce diagramme présente les pages principales du site et les liens de navigation entre elles.

```puml
@startuml
title Diagramme de navigation des pages - Site personnel / portfolio

rectangle "Accueil" as Accueil

rectangle "Carrière informatique" as CarriereInfo
rectangle "Compétences techniques" as CompetencesTech
rectangle "Portfolio / Projets" as Portfolio
rectangle "Détails d'un projet" as DetailsProjet

rectangle "Parcours hors informatique" as ParcoursHorsInfo
rectangle "Parcours d'emploi" as ParcoursEmploi
rectangle "Compétences / qualités professionnelles" as CompetencesPro

rectangle "CV" as CV
rectangle "Contact" as Contact

Accueil --> CarriereInfo
Accueil --> ParcoursHorsInfo
Accueil --> CV
Accueil --> Contact

CarriereInfo --> CompetencesTech
CarriereInfo --> Portfolio
Portfolio --> DetailsProjet
DetailsProjet --> Portfolio

ParcoursHorsInfo --> ParcoursEmploi
ParcoursHorsInfo --> CompetencesPro

CompetencesTech --> Portfolio
CompetencesPro --> Contact
CV --> Contact
Contact --> Accueil

@enduml
```

### Lecture du diagramme

Depuis l’accueil, le visiteur peut accéder aux grandes sections du site :

- Carrière informatique ;
- Parcours hors informatique ;
- CV ;
- Contact.

La section Carrière informatique mène vers :

- les compétences techniques ;
- le portfolio / projets ;
- les détails d’un projet.

La section Parcours hors informatique mène vers :

- le parcours d’emploi ;
- les compétences et qualités professionnelles.

---

## Diagramme de composants

Ce diagramme présente les grands composants du site, les pages principales et les blocs de contenu importants.

```puml
@startuml
title Diagramme de composants - Site personnel / portfolio

rectangle "Application du site" as App
rectangle "Mise en page commune" as Layout
rectangle "Barre de navigation" as Navigation
rectangle "Zone de contenu" as ZoneContenu
rectangle "Pied de page" as PiedPage

App --> Layout
Layout --> Navigation
Layout --> ZoneContenu
Layout --> PiedPage

rectangle "Accueil" as Accueil
rectangle "Carrière informatique" as CarriereInfo
rectangle "Parcours hors informatique" as ParcoursHorsInfo
rectangle "CV" as PageCV
rectangle "Contact" as Contact

Navigation --> Accueil
Navigation --> CarriereInfo
Navigation --> ParcoursHorsInfo
Navigation --> PageCV
Navigation --> Contact

ZoneContenu --> Accueil
ZoneContenu --> CarriereInfo
ZoneContenu --> ParcoursHorsInfo
ZoneContenu --> PageCV
ZoneContenu --> Contact

rectangle "Présentation personnelle" as Presentation
rectangle "Liens rapides" as LiensRapides

Accueil --> Presentation
Accueil --> LiensRapides

rectangle "Compétences techniques" as CompetencesTech
rectangle "Portfolio / Projets" as Portfolio
rectangle "Détails d'un projet" as DetailsProjet

CarriereInfo --> CompetencesTech
CarriereInfo --> Portfolio
Portfolio --> DetailsProjet

rectangle "Parcours d'emploi" as ParcoursEmploi
rectangle "Compétences / qualités professionnelles" as CompetencesPro

ParcoursHorsInfo --> ParcoursEmploi
ParcoursHorsInfo --> CompetencesPro

rectangle "Affichage du CV" as AffichageCV
rectangle "Téléchargement du CV" as TelechargementCV

PageCV --> AffichageCV
PageCV --> TelechargementCV

rectangle "Formulaire de contact" as FormulaireContact
rectangle "Liens professionnels" as LiensPro

Contact --> FormulaireContact
Contact --> LiensPro

Accueil --> LiensPro
PageCV --> Contact
CompetencesTech --> Portfolio
CompetencesPro --> Contact
DetailsProjet --> LiensPro

@enduml
```

### Lecture du diagramme

Le site est organisé autour d’une application principale avec une mise en page commune.

La mise en page commune contient :

- une barre de navigation ;
- une zone de contenu ;
- un pied de page.

Les pages principales sont :

- Accueil ;
- Carrière informatique ;
- Parcours hors informatique ;
- CV ;
- Contact.

Chaque page est reliée aux blocs de contenu qui la composent.

---

## Diagramme de classes conceptuel

Ce diagramme représente les objets importants du site.

Il ne représente pas encore des classes de code réelles. Il sert plutôt à comprendre les données principales du site et leurs relations.

```puml
@startuml
title Diagramme de classes conceptuel - Site personnel / portfolio

class "Site personnel" as SitePersonnel {
  nom: string
  description: string
  statut: string
}

class "Profil professionnel" as ProfilProfessionnel {
  nomComplet: string
  titreProfessionnel: string
  presentationCourte: string
  objectifProfessionnel: string
}

class "Parcours informatique" as ParcoursInformatique {
  formation: string
  domaine: string
  objectif: string
  statut: string
}

class "Parcours hors informatique" as ParcoursHorsInformatique {
  resume: string
  domaines: string
  valeurProfessionnelle: string
}

class "Projet" as Projet {
  titre: string
  description: string
  statut: string
  role: string
}

class "Competence" as Competence {
  nom: string
  categorie: string
  niveau: string
}

class "Technologie" as Technologie {
  nom: string
  type: string
}

class "Experience professionnelle" as ExperienceProfessionnelle {
  poste: string
  domaine: string
  employeur: string
  responsabilites: string
}

class "Qualite professionnelle" as QualiteProfessionnelle {
  nom: string
  description: string
}

class "CV" as CV {
  titre: string
  fichier: string
  disponible: bool
}

class "Lien professionnel" as LienProfessionnel {
  nom: string
  url: string
  type: string
}

class "Message de contact" as MessageContact {
  nomVisiteur: string
  email: string
  message: string
  dateEnvoi: string
}

SitePersonnel "1" --> "1" ProfilProfessionnel
SitePersonnel "1" --> "1" ParcoursInformatique
SitePersonnel "1" --> "1" ParcoursHorsInformatique
SitePersonnel "1" --> "1" CV
SitePersonnel "1" --> "*" LienProfessionnel

ParcoursInformatique "1" --> "*" Competence
ParcoursInformatique "1" --> "*" Projet

Projet "*" --> "*" Technologie
Projet "*" --> "*" LienProfessionnel

Competence "*" --> "*" Technologie

ParcoursHorsInformatique "1" --> "*" ExperienceProfessionnelle
ParcoursHorsInformatique "1" --> "*" QualiteProfessionnelle

CV "1" --> "*" LienProfessionnel

MessageContact "*" --> "1" SitePersonnel

@enduml
```

### Lecture du diagramme

Le site personnel contient :

- un profil professionnel ;
- un parcours informatique ;
- un parcours hors informatique ;
- un CV ;
- des liens professionnels.

Le parcours informatique contient :

- des compétences ;
- des projets.

Les projets peuvent être liés à :

- des technologies ;
- des liens professionnels comme GitHub.

Le parcours hors informatique contient :

- des expériences professionnelles ;
- des qualités professionnelles.

Le formulaire de contact est représenté par un message de contact.

---

## Organisation prévue des dossiers

L’organisation précise des dossiers de développement sera confirmée au moment du passage au code.

Pour l’instant, la structure de planification du projet est :

```text
MonSite/
├── README.md
├── ContextProjet.md
└── docs/
    ├── architecture-projet.md
    ├── fonctionnalites.md
    ├── criteres-acceptation.md
    ├── user-stories.md
    └── personas.md
```

Structure applicative prévue plus tard :

```text
src/
├── assets/
├── components/
├── data/
├── pages/
├── styles/
└── utils/
```

---

## Notes importantes

- Le diagramme de navigation sert à représenter les pages et leurs liens.
- Le diagramme de composants sert à représenter les pages, blocs de contenu et composants principaux.
- Le diagramme de classes conceptuel sert à représenter les objets importants du site.
- Aucun développement applicatif ne doit commencer dans cette étape.
- Le choix technique initial est React + Vite + CSS classique.
