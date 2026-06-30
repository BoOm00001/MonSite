# ContextProjPers.md

## Project goal

Créer un site personnel / portfolio professionnel pour Chérif Ouattara.
Le site doit présenter clairement le profil, les compétences, les projets, le parcours et les liens de contact à un recruteur, employeur, professeur ou développeur senior.

Objectif technique à moyen terme : frontend portfolio + API C# + future base Oracle pour suivre les visites avec prudence.

## Current stack

- Frontend : React 19, Vite 7, JavaScript, CSS classique découpé.
- Animation/UI : `motion`, `PixelCard`, `LueurBordure`, `TexteDecrypte`, `CadreOrganique`, `CadreForme`, `ConteneurBordureOrganique`, `ConteneurChatbot`.
- Tests frontend : Vitest, jsdom, React Testing Library, `@testing-library/jest-dom`, `user-event`.
- Backend : ASP.NET Core Web API C# dans `backend/MonSite.Api`.
- Base prévue : Oracle, scripts SQL dans `BD/`.
- CI/CD : Azure DevOps via `azure-pipelines.yml`.
- Données frontend : statiques dans `src/data/donneesSite.js`, `src/data/parcoursAssistantAccueil.json` et `src/data/cv.json`; aucun fetch pour l'instant.
- Scripts npm : `dev`, `build`, `preview`, `test`, `test:run`.

## Important architecture

```text
MonSite/
├── BD/
├── backend/MonSite.Api/
├── design-system/
├── docs/
├── src/
│   ├── Application.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── components/
│   │   ├── EffetsVisuels/
│   │   ├── PageAccueil/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── BarreLaterale.jsx
│   │   ├── CarteCompetence.jsx
│   │   └── Icone.jsx
│   ├── contextes/
│   │   └── NavigationContext.jsx
│   ├── data/
│   ├── pages/
│   ├── styles/
│   └── testChatbot/
└── tests/
```

Exclure des scans ordinaires : `.git/`, `node_modules/`, `dist/`, `bin/`, `obj/`, `graphify-out/`, caches et artifacts générés.

## Important files

- `src/main.jsx` : point d'entrée React; importe `Application` et `src/styles/global.css`.
- `src/Application.jsx` : coquille principale, thème et `pageActive` (maintenant via `NavigationContext`), `PixelCard`, `Header`, `BarreLaterale`, pages.
- `src/App.jsx` : alias de compatibilité qui réexporte `Application`.
- `src/contextes/NavigationContext.jsx` : contexte React partagé; expose `pageActive` et `definirPageActive`; gère le `hashchange` global.
- `src/pages/PageAccueil.jsx` : page index statique actuelle avec `TexteDecrypte`, CTA et `PanneauProfil`.
- `src/pages/PageCV.jsx` : page CV; lit `src/data/cv.json`; affiche l'en-tête avec trois informations rapides et leurs icônes SVG.
- `src/pages/PageDefaut.jsx` : gabarit réutilisable de page standard avec `children` et `etiquette`.
- `src/testChatbot/PageTestChatbot.jsx` : catalogue visuel des formes; le carré sert actuellement d'essai avec un remplissage blanc animé.
- `src/testChatbot/AssistantAccueil.jsx` : composant d'assistant local basé sur `parcoursAssistantAccueil.json`; pas relié au backend et pas actuellement rendu par `PageTestChatbot`.
- `src/components/Header.jsx` : marque `CO`, nom, liens GitHub/LinkedIn/CV, bouton thème, bouton contact.
- `src/components/BarreLaterale.jsx` : navigation latérale/horizontale responsive; accepte `auChoixNavigation`.
- `src/components/PageAccueil/PanneauProfil.jsx` : panneau visuel de profil avec photos en rotation via `import.meta.glob`, `CarteCompetence` et `LueurBordure`.
- `src/components/EffetsVisuels/CadreOrganique.jsx` : moteur SVG réutilisable pour bordures organiques; reçoit chemin, viewBox, largeur, ratio, couleurs, durée et enfants.
- `src/components/EffetsVisuels/formesOrganiques.js` : catalogue SVG des formes organique, rectangle, carré, triangle, rond et ovale.
- `src/components/EffetsVisuels/ConteneurBordureOrganique.jsx` : composant public conservé; utilise `CadreOrganique` avec la forme principale.
- `src/components/EffetsVisuels/CadreForme.jsx` : wrapper qui sélectionne une forme du catalogue et configure `CadreOrganique`.
- `src/components/EffetsVisuels/ConteneurChatbot.jsx` : base simple et séparée du futur chatbot; accepte `children`, `classeSupplementaire` et `etiquette`.
- `src/components/EffetsVisuels/PixelCard.jsx` : canvas interactif global.
- `src/components/EffetsVisuels/LueurBordure.jsx` : cadre lumineux interactif.
- `src/components/EffetsVisuels/TexteDecrypte.jsx` : texte animé avec `motion/react`.
- `src/components/Icone.jsx` : bibliothèque SVG inline; inclut notamment React, C#, Python, GitHub, LinkedIn.
- `src/data/donneesSite.js` : source unique des contenus statiques frontend (nav, profil, projets, etc.).
- `src/data/cv.json` : données du CV de Chérif (identite, coordonnees, entete, resume, competences, experiences, formation, langues). Champ `meta` inclus pour versionnage. Source de vérité abstraite, réutilisable hors `PageCV`.
- `src/data/parcoursAssistantAccueil.json` : parcours initial de l'assistant d'accueil, version `1.2`.
- `src/styles/global.css` : importe base, layout, thème, responsive, CSS composants et CSS pages.
- `tests/configTests.js` : setup Vitest + jest-dom + `cleanup()` global.
- `design-system/MASTER.md` : source de vérité design.

