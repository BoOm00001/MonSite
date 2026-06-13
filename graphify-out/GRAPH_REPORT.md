# Graph Report - .  (2026-06-13)

## Corpus Check
- Corpus is ~17,496 words - fits in a single context window. You may not need a graph.

## Summary
- 149 nodes · 210 edges · 17 communities (15 shown, 2 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.79)
- Token cost: 12,500 input · 2,800 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]

## God Nodes (most connected - your core abstractions)
1. `Icone()` - 9 edges
2. `Application.jsx - Composant Racine React` - 8 edges
3. `donneesSite.js - Source Unique de Données Statiques` - 8 edges
4. `Pixel` - 7 edges
5. `Icone.jsx - Bibliothèque d'Icônes SVG` - 7 edges
6. `http` - 6 edges
7. `scripts` - 6 edges
8. `profil` - 5 edges
9. `User Stories - Besoins des Visiteurs` - 5 edges
10. `PageAccueil.jsx - Page d'Accueil` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Azure Pipelines CI Configuration` --conceptually_related_to--> `donneesSite.js - Source Unique de Données Statiques`  [INFERRED]
  azure-pipelines.yml → src/data/donneesSite.js
- `Architecture du Projet - Site Personnel` --conceptually_related_to--> `Application.jsx - Composant Racine React`  [INFERRED]
  docs/architecture-projet.md → src/Application.jsx
- `Application.jsx - Composant Racine React` --implements--> `Couplage .coquille-application avec PixelCard`  [INFERRED]
  src/Application.jsx → CLAUDE.md
- `ResumeDerniereTache - Last Task Summary` --references--> `PanneauProfil.jsx - Panneau Visuel du Profil`  [EXTRACTED]
  ResumeDerniereTache.md → src/components/PageAccueil/PanneauProfil.jsx
- `index.html - Point d'entrée HTML` --references--> `Application.jsx - Composant Racine React`  [EXTRACTED]
  index.html → src/Application.jsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Composants consommateurs de donneesSite.js** — donnees_site_js, header_jsx, barre_laterale_jsx, page_accueil_jsx, section_projets_jsx, liens_rapides_jsx, points_forts_profil_jsx, footer_jsx [EXTRACTED 1.00]
- **Triangle Exigences: Personas → User Stories → Fonctionnalités → Critères** — docs_personas, docs_user_stories, docs_fonctionnalites, docs_criteres_acceptation [EXTRACTED 1.00]
- **Composants animés à risques en jsdom (canvas/RAF/pointer)** — pixel_card_jsx, border_glow_jsx, texte_decrypte_jsx, vitest_jsdom_env [INFERRED 0.85]

## Communities (17 total, 2 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.12
Nodes (24): ApercuContact.jsx - Section Contact CTA, Application.jsx - Composant Racine React, Azure Pipelines CI Configuration, BarreLaterale.jsx - Navigation Latérale, BorderGlow.jsx - Effet Bordure Lumineuse, CarteCompetence.jsx - Carte de Compétence Réutilisable, configTests.js - Configuration Globale des Tests, Couplage .coquille-application avec PixelCard (+16 more)

### Community 1 - "Community 1"
Cohesion: 0.09
Nodes (22): dependencies, motion, react, react-dom, devDependencies, jsdom, @testing-library/jest-dom, @testing-library/react (+14 more)

### Community 2 - "Community 2"
Cohesion: 0.23
Nodes (8): forcesProfessionnelles, liensNavigation, liensNavigationLaterale, liensRapides, pointsForts, profil, projets, resumesSections

### Community 3 - "Community 3"
Cohesion: 0.20
Nodes (6): BarreLaterale(), Icone(), iconesCouleurFixe, iconesRemplies, tracesIcones, viewBoxParIcone

### Community 4 - "Community 4"
Cohesion: 0.23
Nodes (4): Header(), PixelCard(), VARIANTS, Application()

### Community 5 - "Community 5"
Cohesion: 0.24
Nodes (7): BorderGlow(), buildGlowVars(), buildGradientVars(), COLOR_MAP, GRADIENT_KEYS, GRADIENT_POSITIONS, parseHSL()

### Community 6 - "Community 6"
Cohesion: 0.29
Nodes (5): CarteCompetence(), styles, TexteDecrypte(), PanneauProfil(), PageAccueil()

### Community 7 - "Community 7"
Cohesion: 0.31
Nodes (10): Architecture du Projet - Site Personnel, Critères d'Acceptation des Fonctionnalités, Fonctionnalités du Site Personnel, Personas - Visiteurs du Portfolio, User Stories - Besoins des Visiteurs, Persona - Développeur Senior / Gestionnaire Technique, Persona - Employeur Hors Informatique, Persona - Recruteur TI (+2 more)

### Community 8 - "Community 8"
Cohesion: 0.20
Nodes (9): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, profiles, http (+1 more)

### Community 10 - "Community 10"
Cohesion: 0.50
Nodes (3): net10.0, MonSite.Api, Microsoft.NET.Sdk.Web

## Knowledge Gaps
- **46 isolated node(s):** `net10.0`, `Microsoft.NET.Sdk.Web`, `$schema`, `commandName`, `dotnetRunMessages` (+41 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pixel` connect `Community 9` to `Community 4`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Why does `Application.jsx - Composant Racine React` connect `Community 0` to `Community 7`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Why does `Icone()` connect `Community 3` to `Community 2`, `Community 4`, `Community 6`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Application.jsx - Composant Racine React` (e.g. with `Couplage .coquille-application avec PixelCard` and `Architecture du Projet - Site Personnel`) actually correct?**
  _`Application.jsx - Composant Racine React` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `net10.0`, `Microsoft.NET.Sdk.Web`, `$schema` to the rest of the system?**
  _46 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.12318840579710146 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._