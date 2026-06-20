# Rapport avant mise a jour du contexte

## Portee du scan

- Scan du projet utile complet, en excluant les dossiers generes ou lourds : `node_modules`, `dist`, `bin`, `obj`, `.git` et sorties temporaires.
- Contexte officiel lu en premier : `ContextProjPers.md`.
- Aucun changement fait dans `ContextProjPers.md` pour l'instant.

## Etat observe

- Branche actuelle : `Creer-valider-cadre-fluide-Chatbox-anime`.
- `git status --short` montre seulement `chatbox_crop.png` comme fichier non suivi.
- Le contexte actuel contient environ 211 lignes, donc il reste compact, mais sa section `Last changes` peut etre resserree.
- Les tests sont regroupes dans `tests/`.
- Comptage par lecture des fichiers de test : 10 fichiers de test, 39 tests declares avec `it(...)`.
- Les tests et le build n'ont pas ete relances pendant ce scan.

## Changements que je vois a appliquer dans `ContextProjPers.md`

### 1. Corriger l'etat courant

- Remplacer l'ancienne branche mentionnee par `Creer-valider-cadre-fluide-Chatbox-anime`.
- Remplacer l'ancien etat Git par : seul `chatbox_crop.png` est non suivi.
- Mettre a jour le nombre de tests documentes : 10 fichiers, 39 tests declares.
- Preciser que ce nombre vient du scan des fichiers, pas d'une relance de Vitest.

### 2. Clarifier la navigation actuelle

- `src/Application.jsx` garde l'etat `pageActive`.
- La page d'accueil principale reste `src/pages/PageAccueil.jsx`.
- Le clic sur `Accueil` dans la barre laterale active maintenant la page de test `src/testChatbot/PageTestChatbot.jsx`.
- `PageTestChatbot` sert actuellement de bac a sable visuel pour la silhouette organique du futur Chatbox.

### 3. Corriger la description du Chatbox

- `src/testChatbot/AssistantAccueil.jsx` existe toujours comme composant d'assistant local.
- Il utilise `src/data/parcoursAssistantAccueil.json`.
- Il ne depend pas encore d'un backend.
- Il n'est pas actuellement rendu par `PageTestChatbot`.
- `PageTestChatbot` affiche seulement `PageDefaut` avec `ConteneurBordureOrganique`.

### 4. Documenter le conteneur visuel organique

- `src/components/EffetsVisuels/ConteneurBordureOrganique.jsx` est un composant SVG de bordure organique.
- Il anime le trace SVG avec `requestAnimationFrame`.
- Il respecte `prefers-reduced-motion`.
- Il peut envelopper du contenu, mais il est actuellement utilise comme coquille vide de test.
- Son CSS est dans `src/styles/components/conteneurBordureOrganique.css`.
- Le CSS est importe via `src/styles/global.css`.
- Il a un test dedie dans `tests/components/EffetsVisuels/ConteneurBordureOrganique.test.jsx`.

### 5. Mettre a jour la section architecture

- Conserver la structure `src/pages` pour les pages.
- Conserver `src/components/PageAccueil` pour les sous-composants specifiques a la page d'accueil.
- Conserver `src/components/EffetsVisuels` pour les composants purement visuels comme `PixelCard`, `LueurBordure` et `ConteneurBordureOrganique`.
- Conserver `src/testChatbot` comme zone temporaire d'experimentation du futur assistant.

### 6. Mettre a jour les donnees et tests de l'assistant

- `src/data/parcoursAssistantAccueil.json` est en version `1.2`.
- Le parcours contient les objectifs, profils visiteurs, intentions, rendez-vous, questions conditionnelles et structure de sortie.
- Les tests de parcours couvrent les ids, les collections, les rendez-vous, les modes de contact et les champs prevus pour une future integration backend.

### 7. Documenter le panneau profil actuel

- `src/components/PageAccueil/PanneauProfil.jsx` charge les photos depuis `src/data/images` avec `import.meta.glob`.
- Les photos sont triees puis affichees en rotation automatique.
- Le fallback `CO` reste disponible si aucune image n'est chargee.
- Le panneau utilise `CarteCompetence` et `LueurBordure`.

### 8. Resserrer `Last changes`

- Garder seulement les changements recents utiles.
- Eviter de repeter toute l'historique de refactorisation.
- Ajouter une note compacte sur le scan actuel.

## Ce que je ne changerais pas dans le contexte

- Ne pas ajouter de longs dumps de code.
- Ne pas documenter `node_modules` ou `dist`.
- Ne pas decrire les fichiers image un par un.
- Ne pas modifier les regles projet sauf pour clarifier l'etat actuel.
- Ne pas mettre a jour `README.md` ou `docs/`.

## Points a surveiller

- `chatbox_crop.png` est non suivi : il faut decider plus tard s'il doit etre conserve, ignore ou supprime.
- `AssistantAccueil` et `ConteneurBordureOrganique` sont encore separes dans le rendu actuel.
- Le backend ASP.NET existe, mais le frontend reste la priorite actuelle et l'assistant ne l'utilise pas encore.
- Le CORS backend est permissif pour le developpement et devra etre resserre avant une vraie mise en production.