## API contracts

Backend minimal dans `backend/MonSite.Api/Programme.cs` :

- `GET /sante` répond `{ etat: "ok", service: "MonSite.Api" }`.
- `POST /api/visites/evenements` reçoit `DemandeSuiviVisite` et répond `202 Accepted` avec `ReponseSuiviVisite`.

Contrat `DemandeSuiviVisite` : `TypeEvenement`, `CodeOnglet`, `CheminPage`, `LibelleClique`, `CleVisiteur`, `MetadonneesJson`.
Contrat `ReponseSuiviVisite` : `Accepte`, `Message`.

CORS est permissif en développement; à resserrer avant production.

## Data model

Script Oracle : `BD/001_creer_tables_suivi_visites.sql`.
Tables prévues : `session_visiteur`, `onglet_application`, `evenement_visite`.
L'IP brute ne doit pas être stockée; l'API devra calculer un hash plus tard.

## UI behavior

- SPA Vite React sans router externe; `Application` gère une navigation locale minimale avec `pageActive`.
- Page d'accueil normale : `PageAccueil`.
- Clic sur le lien latéral `Accueil` : affiche `PageTestChatbot`, bac à sable de bordures organiques.
- `PageTestChatbot` affiche le catalogue `CadreForme`; seul le carré possède temporairement un fond blanc pour valider la synchronisation avec la bordure.
- Thème par défaut : `sombre`; bouton pour basculer vers `clair`.
- Couleur principale : rouge.
- Header : desktop avec liens pro + contact; sous les breakpoints, version compacte sans menu burger.
- Sidebar : desktop fixe à gauche; sous `1150px`, barre horizontale sticky; sous `640px`, mode compact.
- Footer : infos profil + liens pro GitHub/LinkedIn.
- Accueil : salutation et nom animés via `TexteDecrypte`; présentation et CTA en texte brut.
- Panneau profil : photos de profil en fondu toutes les 5 s depuis `src/data/images/`, fallback `CO` si besoin.
- `CadreOrganique` fournit le SVG décoratif, le halo, la bordure rouge pulsée et le contenu au-dessus; pas de morphing avancé, pas de points internes, pas de canvas.
- `ConteneurBordureOrganique` garde son nom/API, mais ne contient plus directement le gros SVG; les chemins vivent dans `formesOrganiques.js`.
- `CadreForme` expose six formes; le moteur actif synchronise le remplissage, la bordure et la poignée pendant l'ondulation.
- `ConteneurChatbot` reste une base simple séparée, pas encore intégrée à une page.

## CSS organization

