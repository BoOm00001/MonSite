# Contexte du projet

## Objectif du projet

Créer un site personnel / portfolio professionnel pour présenter le profil de Chérif, son parcours, ses compétences, ses projets et ses moyens de contact.

Le site doit appuyer une recherche de stage ou d’emploi, autant dans le domaine informatique que dans un contexte professionnel plus général.

## Description générale

Le projet est un portfolio web clair, artistique et professionnel.

Il doit permettre à plusieurs types de visiteurs de comprendre rapidement :

- qui est Chérif ;
- son parcours informatique ;
- ses compétences techniques ;
- ses projets ;
- son parcours hors informatique ;
- ses qualités professionnelles ;
- ses liens professionnels ;
- les moyens de le contacter.

## Problème à résoudre

Un recruteur ou un employeur consulte souvent un profil rapidement. Le site doit donc présenter les informations essentielles de façon structurée, crédible et facile à parcourir.

Le projet doit éviter d’être seulement un CV en ligne. Il doit aussi démontrer une démarche professionnelle : analyse, planification, documentation, architecture et qualité de présentation.

## Valeur du projet pour mon portfolio

Ce projet permet de démontrer :

- ma capacité à créer une interface web professionnelle ;
- ma capacité à structurer un projet avant de coder ;
- ma capacité à documenter les besoins et l’architecture ;
- ma capacité à présenter mes compétences et mes projets ;
- ma créativité ;
- ma rigueur comme Développeur / Analyste junior.

## Technologies utilisées

Choix validé pour le démarrage :

- React ;
- Vite ;
- CSS classique ;
- JavaScript ;
- Git / GitHub ;
- PlantUML pour les diagrammes ;
- Vercel ou Netlify pour le déploiement futur.

### Justification du choix technique

React avec Vite permet de créer un portfolio moderne, rapide et bien structuré sans complexité excessive.

Le CSS classique est utilisé au départ pour garder le contrôle sur le design, éviter d’ajouter une dépendance trop tôt et montrer une bonne compréhension des bases du style web.

## Structure du projet

Structure actuelle :

```text
MonSite/
├── README.md
├── ContextProjet.md
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── components/
│   ├── data/
│   └── styles/
└── docs/
    ├── architecture-projet.md
    ├── fonctionnalites.md
    ├── criteres-acceptation.md
    ├── user-stories.md
    └── personas.md
```

## Décisions techniques importantes

| Date | Décision | Raison |
|---|---|---|
| 2026-05-21 | Utiliser React + Vite | Créer une application web moderne, rapide et adaptée à un portfolio. |
| 2026-05-21 | Utiliser CSS classique au départ | Garder le projet simple, maîtrisable et lisible. |
| 2026-05-21 | Créer une page d’accueil statique en premier | Valider la structure, le ton et la direction visuelle avant les pages détaillées. |

## Fonctionnalités prévues

- Présenter mon identité professionnelle.
- Présenter une direction artistique personnelle.
- Présenter mes projets.
- Présenter mes compétences techniques.
- Permettre de me contacter.
- Ajouter des liens vers GitHub et LinkedIn.
- Prévoir une version responsive du site.
- Prévoir une section CV.
- Ajouter des statistiques anonymes de visite plus tard, si le besoin est confirmé.

## Fonctionnalités terminées

- Structure documentaire initiale créée.
- Personas définis.
- User stories définies.
- Fonctionnalités principales listées.
- Architecture de navigation et diagrammes PlantUML préparés.
- Choix technique initial défini.
- Structure React + Vite créée.
- Première version statique de la page d’accueil créée.

## Description des composants

Le projet utilise React avec des composants fonctionnels.

### App

**Rôle :**  
Composant racine de l’application. Il assemble la page d’accueil avec la navigation, les sections principales et le pied de page.

### Navbar

**Rôle :**  
Affiche l’identité du site et les liens de navigation principaux.

### Hero

**Rôle :**  
Affiche la première impression du portfolio : nom, titre, texte de présentation, appels à l’action et visuel de profil.

### ProfileHighlights

**Rôle :**  
Présente trois forces du profil : développement web, analyse et parcours polyvalent.

### QuickLinks

**Rôle :**  
Propose des accès rapides vers les grandes sections du site.

### FeaturedProjects

**Rôle :**  
Affiche les projets mis en avant sur la page d’accueil.

### ContactPreview

**Rôle :**  
Présente une première zone de contact avec liens professionnels à compléter.

### Footer

**Rôle :**  
Affiche les informations finales du site.

## Données importantes

### siteData.js

**Rôle :**  
Centralise les données affichées sur l’accueil : profil, navigation, forces, liens rapides, projets et qualités professionnelles.

## Description des méthodes ou fonctions importantes

Aucune fonction métier complexe n’est encore créée.

Les fonctions actuelles sont des composants React fonctionnels qui retournent du JSX.

## Problèmes rencontrés

- Le serveur Vite et le build ont besoin d’exécuter `esbuild`, ce qui a nécessité une exécution hors sandbox.
- Certains liens sont temporaires : courriel, GitHub, LinkedIn et CV.

## Solutions appliquées

- Installation des dépendances npm React/Vite.
- Création de la structure applicative React.
- Création d’une première page d’accueil responsive.
- Vérification avec `npm run build`.
- Vérification visuelle dans le navigateur local.

## Prochaines étapes

- Remplacer les liens temporaires GitHub, LinkedIn et courriel.
- Ajouter les vrais projets à afficher.
- Créer les sections détaillées : compétences, parcours, CV et contact.
- Ajuster la direction visuelle avec les contenus réels.

## Notes importantes

Ce fichier doit être mis à jour lorsqu’une décision technique, une fonctionnalité, un composant important, une fonction importante ou un problème significatif est ajouté au projet.
