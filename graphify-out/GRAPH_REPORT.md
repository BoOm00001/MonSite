# Graph Report - .  (2026-06-19)

## Corpus Check
- Corpus is ~22,222 words - fits in a single context window. You may not need a graph.

## Summary
- 190 nodes · 260 edges · 22 communities (15 shown, 7 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 23 edges (avg confidence: 0.83)
- Token cost: 99,980 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Composants UI & Tests|Composants UI & Tests]]
- [[_COMMUNITY_Dependances & Build npm|Dependances & Build npm]]
- [[_COMMUNITY_Contenu & Donnees du Site|Contenu & Donnees du Site]]
- [[_COMMUNITY_Effets Bordure Animee|Effets Bordure Animee]]
- [[_COMMUNITY_Backend & Suivi Visites|Backend & Suivi Visites]]
- [[_COMMUNITY_Documentation Composants|Documentation Composants]]
- [[_COMMUNITY_Coquille App & Theme|Coquille App & Theme]]
- [[_COMMUNITY_Page Accueil & Profil|Page Accueil & Profil]]
- [[_COMMUNITY_Personas & User Stories|Personas & User Stories]]
- [[_COMMUNITY_Config Lancement Backend|Config Lancement Backend]]
- [[_COMMUNITY_Tests Parcours Assistant|Tests Parcours Assistant]]
- [[_COMMUNITY_Classe Pixel (Canvas)|Classe Pixel (Canvas)]]
- [[_COMMUNITY_Solution .NET|Solution .NET]]
- [[_COMMUNITY_Systeme de Design|Systeme de Design]]
- [[_COMMUNITY_Points d Entree React|Points d Entree React]]
- [[_COMMUNITY_Guides ProjetTests|Guides Projet/Tests]]
- [[_COMMUNITY_Parcours Assistant|Parcours Assistant]]
- [[_COMMUNITY_Section Contact|Section Contact]]
- [[_COMMUNITY_HTML Racine|HTML Racine]]
- [[_COMMUNITY_Tache Bordure Organique|Tache Bordure Organique]]