- `src/styles/global.css` importe tout le CSS global.
- Base/layout/theme/responsive sont séparés.
- CSS composants : `src/styles/components/*.css`, importés via `global.css`; aucun composant n'importe son CSS directement.
- CSS organique générique : `cadreOrganique.css`; ajustements par forme dans `cadreForme.css`, puis styles des conteneurs spécifiques.
- CSS pages : `src/styles/pages/pageAccueil.css`, `pageDefaut.css`, `pageCarriere.css` et `pageCV.css`.
- `pageCV.css` contient les styles de la section en-tête CV (surtitre, titre, sous-titre, description, pills d'info).
- Les règles responsive globales sont surtout dans `responsive.css`.

## Tests

- Tests regroupés dans `tests/`; aucun `.test.*` dans `src/`.
- Suite actuelle : 17 fichiers, 71 tests.
- Couverture utile : `Application`, `Header`, `BarreLaterale`, `Icone`, `CarteCompetence`, `PanneauProfil`, `CadreOrganique`, `CadreForme`, `ConteneurBordureOrganique`, `ConteneurChatbot`, `PageAccueil`, `donneesSite`, `parcoursAssistantAccueil`.
- `npm run test:run` exécute Vitest en jsdom.
- Warnings jsdom `HTMLCanvasElement.getContext()` liés à `PixelCard` connus et non bloquants.
- Dernière validation connue : test ciblé `CadreOrganique` (9 tests), suite complète (17 fichiers/71 tests) et build Vite réussis le 2026-06-30.

## Project rules

- Répondre en français quand l'utilisateur écrit en français.
- Lire `ContextProjPers.md` avant les tâches projet.
- Ne pas scanner tout le dépôt par défaut, sauf demande explicite.
- Garder `ContextProjPers.md` compact : pas de logs longs, pas de secrets, pas de dumps de code.
- Ne pas modifier `README.md` ou `docs/` sauf demande explicite.
- Ne pas committer ni pousser sans demande explicite.
- Après changement significatif de code : lancer `npm run test:run` et `npm run build` si pertinent.
- Après intervention importante : consigner le changement dans `ContextProjPers.md`.
- Ne pas ajouter de dépendance inutile.
- Préserver une identité moderne, professionnelle, artistique et sérieuse.
- Les icônes doivent rester cohérentes avec le système SVG inline.

## Decisions already made

- Projet frontend : Vite React SPA, pas Next.js.
- Données frontend actuelles : statiques, pas de fetch.
- Backend C# : pont futur entre frontend et Oracle.
- Base Oracle : prévue dans Docker, pas encore reliée au backend.
- Header/Footer peuvent garder des noms anglais.
- Les effets visuels vivent dans `src/components/EffetsVisuels/` avec noms français; leur CSS reste centralisé dans `src/styles/components/`.
- La page d'accueil vit dans `src/pages/PageAccueil.jsx`.
- Les cartes de compétence utilisent `CarteCompetence`, pas `MetriqueProfil`.
- `CadreOrganique` est le moteur actif et `CadreForme` le wrapper multi-formes; une copie autonome existe dans `src/components/CadreForme/` et sera synchronisée après validation de l'essai.
- `ConteneurChatbot` est une base séparée à intégrer plus tard.

## Current state

- Branche active : `sauvegarde/refactor-constellation-3d`.
- Navigation : `NavigationContext` gère `pageActive` globalement; `Header` et `BarreLaterale` consomment le contexte et appliquent la classe `.actif` (rouge) sur le lien de la page courante.
- Page CV : accessible via le bouton CV (header + barre latérale); affiche la section en-tête lue depuis `src/data/cv.json`.
- Essai en cours : carré blanc dans `PageTestChatbot`; remplissage, bordure et poignée partagent le même tracé animé.
- Frontend : tests et build réussis.
- Placeholders encore présents : `contact@example.com`, vrais liens GitHub/LinkedIn dans `donneesSite.js`.

## Next tasks

- Valider visuellement le carré blanc, puis synchroniser la copie autonome de `CadreOrganique` si l'essai est concluant.
- Peupler les prochaines sections de `PageCV` (résumé, compétences, expériences, formation).
- Remplacer les placeholders `contact@example.com` et liens pro dans `donneesSite.js`.
- Intégrer plus tard le vrai contenu du Chatbox.
- Ajouter la persistance Oracle dans l'API C#.
- Resserrer CORS avant production.

## Last changes

- 2026-06-30 : Premier essai de remplissage animé sur le carré; `CadreOrganique` synchronise désormais fond, bordure et poignée, avec test dédié. Validation : 17 fichiers/71 tests et build réussis.
- 2026-06-28 : Remplacement des puces de l'en-tête CV par des icônes SVG sémantiques (localisation, opportunité et code); ajout des tests `PageCV` et `Icone`. Validation : 17 fichiers/60 tests et build Vite réussis.
- 2026-06-28 : Création de `NavigationContext` (contexte React global); refactor `Header`, `BarreLaterale`, `Application` et `PageAccueil` pour consommer le contexte. Classe `.actif` CSS appliquée dynamiquement sur le lien de la page courante (rouge permanent, même style que hover). Tous les liens de navigation fonctionnent via le hashchange.
- 2026-06-28 : Création de `PageCV` et de `src/data/cv.json` (données CV abstraites avec `meta`, `identite`, `coordonnees`, `entete`, etc.). Section en-tête affichée. CSS dans `src/styles/pages/pageCV.css`.
- 2026-06-20 : Extraction d'un moteur SVG réutilisable `CadreOrganique`, déplacement des chemins dans `formesOrganiques.js`, refactor de `ConteneurBordureOrganique` pour utiliser ce moteur, création de `BordureChatbox` et affichage temporaire `ConteneurBordureOrganique > BordureChatbox` dans `PageTestChatbot`. Validation `npm run test:run` et `npm run build`.
- 2026-06-20 : Ajout de `ConteneurChatbot` comme base visuelle simple et séparée du futur chatbot; `ConteneurBordureOrganique` reste inchangé comme conteneur organique du box. Ajout du CSS `conteneurChatbot.css`, import global et tests dédiés.
- 2026-06-20 : Scan utile du projet et réécriture compacte de `ContextProjPers.md`; correction des infos périmées sur branche, tests, `PageTestChatbot`, `AssistantAccueil` et `ConteneurBordureOrganique`.
- 2026-06-20 : `PanneauProfil` utilise les photos depuis `src/data/images/` via `import.meta.glob`, en rotation/fondu toutes les 5 s avec fallback `CO`.
- 2026-06-19 : Refactor effets visuels dans `src/components/EffetsVisuels/` et CSS centralisé dans `src/styles/components/`.
- 2026-06-19 : Ajout du parcours assistant `src/data/parcoursAssistantAccueil.json` et des tests associés.
- 2026-06-19 : Ajout de `PageDefaut`, navigation locale, responsive header/sidebar/footer, tests unitaires et système de design.

## Note de cadrage technique : Page Carrière 3D Constellation

**Objectif** : Choisir l'approche technologique pour la scène 3D de la page Carrière (vue constellation).

**Options évaluées** :
1. **React avec CSS 3D** : Très léger, mais limité pour la vraie 3D spatiale (gestion de la caméra complexe, absence de z-depth réel).
2. **Three.js brut** : Puissant, mais intégration complexe avec le cycle de vie React (refs lourdes, nettoyage manuel).
3. **React Three Fiber (R3F) + Drei** : L'écosystème Three.js nativement adapté à React. Permet de gérer la scène via des composants, avec de nombreux helpers (`OrbitControls`, `Html`, caméras prêtes à l'emploi via Drei).
4. **React Force Graph 3D** : Idéal pour des gros graphes de données, mais moins flexible pour le design sur-mesure d'une scène spatiale personnalisée.
5. **Import de scène Blender (.glb)** : Trop rigide pour une première approche de constellation générée dynamiquement à partir de données. Utile plus tard pour des modèles complexes, mais pas pour le conteneur principal interactif.

