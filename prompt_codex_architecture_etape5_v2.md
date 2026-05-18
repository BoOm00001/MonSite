# Mise à jour - Étape 5 de w2 - Remplir `docs/architecture-projet.md`

## Objectif

Mettre à jour le fichier `docs/architecture-projet.md` avec l’architecture validée du site personnel / portfolio.

Cette étape correspond à l’étape 5 du workflow `w2`.

Le but est de documenter l’architecture globale du projet avant de commencer le développement.

---

# 1. Preview de `docs/architecture-projet.md`

Remplacer le contenu actuel de `docs/architecture-projet.md` par le contenu suivant :

```md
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

Les technologies exactes ne sont pas encore définitivement validées dans cette étape.

Elles devront être confirmées avant le début du développement.

Exemples possibles :

- HTML ;
- CSS ;
- JavaScript ;
- React, Vue ou autre framework si nécessaire ;
- Git / GitHub pour le versionnement ;
- PlantUML pour les diagrammes de planification.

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
nom-du-projet/
│
├── README.md
├── ContextProjPers.md
├── .gitignore
│
└── docs/
    ├── architecture-projet.md
    ├── fonctionnalites.md
    ├── user-stories.md
    └── personas.md
```

---

## Notes importantes

- Le diagramme de navigation sert à représenter les pages et leurs liens.
- Le diagramme de composants sert à représenter les pages, blocs de contenu et composants principaux.
- Le diagramme de classes conceptuel sert à représenter les objets importants du site.
- Aucun développement ne doit commencer dans cette étape.
- Les choix techniques finaux seront confirmés avant l’étape de développement.
```

---

# 2. Prompt Codex

## Objectif

Mettre à jour le fichier `docs/architecture-projet.md` avec l’architecture validée du site personnel / portfolio.

Cette mise à jour correspond à l’étape 5 du workflow `w2`.

Le fichier doit documenter :

- le type de projet ;
- la structure globale des pages ;
- le diagramme de navigation des pages ;
- le diagramme de composants ;
- le diagramme de classes conceptuel ;
- l’organisation prévue des dossiers ;
- les notes importantes avant le développement.

---

## Fichiers autorisés à modifier

```text
docs/architecture-projet.md
ContextProjPers.md
```

---

## Fichiers interdits à modifier

```text
README.md
docs/fonctionnalites.md
docs/user-stories.md
docs/personas.md
.gitignore
```

Ne pas créer de fichiers de code.

Ne pas créer de fichiers React, Vue, Angular, HTML, CSS ou JavaScript dans cette étape.

---

## Contenu validé

Remplacer le contenu actuel de `docs/architecture-projet.md` par le contenu présenté dans la section :

```text
1. Preview de docs/architecture-projet.md
```

Le contenu doit inclure les trois diagrammes PlantUML validés :

```text
1. Diagramme de navigation des pages
2. Diagramme de composants
3. Diagramme de classes conceptuel
```

---

## Mise à jour obligatoire de `ContextProjPers.md`

Après avoir modifié `docs/architecture-projet.md`, mettre aussi à jour `ContextProjPers.md`.

Ajouter une note indiquant :

- que l’étape 5 de `w2` a été complétée ;
- que le fichier `docs/architecture-projet.md` a été rempli ;
- que l’architecture globale du site personnel / portfolio a été documentée ;
- que la structure des pages validée est :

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

- que trois diagrammes ont été ajoutés :
  - diagramme de navigation des pages ;
  - diagramme de composants ;
  - diagramme de classes conceptuel ;
- que les diagrammes sont en PlantUML ;
- que les noms visibles des diagrammes sont en français ;
- qu’aucun développement n’a encore commencé ;
- que la prochaine étape prévue est :

```text
Étape 6 de w2 - Préparer le passage au développement
```

---

## Règles à respecter

- Ne pas commencer le développement.
- Ne pas créer de code.
- Ne pas créer de composants, pages ou fichiers frontend.
- Ne pas modifier `README.md`.
- Ne pas modifier `docs/fonctionnalites.md`.
- Ne pas modifier `docs/user-stories.md`.
- Ne pas modifier `docs/personas.md`.
- Ne modifier que `docs/architecture-projet.md` et `ContextProjPers.md`.
- Garder les diagrammes en français.
- Garder les diagrammes en PlantUML.
- Résumer les changements après exécution.

---

# 3. Étapes pour appliquer les changements dans Codex

1. Ouvrir le fichier `docs/architecture-projet.md`.

2. Remplacer tout son contenu actuel par le contenu validé dans la section preview.

3. Vérifier que le fichier contient bien les sections suivantes :

```text
# Architecture du projet
## Objectif du fichier
## Type de projet
## Technologies prévues
## Structure globale des pages
## Diagramme de navigation des pages
## Diagramme de composants
## Diagramme de classes conceptuel
## Organisation prévue des dossiers
## Notes importantes
```

4. Vérifier que le diagramme de navigation des pages est présent en PlantUML.

5. Vérifier que le diagramme de composants est présent en PlantUML.

6. Vérifier que le diagramme de classes conceptuel est présent en PlantUML.

7. Vérifier que les noms visibles dans les diagrammes sont en français.

8. Vérifier que la structure des pages contient :

```text
Accueil
Carrière informatique
Compétences techniques
Portfolio / Projets
Détails d’un projet
Parcours hors informatique
Parcours d’emploi
Compétences / qualités professionnelles
CV
Contact
```

9. Ouvrir le fichier `ContextProjPers.md`.

10. Ajouter une note indiquant que l’étape 5 de `w2` est terminée.

11. Mentionner dans `ContextProjPers.md` que `docs/architecture-projet.md` a été rempli avec les trois diagrammes validés.

12. Mentionner que la prochaine étape est :

```text
Étape 6 de w2 - Préparer le passage au développement
```

13. Ne modifier aucun autre fichier.

14. Ne pas commencer le développement du site.

15. Résumer clairement les fichiers modifiés et les changements effectués.