## God Nodes (most connected - your core abstractions)
1. `Icone()` - 17 edges
2. `Header()` - 8 edges
3. `Application` - 8 edges
4. `BarreLaterale()` - 7 edges
5. `CarteCompetence()` - 7 edges
6. `Pixel` - 7 edges
7. `http` - 6 edges
8. `scripts` - 6 edges
9. `BorderGlow()` - 6 edges
10. `profil` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Azure Pipelines CI Configuration` --conceptually_related_to--> `donneesSite.js - Source Unique de Données Statiques`  [INFERRED]
  D:/Perso/Portfolio/MonSite/azure-pipelines.yml → D:/Perso/Portfolio/MonSite/src/data/donneesSite.js
- `BarreLaterale test` --references--> `BarreLaterale()`  [EXTRACTED]
  tests/components/BarreLaterale.test.jsx → src/components/BarreLaterale.jsx
- `CarteCompetence test` --references--> `CarteCompetence()`  [EXTRACTED]
  tests/components/CarteCompetence.test.jsx → src/components/CarteCompetence.jsx
- `Header test` --references--> `Header()`  [EXTRACTED]
  tests/components/Header.test.jsx → src/components/Header.jsx
- `Icone test` --references--> `Icone()`  [EXTRACTED]
  tests/components/Icone.test.jsx → src/components/Icone.jsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Composants consommateurs de donneesSite.js** — donnees_site_js, header_jsx, barre_laterale_jsx, page_accueil_jsx, section_projets_jsx, liens_rapides_jsx, points_forts_profil_jsx, footer_jsx [EXTRACTED 1.00]
- **Composants animés à risques en jsdom (canvas/RAF/pointer)** — pixel_card_jsx, border_glow_jsx, texte_decrypte_jsx, vitest_jsdom_env [INFERRED 0.85]
- **Triangle Exigences: Personas → User Stories → Fonctionnalités → Critères** — docs_personas, docs_user_stories, docs_fonctionnalites, docs_criteres_acceptation [EXTRACTED 1.00]
- **Flux de suivi des visites (front -> API -> Oracle)** — monsite_api_endpoint_visites_evenements, contrats_demandesuivivisite, contrats_reponsesuivivisite, 001_creer_tables_suivi_visites_evenement_visite [INFERRED 0.85]
- **Schema Oracle de suivi des visites** — 001_creer_tables_suivi_visites_session_visiteur, 001_creer_tables_suivi_visites_onglet_application, 001_creer_tables_suivi_visites_evenement_visite [EXTRACTED 1.00]
- **Components composed by Application** — application_application, components_pixelcard_pixelcard, components_header_header, components_barrelaterale_barrelaterale, pages_pageaccueil_pageaccueil, pages_pagedefaut_pagedefaut [EXTRACTED 0.95]
- **Components sharing donneesSite navigation data** — data_donneessite_donneessite, components_header_header, components_footer_footer, components_barrelaterale_barrelaterale [INFERRED 0.95]
- **Components rendering the Icone component** — components_icone_icone, components_header_header, components_footer_footer, components_barrelaterale_barrelaterale, components_cartecompetence_cartecompetence [INFERRED 0.85]

## Communities (22 total, 7 thin omitted)

### Community 0 - "Composants UI & Tests"
Cohesion: 0.12
Nodes (18): Application, Application test, BarreLaterale(), BarreLaterale test, CarteCompetence(), CarteCompetence test, Footer(), Header() (+10 more)

### Community 1 - "Dependances & Build npm"
Cohesion: 0.09
Nodes (22): dependencies, motion, react, react-dom, devDependencies, jsdom, @testing-library/jest-dom, @testing-library/react (+14 more)

### Community 2 - "Contenu & Donnees du Site"
Cohesion: 0.20
Nodes (9): liensSociaux, forcesProfessionnelles, liensNavigation, liensNavigationLaterale, liensRapides, pointsForts, profil, projets (+1 more)

### Community 3 - "Effets Bordure Animee"
Cohesion: 0.18
Nodes (10): animateValue(), BorderGlow(), buildGlowVars(), buildGradientVars(), COLOR_MAP, GRADIENT_KEYS, GRADIENT_POSITIONS, parseHSL() (+2 more)

### Community 4 - "Backend & Suivi Visites"
Cohesion: 0.18
Nodes (11): Table evenement_visite, Hachage IP cote API (anonymisation), Table onglet_application, Table session_visiteur, Parcours assistant d'accueil (donnees), structureDonneesSortie (assistant), Politique CORS InterfacePortfolio, Endpoint GET /sante (+3 more)

### Community 5 - "Documentation Composants"
Cohesion: 0.15
Nodes (13): Azure Pipelines CI Configuration, CarteCompetence.jsx - Carte de Compétence Réutilisable, configTests.js - Configuration Globale des Tests, Couplage .coquille-application avec PixelCard, donneesSite.js - Source Unique de Données Statiques, LiensRapides.jsx - Accès Rapide et Forces, PageAccueil.jsx - Page d'Accueil, PanneauProfil.jsx - Panneau Visuel du Profil (+5 more)

### Community 6 - "Coquille App & Theme"
Cohesion: 0.21
Nodes (5): PixelCard(), VARIANTS, Application(), classesActionsThematiques, selecteurActionsThematiques

### Community 7 - "Page Accueil & Profil"
Cohesion: 0.25
Nodes (6): styles, TexteDecrypte(), PanneauProfil(), PanneauProfil test, PageAccueil(), PageAccueil test

### Community 8 - "Personas & User Stories"
Cohesion: 0.31
Nodes (10): Architecture du Projet - Site Personnel, Critères d'Acceptation des Fonctionnalités, Fonctionnalités du Site Personnel, Personas - Visiteurs du Portfolio, User Stories - Besoins des Visiteurs, Persona - Développeur Senior / Gestionnaire Technique, Persona - Employeur Hors Informatique, Persona - Recruteur TI (+2 more)

### Community 9 - "Config Lancement Backend"
Cohesion: 0.20
Nodes (9): ASPNETCORE_ENVIRONMENT, applicationUrl, commandName, dotnetRunMessages, environmentVariables, launchBrowser, profiles, http (+1 more)

### Community 10 - "Tests Parcours Assistant"
Cohesion: 0.22
Nodes (6): contextesRendezVousAttendus, etapesAttendues, intentionsAttendues, modesContactAttendus, profilsAttendus, questionsRendezVousAttendues

### Community 12 - "Solution .NET"
Cohesion: 0.50
Nodes (3): net10.0, MonSite.Api, Microsoft.NET.Sdk.Web

### Community 13 - "Systeme de Design"
Cohesion: 0.67
Nodes (3): Accent rouge unique de marque, Glassmorphism + double theme, Systeme de design Portfolio

## Knowledge Gaps
- **72 isolated node(s):** `net10.0`, `Microsoft.NET.Sdk.Web`, `$schema`, `commandName`, `dotnetRunMessages` (+67 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Icone()` connect `Composants UI & Tests` to `Contenu & Donnees du Site`, `Page Accueil & Profil`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Why does `Pixel` connect `Classe Pixel (Canvas)` to `Coquille App & Theme`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Why does `BorderGlow()` connect `Effets Bordure Animee` to `Page Accueil & Profil`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Icone()` (e.g. with `BarreLaterale()` and `CarteCompetence()`) actually correct?**
  _`Icone()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `Header()` (e.g. with `Application` and `Footer()`) actually correct?**
  _`Header()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `Application` (e.g. with `BarreLaterale()` and `Header()`) actually correct?**
  _`Application` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `BarreLaterale()` (e.g. with `Application` and `Icone()`) actually correct?**
  _`BarreLaterale()` has 2 INFERRED edges - model-reasoned connections that need verification._