**Recommandation retenue** : **React Three Fiber (R3F) + `@react-three/drei`**
- **Pourquoi** : Offre la flexibilité totale de Three.js avec la syntaxe déclarative de React. Drei fournit tous les outils (caméras, contrôles, overlays) pour accélérer le développement tout en gardant une intégration React propre.
- **Risques** : Poids du bundle (`three` est lourd) - Un système générique `Constellation3D` a été créé pour être réutilisable dans plusieurs sections (Carrière, Projets, etc.).
- Un système générique `Constellation3D` a été créé pour être réutilisable dans plusieurs sections (Carrière, Projets, etc.).
- Les dépendances `three`, `@react-three/fiber` et `@react-three/drei` sont installées et testées.
- La première scène 3D vide est intégrée dans la `PageCarriere`. Elle s'affiche en plein écran (arrière-plan total, sans marges ni texte superposé pour le moment).
- La scène utilise un Canvas R3F transparent, avec une caméra (fov 50), des contrôles orbitaux (`OrbitControls`).
- **Gestion du thème** : Le système 3D est parfaitement intégré au thème global du site. L'état du thème est passé depuis `Application.jsx` jusqu'à `EclairageConstellation3D.jsx` pour modifier dynamiquement la couleur du brouillard et l'intensité des lumières.
- Un composant `EtoilesOnde3D` a été créé pour remplacer l'arrière-plan par un nuage d'étoiles (InstancedMesh, jusqu'à 8000 étoiles en thème sombre) s'illuminant avec un effet de vague radiale venant du centre. La logique mathématique de la vague a été ajustée pour avoir une apparition fluide (croissance de 0 à 1) au moment de l'impact, imitant fidèlement l'ancien composant `PixelCard`.
- `PixelCard` reste présent globalement pour le moment mais est occulté sur les pages 3D.

*Prochaines étapes logiques (Sprint 1)* :
- Implémenter les nœuds interactifs et les liens à partir de données réelles pour peupler la Constellation (Carrière et Portfolio).
- Finaliser les animations de zoom et les détails de chaque domaine technique.
