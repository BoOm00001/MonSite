# ContexteTestsAccueil.md

Contexte technique complet du frontend et des tests existants pour générer de nouveaux tests unitaires et de composants pour la page d'accueil.

---

## État du dépôt

```
Branche : fonctionnel
```

```
 M package-lock.json
 M package.json
 M src/Application.jsx
 M src/components/BarreLaterale.jsx
 D src/components/BarreNavigation.jsx
 M src/components/Icone.jsx
 D src/components/PiedPage.jsx
 D src/components/ProjetsEnAvant.jsx
 D src/components/SectionAccueil.jsx
 M src/data/donneesSite.js
 M src/styles/global.css
 M tests/components/BarreLaterale.test.jsx
 D tests/components/BarreNavigation.test.jsx
 M tests/components/Icone.test.jsx
 D tests/components/SectionAccueil.test.jsx
 M tests/data/donneesSite.test.js
?? src/components/BorderGlow.jsx
?? src/components/CarteCompetence.jsx
?? src/components/Footer.jsx
?? src/components/Header.jsx
?? src/components/PageAccueil/
?? src/components/PixelCard.jsx
?? src/components/TexteDecrypte.jsx
?? src/pages/
?? src/styles/base.css
?? src/styles/components/
?? src/styles/layout.css
?? src/styles/pages/
?? src/styles/responsive.css
?? src/styles/theme.css
?? tests/components/Header.test.jsx
?? tests/pages/
```

Plusieurs fichiers modifiés et non suivis, résultat d'un refactoring en cours. Pas de conflit.

---

## Configuration des tests

### Framework et environnement

| Élément | Valeur |
|---|---|
| Framework de test | Vitest 4.1.7 |
| Environnement de test | jsdom 29.1.1 |
| Globals | `true` (`describe`, `it`, `expect`, `vi` disponibles sans import) |
| Pool | `vmThreads` |
| Fichier de setup | `tests/configTests.js` |
| Plugin Vite | `@vitejs/plugin-react` |

### Scripts npm disponibles

| Script | Commande |
|---|---|
| `dev` | `vite` |
| `build` | `vite build` |
| `preview` | `vite preview` |
| `test` | `vitest tests --environment jsdom` (watch mode) |
| `test:run` | `vitest run tests --environment jsdom` (exécution unique) |

### Librairies de test disponibles

| Librairie | Version |
|---|---|
| `@testing-library/react` | ^16.3.2 |
| `@testing-library/jest-dom` | ^6.9.1 (matchers : `toBeInTheDocument`, etc.) |
| `@testing-library/user-event` | ^14.6.1 |
| `jsdom` | ^29.1.1 |
| `vitest` | ^4.1.7 |

### Cleanup après chaque test

✅ Oui — `tests/configTests.js` importe `cleanup` depuis `@testing-library/react` et l'appelle dans `afterEach(() => cleanup())`.

---

## Composants principaux — Analyse détaillée

### 1. `src/Application.jsx`

- **Rôle** : Composant racine. Gère l'état global du thème (`sombre`/`clair`) et compose le layout : PixelCard en arrière-plan, Header, BarreLaterale, contenu principal (PageAccueil).
- **Props reçues** : Aucune (composant racine).
- **Textes visibles importants** : Aucun directement rendu.
- **Liens importants** : Aucun.
- **Boutons importants** : Aucun directement ; délègue le basculement de thème au Header.
- **Rôles ARIA importants** : `<main>` enveloppe le contenu.
- **Comportements interactifs** : `useState('sombre')` pour le thème ; `basculerTheme` bascule entre `'sombre'` et `'clair'` ; `data-theme={themeActuel}` sur le `<div>` racine pilote le CSS.
- **Dépendances internes** : `BarreLaterale`, `Header`, `PageAccueil`, `PixelCard`.
- **Risques / particularités** :
  - PixelCard est rendu en arrière-plan au niveau applicatif — risque de performance (canvas animé globalement).
  - La classe `.coquille-application` est utilisée par PixelCard pour attacher des listeners souris (couplage fort).
  - Une seule page (`PageAccueil`) — pas de routing.

---

### 2. `src/components/Header.jsx`

- **Rôle** : En-tête du site avec barre de navigation, marque, liens, bouton de thème et action de contact.
- **Props reçues** : `auChangementTheme` (function — callback de bascule), `theme` (string — thème actuel).
- **Textes visibles importants** : `"CO"` (sigle), `profil.nom` (`"Chérif Ouattara"`), `"Sombre"` / `"Clair"` (texte du bouton de thème), `"Me contacter"`.
- **Liens importants** :
  - Marque `href="#accueil"` avec `aria-label="Retour à l'accueil"`.
  - Liens de navigation depuis `liensNavigation` : `"GitHub"`, `"LinkedIn"`, `"CV"` (tous pointent vers `#accueil` — placeholders).
  - `mailto:contact@example.com` pour « Me contacter ».
- **Boutons importants** : Bouton de thème `<button>` avec `aria-label` dynamique (`"Activer le thème sombre"` / `"Activer le thème clair"`), `aria-pressed`, `type="button"`.
- **Rôles ARIA importants** : `<nav aria-label="Navigation supérieure">`, `aria-pressed` sur le bouton de thème, `aria-label` sur le lien marque.
- **Comportements interactifs** : Clic sur le bouton de thème appelle `auChangementTheme`. L'icône bascule entre `'lune'` et `'soleil'`.
- **Dépendances internes** : `Icone`, données de `donneesSite.js` (`liensNavigation`, `profil`).
- **Risques / particularités** :
  - `mailto:contact@example.com` est un placeholder.
  - Tous les `liensNavigation` pointent vers `#accueil`.
  - Les clés React utilisent `lienNavigation.libelle` — doivent être uniques.

---

### 3. `src/components/BarreLaterale.jsx`

- **Rôle** : Barre de navigation latérale avec liens icône+texte.
- **Props reçues** : Aucune.
- **Textes visibles importants** : `"Accueil"`, `"Carrière"`, `"Portfolio"`, `"Parcours"`, `"CV"`, `"Contact"`.
- **Liens importants** : 6 ancres — **toutes pointent vers `#accueil`** (placeholders).
- **Rôles ARIA importants** : `<aside aria-label="Navigation principale du site">`, ligne décorative `<div aria-hidden="true">`.
- **Comportements interactifs** : Navigation par ancre seulement.
- **Dépendances internes** : `Icone`, données de `donneesSite.js` (`liensNavigationLaterale`).
- **Risques / particularités** :
  - Tous les 6 liens sont des placeholders vers `#accueil`.
  - Le `<nav>` à l'intérieur du `<aside>` n'a pas d'`aria-label` propre (l'`<aside>` le porte).

---

### 4. `src/pages/PageAccueil.jsx`

- **Rôle** : Page d'accueil — salutation animée via TexteDecrypte, nom, titre, présentation, boutons CTA et panneau de profil.
- **Props reçues** : Aucune.
- **Textes visibles importants** : `"Bonjour, comment ça va ?"` (salutation animée), `profil.disponibilite`, `profil.nom` (animé), `profil.titre`, `profil.courtePresentation`, `"Voir mes projets"`, `"Me contacter"`.
- **Liens importants** : `href="#accueil"` (Voir mes projets), `mailto:contact@example.com` (Me contacter).
- **Boutons importants** : Deux `<a>` stylisés en boutons CTA.
- **Rôles ARIA importants** : `<section id="accueil">`, `<div aria-label="Actions principales">`.
- **Comportements interactifs** : Animation périodique TexteDecrypte toutes les 10 secondes sur la salutation et le nom.
- **Dépendances internes** : `TexteDecrypte`, `Icone`, `PanneauProfil`, données de `donneesSite.js`.
- **Risques / particularités** :
  - TexteDecrypte utilise `motion/react` — peut nécessiter des mocks en jsdom.
  - Le texte animé est rendu via `<span aria-hidden="true">` + un `<span>` screen-reader-only — les requêtes de test doivent cibler le bon élément.

---

### 5. `src/components/PageAccueil/PanneauProfil.jsx`

- **Rôle** : Panneau visuel avec `BorderGlow`, carte centrale circulaire (initiales CO, nom), et deux cartes de compétences (React, Python) positionnées en diagonale.
- **Props reçues** : Aucune.
- **Textes visibles importants** : `"CO"`, `"Chérif Ouattara"`, `"React"`, `"Interface Vite"`, `"Python"`, `"Scripts et automation"`.
- **Rôles ARIA importants** : `aria-label="Résumé visuel du profil"` sur le `BorderGlow`.
- **Comportements interactifs** : BorderGlow suit le curseur avec un effet lumineux.
- **Dépendances internes** : `CarteCompetence`, `BorderGlow`.
- **Risques / particularités** :
  - BorderGlow utilise `pointer events` et `requestAnimationFrame` — potentiellement fragile en jsdom.
  - Aucun test direct pour ce composant actuellement.

---

### 6. `src/components/PageAccueil/SectionProjets.jsx`

- **Rôle** : Grille de cartes de projets.
- **Props reçues** : Aucune.
- **Textes visibles importants** : `"Portfolio"` (surtitre), `"Projets mis en avant."` (h2), `"Détails à venir"` (lien), titres/catégories/statuts/descriptions dynamiques.
- **Liens importants** : Chaque projet a `<a href="#contact">Détails à venir</a>`.
- **Rôles ARIA importants** : `<section id="projets">`, chaque projet est un `<article>`.
- **Dépendances internes** : `Icone`, données de `donneesSite.js` (`projets`).
- **Risques / particularités** :
  - Les clés React utilisent `projet.titre` — doivent être uniques.
  - Tous les liens « Détails à venir » pointent vers `#contact`.
  - Aucun test direct actuellement.

---

### 7. `src/components/CarteCompetence.jsx`

- **Rôle** : Carte réutilisable affichant une icône, un titre et une description de compétence.
- **Props reçues** : `icone` (string), `titre` (string), `description` (string), `classeSupplementaire` (string, défaut `''`).
- **Textes visibles importants** : `titre` (dans `<strong>`), `description` (dans `<span>`).
- **Rôles ARIA importants** : Aucun rôle explicite.
- **Dépendances internes** : `Icone`.
- **Risques / particularités** :
  - Composant simple (16 lignes) mais aucun test direct.
  - La classe supplémentaire contrôle le positionnement (ex: `competence-haut-droite`).

---

### 8. `src/components/Icone.jsx`

- **Rôle** : Bibliothèque d'icônes SVG inline. Rend une icône par nom depuis un dictionnaire statique.
- **Props reçues** : `nom` (string), `classeSupplementaire` (string, défaut `''`), `titre` (string, optionnel).
- **Rôles ARIA importants** :
  - `aria-hidden="true"` quand pas de `titre` (icône décorative).
  - `aria-label={titre}` quand `titre` est fourni.
  - `focusable="false"` toujours.
- **Dépendances internes** : Aucune (autonome).
- **Risques / particularités** :
  - Fallback silencieux vers `etincelle` si le nom est inconnu.
  - Icônes remplies (`github`, `linkedin`) utilisent `fill="currentColor"`.
  - Icônes à couleur fixe (`react`, `reactBleu`) avec `#53C1DE`.
  - ViewBox personnalisé `0 0 32 32` pour `react` et `reactBleu`, `0 0 24 24` pour les autres.
  - 18 noms d'icônes définis.

---

### 9. `src/components/BorderGlow.jsx`

- **Rôle** : Wrapper décoratif ajoutant un effet de bordure lumineuse suivant le curseur.
- **Props reçues** : `children`, `className`, `edgeSensitivity`, `glowColor`, `backgroundColor`, `borderRadius`, `glowRadius`, `glowIntensity`, `coneSpread`, `animated` (boolean), `colors` (array), `fillOpacity`.
- **Comportements interactifs** : `onPointerMove` suit le curseur ; animation de balayage au montage quand `animated=true`.
- **Dépendances internes** : CSS `borderGlow.css`.
- **Risques / particularités** :
  - Utilise `performance.now()` et `requestAnimationFrame` — pas de nettoyage pour `animateValue` (fuite mémoire potentielle au démontage).
  - `setTimeout` non nettoyé au démontage.
  - `parseHSL` utilise regex avec fallback — fragile si format inattendu.
  - Aucun test direct.

---

### 10. `src/components/PixelCard.jsx`

- **Rôle** : Fond animé de pixels sur un `<canvas>`, déclenché par survol et focus.
- **Props reçues** : `variant` (string, défaut `'default'`), `gap`, `speed`, `colors` (string, hex séparés par virgules), `noFocus` (boolean), `className`, `children`.
- **Rôles ARIA importants** : `tabIndex={0}` par défaut (focusable), sauf si `noFocus` (`tabIndex={-1}`).
- **Comportements interactifs** : `onMouseEnter/Leave`, `onFocus/Blur`, `ResizeObserver`, `prefers-reduced-motion`.
- **Dépendances internes** : CSS `pixelCard.css`, requête `document.querySelector('.coquille-application')`.
- **Risques / particularités** :
  - Performance : potentiellement des milliers d'objets Pixel.
  - Couplage fort avec `.coquille-application`.
  - `HTMLCanvasElement.getContext()` non implémenté en jsdom — messages d'avertissement dans les tests.
  - Aucun test direct.

---

### 11. `src/components/TexteDecrypte.jsx`

- **Rôle** : Texte animé avec effet de décryptage progressif, utilisant `motion/react`.
- **Props reçues** : `text`, `speed`, `maxIterations`, `sequential`, `revealDirection`, `useOriginalCharsOnly`, `characters`, `className`, `parentClassName`, `encryptedClassName`, `animateOn`, `clickMode`, `loopInterval`.
- **Comportements interactifs** : Animation au survol, au clic, ou à l'entrée en vue. Boucle périodique avec `loopInterval`. Modes : `hover`, `click` (once/toggle), `view`, `inViewHover`.
- **Dépendances internes** : `motion` (Framer Motion).
- **Risques / particularités** :
  - Composant complexe (388 lignes).
  - Utilise `IntersectionObserver` — disponible en jsdom mais peut nécessiter un mock.
  - Le texte visible est dans un `<span aria-hidden="true">` avec des `<span>` par caractère — les requêtes `getByText` voient le `<span>` screen-reader-only.
  - Aucun test direct.

---

### 12. `src/components/ApercuContact.jsx`

- **Rôle** : Section de contact avec liens CTA pour courriel, GitHub et LinkedIn.
- **Props reçues** : Aucune.
- **Textes visibles importants** : `"Contact"`, `"Discutons d'une opportunité, d'un projet ou d'une collaboration."`, `"Envoyer un courriel"`, `"GitHub"`, `"LinkedIn"`.
- **Liens importants** :
  - `mailto:contact@example.com` — placeholder.
  - `href="#projets"` pour GitHub — placeholder avec `aria-label="Lien GitHub à compléter"`.
  - `href="#contact"` pour LinkedIn — placeholder avec `aria-label="Lien LinkedIn à compléter"`.
- **Rôles ARIA importants** : `aria-label` sur les liens placeholder, `id="contact"`.
- **Dépendances internes** : `Icone`.
- **Risques / particularités** : Tous les liens sont des placeholders. Aucun test direct.

---

### 13. `src/components/LiensRapides.jsx`

- **Rôle** : Section d'accès rapide avec tags de forces professionnelles, grille de liens rapides et résumés de sections.
- **Props reçues** : Aucune.
- **Textes visibles importants** : `"Accès rapide"`, `"Les chemins importants pour comprendre mon profil."`, labels dynamiques des forces, titres/descriptions des liens rapides et résumés.
- **Liens importants** : Cartes de liens vers `#carriere`, `#projets`, `#cv`, `#contact`.
- **Rôles ARIA importants** : `<div aria-label="Qualités professionnelles">`, `<div aria-label="Sections prévues">`, `id="acces-rapide"`, chaque résumé est un `<article>` avec son propre `id`.
- **Dépendances internes** : `Icone`, données de `donneesSite.js`.
- **Risques / particularités** : `aria-label` sur des `<div>` non-landmark. Aucun test direct.

---

### 14. `src/components/PointsFortsProfil.jsx`

- **Rôle** : Section de points forts du profil en grille.
- **Props reçues** : Aucune.
- **Textes visibles importants** : `"Profil"`, `"Un profil junior structure, polyvalent et oriente projet."` (⚠️ accents manquants : « structuré », « orienté »), titres et descriptions dynamiques.
- **Rôles ARIA importants** : `<section id="competences">`, chaque point fort est un `<article>`.
- **Dépendances internes** : Données de `donneesSite.js` (`pointsForts`).
- **Risques / particularités** : Typo dans le h2 (accents manquants). Aucun test direct.

---

### 15. `src/components/Footer.jsx`

- **Rôle** : Pied de page simple avec nom et rôle.
- **Props reçues** : Aucune.
- **Textes visibles importants** : `"Chérif Ouattara - Portfolio personnel"`, `"Développeur junior"`.
- **Rôles ARIA importants** : `<footer>`.
- **Dépendances internes** : Données de `donneesSite.js` (`profil`).
- **Risques / particularités** : Très minimal — pas d'année de copyright, pas de liens. Aucun test direct.

---

### 16. `src/data/donneesSite.js`

- **Rôle** : Fichier central de données statiques — profil, liens de navigation, projets, sections, forces.
- **Exports** :
  - `profil` : nom, titre, bio courte, localisation, disponibilité.
  - `liensNavigation` : 3 liens d'en-tête (GitHub, LinkedIn, CV) — tous `href="#accueil"` (placeholders).
  - `liensNavigationLaterale` : 6 liens de sidebar — tous `href="#accueil"`.
  - `liensRapides` : 5 cartes d'accès rapide.
  - `projets` : 3 projets avec catégories, descriptions, technologies, statuts, icônes.
  - `resumesSections` : 3 résumés (Carrière, Parcours, CV).
  - `forcesProfessionnelles` : 6 labels (Rigueur, Fiabilité, Curiosité, Autonomie, Adaptation, Communication claire).
  - `pointsForts` : 3 forces du profil (Développement web, Analyse, Parcours polyvalent).
- **Risques / particularités** :
  - Beaucoup de liens placeholders.
  - 2/3 projets ont des technologies `"À définir"`.
  - Aucune URL externe réelle.
  - Toutes les références d'icônes doivent correspondre aux clés de `Icone.jsx`.

---

## Tests existants — Analyse détaillée

### 1. `tests/Application.test.jsx` (2 tests)

| Test | Ce qu'il vérifie |
|---|---|
| `affiche la page index statique avec ses éléments principaux` | Banner role, nav aria-label, heading "Chérif Ouattara", texte du sous-titre |
| `permet de passer du thème sombre au thème clair` | Clic sur bouton de thème → `data-theme` passe de "sombre" à "clair", label du bouton change |

**Bien couvert** : Rendu global du layout, bascule sombre→clair.

**Pas encore couvert** :
- Bascule inverse (clair→sombre)
- Thème par défaut est `sombre` au rendu initial (testé implicitement seulement)
- PixelCard se rend dans Application
- Présence du landmark `<main>`
- Bascules multiples successives
- Accessibilité clavier pour le bouton de thème

---

### 2. `tests/components/Header.test.jsx` (2 tests)

| Test | Ce qu'il vérifie |
|---|---|
| `affiche le nom, les liens professionnels et le bouton de contact` | Texte du nom, liens GitHub/LinkedIn/CV, href mailto |
| `appelle le callback de thème au clic` | Clic sur bouton de thème → callback appelé une fois |

**Bien couvert** : Liens de navigation, mailto, callback de thème.

**Pas encore couvert** :
- Label du bouton de thème change selon le prop `theme`
- `aria-pressed` sur le bouton de thème
- Rendu des icônes dans les liens
- Sigle `"CO"` affiché
- `aria-label="Navigation supérieure"` sur le `<nav>`
- `aria-label="Retour à l'accueil"` sur le lien marque
- Rendu avec `theme="clair"`

---

### 3. `tests/components/BarreLaterale.test.jsx` (2 tests)

| Test | Ce qu'il vérifie |
|---|---|
| `affiche les options de navigation visuelle` | 6 liens présents : Accueil, Carrière, Portfolio, Parcours, CV, Contact |
| `garde des destinations cohérentes pour les liens principaux` | Accueil href `#accueil`, CV href `#accueil`, Contact href `#accueil` ou `mailto:` |

**Bien couvert** : Labels de navigation, destinations clés.

**Pas encore couvert** :
- `aria-label="Navigation principale du site"` sur `<aside>`
- Ligne décorative avec `aria-hidden="true"`
- Icônes rendues dans chaque lien
- Carrière, Portfolio, Parcours href (seulement 3/6 testés)

---

### 4. `tests/components/Icone.test.jsx` (3 tests)

| Test | Ce qu'il vérifie |
|---|---|
| `rend une icône connue sans erreur` | Icône "accueil" : aria-label et présence SVG |
| `rend une icône de secours pour un nom inconnu` | Nom inconnu → fallback SVG rendu |
| `rend les icônes personnalisées React, C# et Python` | react/reactBleu/csharp/python : labels, viewBox reactBleu, nombre de SVG |

**Bien couvert** : Rendu d'icônes connues, fallback, icônes tech custom, viewBox.

**Pas encore couvert** :
- `aria-hidden="true"` quand pas de `titre`
- `fill="currentColor"` pour icônes remplies (github, linkedin)
- `stroke="currentColor"` pour icônes non remplies
- `classeSupplementaire` prop
- `focusable="false"` sur tous les SVG
- Icônes à couleur fixe (react, reactBleu) : pas de stroke, pas de fill override

---

### 5. `tests/pages/PageAccueil.test.jsx` (3 tests)

| Test | Ce qu'il vérifie |
|---|---|
| `affiche le nom, le titre et la présentation professionnelle` | Heading, titre professionnel, Cégep |
| `affiche les boutons principaux` | Lien "Voir mes projets" href, lien "Me contacter" mailto |
| `affiche le profil et les cartes de compétences` | Initiales "CO", nom, "React", "Python" |

**Bien couvert** : Identité, boutons CTA, cartes de compétences.

**Pas encore couvert** :
- TexteDecrypte : rendu de "Bonjour, comment ça va ?"
- `profil.disponibilite` ("Ouvert aux stages et opportunités junior")
- `id="accueil"` sur la section
- `aria-label="Actions principales"`
- Icônes dans les boutons CTA
- PanneauProfil / BorderGlow rendus

---

### 6. `tests/data/donneesSite.test.js` (5 tests)

| Test | Ce qu'il vérifie |
|---|---|
| `contient le profil professionnel principal` | profil.nom, titre, courtePresentation, disponibilite |
| `déclare les liens de l'en-tête avec des libellés et des ancres` | liensNavigation tableau, ≥3 items, chacun a libelle/lien/icone |
| `déclare les entrées de barre latérale sans valeur vide` | liensNavigationLaterale labels exacts, tous liens `#accueil`, tous ont icone |
| `contient des projets structurés pour les futures sections` | projets tableau, >0 items, chacun a titre/description/technologies/statut |
| `garde les collections futures sous forme de tableaux` | liensRapides/resumesSections/forcesProfessionnelles sont des tableaux |

**Bien couvert** : Structure du profil, liens de navigation, projets.

**Pas encore couvert** :
- `profil.localisation`
- Export `pointsForts` (existe mais non importé/testé)
- Structure des items de `liensRapides` (titre, texte, lien, icone)
- Structure des items de `resumesSections` (id, titre, texte, icone)
- Valeurs de `forcesProfessionnelles`
- Champs `icone` et `categorie` des projets
- Labels exacts de `liensNavigation` (GitHub, LinkedIn, CV)

---

## Doublons inter-fichiers identifiés

| Assertion | Fichiers où elle apparaît |
|---|---|
| Heading `"Chérif Ouattara"` | Application.test, Header.test, PageAccueil.test |
| Texte `"Développeur junior"` | Application.test, PageAccueil.test |
| Lien `"Me contacter"` | Header.test, PageAccueil.test |
| Labels de navigation latérale | BarreLaterale.test, donneesSite.test |

Ces doublons sont acceptables car ils testent à des niveaux différents (intégration vs. composant vs. données).

---

## Composants sans aucun test

| Composant | Fichier | Complexité |
|---|---|---|
| **CarteCompetence** | `src/components/CarteCompetence.jsx` | Simple (16 lignes) |
| **Footer** | `src/components/Footer.jsx` | Simple (13 lignes) |
| **PanneauProfil** | `src/components/PageAccueil/PanneauProfil.jsx` | Simple (35 lignes) |
| **SectionProjets** | `src/components/PageAccueil/SectionProjets.jsx` | Moyen (38 lignes) |
| **ApercuContact** | `src/components/ApercuContact.jsx` | Moyen (33 lignes) |
| **LiensRapides** | `src/components/LiensRapides.jsx` | Moyen (39 lignes) |
| **PointsFortsProfil** | `src/components/PointsFortsProfil.jsx` | Simple (23 lignes) |
| **TexteDecrypte** | `src/components/TexteDecrypte.jsx` | Complexe (388 lignes) |
| **BorderGlow** | `src/components/BorderGlow.jsx` | Complexe (163 lignes) |
| **PixelCard** | `src/components/PixelCard.jsx` | Complexe (278 lignes) |

---

## Tests automatiques recommandés

### `tests/Application.test.jsx`

| Nom du test | Ce qu'il vérifie | Pourquoi | Requête recommandée |
|---|---|---|---|
| `bascule le thème de clair vers sombre` | Clic inverse (clair→sombre) après un premier clic | Vérifie le cycle complet du toggle | `userEvent.click`, `getByRole('button')` |
| `démarre avec le thème sombre par défaut` | `data-theme="sombre"` au rendu initial sans interaction | Protège le contrat de thème initial | `getByRole`, vérification d'attribut |
| `contient le landmark main` | `<main>` est rendu | Protège la structure accessible | `getByRole('main')` |

### `tests/components/Header.test.jsx`

| Nom du test | Ce qu'il vérifie | Pourquoi | Requête recommandée |
|---|---|---|---|
| `affiche le sigle CO` | Le texte "CO" est visible | Protège l'identité de la marque | `getByText('CO')` |
| `affiche aria-pressed sur le bouton de thème` | `aria-pressed` est `"false"` avec thème sombre, `"true"` avec thème clair | Protège l'accessibilité du toggle | `getByRole('button')`, vérification d'attribut |
| `affiche le bon label de thème selon le prop` | Label "Activer le thème clair" (sombre) vs "Activer le thème sombre" (clair) | Protège l'info accessible | `getByRole('button', { name: ... })` |
| `rend la navigation supérieure accessible` | `<nav>` a `aria-label="Navigation supérieure"` | Protège la structure accessible | `getByRole('navigation', { name: ... })` |
| `rend le lien marque vers l'accueil` | Lien avec `aria-label="Retour à l'accueil"` et `href="#accueil"` | Protège le lien de retour | `getByRole('link', { name: ... })` |

### `tests/components/BarreLaterale.test.jsx`

| Nom du test | Ce qu'il vérifie | Pourquoi | Requête recommandée |
|---|---|---|---|
| `rend le aside avec le bon aria-label` | `<aside>` a `aria-label="Navigation principale du site"` | Protège le landmark accessible | `getByLabelText(...)` |
| `tous les liens pointent vers une ancre valide` | Les 6 liens ont un `href` qui commence par `#` | Protège contre des liens cassés | `getByRole('link')`, vérification d'attribut |
| `rend une icône SVG dans chaque lien` | Chaque lien contient un `<svg>` | Protège l'intégrité visuelle | `within(link).getByRole` ou query SVG |

### `tests/components/Icone.test.jsx`

| Nom du test | Ce qu'il vérifie | Pourquoi | Requête recommandée |
|---|---|---|---|
| `rend aria-hidden quand pas de titre` | `aria-hidden="true"` sans prop `titre` | Protège l'accessibilité des icônes décoratives | `getByRole`, vérification d'attribut |
| `rend fill currentColor pour les icônes remplies` | `github` et `linkedin` ont `fill="currentColor"` | Protège l'adaptation au thème | `render`, query SVG path |
| `rend focusable false sur tous les SVG` | Attribut `focusable="false"` | Protège contre le focus parasite | `render`, vérification d'attribut |
| `applique la classe supplémentaire` | `classeSupplementaire="ma-classe"` se retrouve dans le className | Protège la prop de personnalisation | `render`, vérification de classe |

### `tests/pages/PageAccueil.test.jsx`

| Nom du test | Ce qu'il vérifie | Pourquoi | Requête recommandée |
|---|---|---|---|
| `affiche la disponibilité professionnelle` | Le texte de `profil.disponibilite` est visible | Protège l'info de recrutement | `getByText(...)` |
| `rend la section avec id accueil` | La `<section>` a `id="accueil"` | Protège la navigation par ancre | `document.getElementById` ou query |
| `affiche la salutation animée` | Le texte "Bonjour, comment ça va ?" est dans le DOM (via screen-reader span) | Protège le texte d'accueil | `getByText(...)` |
| `affiche les descriptions des compétences` | "Interface Vite" et "Scripts et automation" sont visibles | Protège les détails des cartes | `getByText(...)` |

### `tests/data/donneesSite.test.js`

| Nom du test | Ce qu'il vérifie | Pourquoi | Requête recommandée |
|---|---|---|---|
| `contient la localisation du profil` | `profil.localisation` est une chaîne non vide | Protège l'info géographique | assertion directe |
| `exporte les points forts du profil` | `pointsForts` est un tableau non vide avec des items ayant titre/texte | Protège l'export oublié | assertion directe |
| `structure les liens rapides avec titre, texte, lien et icône` | Chaque item de `liensRapides` a les 4 clés | Protège la structure des données | assertion directe |
| `structure les résumés de sections avec id, titre, texte et icône` | Chaque item de `resumesSections` a les 4 clés | Protège la structure des données | assertion directe |
| `contient les labels exacts de navigation` | `liensNavigation` contient "GitHub", "LinkedIn", "CV" | Protège les labels d'identité | assertion directe |
| `valide les champs complets des projets` | Chaque projet a `icone` et `categorie` en plus des champs existants | Protège l'intégrité des données | assertion directe |

---

## Tests prioritaires avant Pull Request

Ces tests protègent contre les vrais risques de régression :

### 🔴 Risque : Liens cassés

| Test | Fichier | Raison |
|---|---|---|
| `tous les liens de la sidebar pointent vers une ancre valide` | BarreLaterale.test | Un `href` vide ou undefined casse la navigation |
| `le lien marque pointe vers #accueil` | Header.test | Le retour à l'accueil est critique |

### 🔴 Risque : Textes importants absents

| Test | Fichier | Raison |
|---|---|---|
| `affiche la disponibilité professionnelle` | PageAccueil.test | Info clé pour les recruteurs |
| `affiche le sigle CO` | Header.test | Identité visuelle de la marque |
| `affiche la salutation animée` | PageAccueil.test | Premier texte vu par le visiteur |
| `affiche les descriptions des compétences` | PageAccueil.test | Contenu des cartes de profil |

### 🔴 Risque : Boutons sans rôle accessible

| Test | Fichier | Raison |
|---|---|---|
| `affiche aria-pressed sur le bouton de thème` | Header.test | Obligatoire pour les lecteurs d'écran |
| `rend focusable false sur tous les SVG` | Icone.test | Empêche le focus parasite sur les icônes |

### 🔴 Risque : Mauvais `href`

| Test | Fichier | Raison |
|---|---|---|
| `le lien Me contacter a un href mailto` | PageAccueil.test (existant) | Déjà couvert — à garder |
| `les liens GitHub/LinkedIn/CV existent` | Header.test (existant) | Déjà couvert — à garder |

### 🔴 Risque : Données statiques incomplètes

| Test | Fichier | Raison |
|---|---|---|
| `exporte les points forts du profil` | donneesSite.test | Export `pointsForts` non testé actuellement |
| `contient la localisation du profil` | donneesSite.test | Champ `localisation` non testé |
| `valide les champs complets des projets` | donneesSite.test | Champs `icone`/`categorie` non testés |

### 🔴 Risque : Changement de thème cassé

| Test | Fichier | Raison |
|---|---|---|
| `bascule le thème de clair vers sombre` | Application.test | Le cycle inverse n'est pas testé |
| `démarre avec le thème sombre par défaut` | Application.test | Le thème initial n'est qu'implicitement testé |

### 🔴 Risque : Icône importante sans SVG

| Test | Fichier | Raison |
|---|---|---|
| `rend fill currentColor pour les icônes remplies` | Icone.test | Si github/linkedin perdent `currentColor`, ils deviennent invisibles en thème sombre |
| `rend aria-hidden quand pas de titre` | Icone.test | Les icônes décoratives ne doivent pas être annoncées |

---

## Composants visuels SVG (CadreOrganique / CadreForme)

### `src/components/EffetsVisuels/CadreOrganique.jsx`

- **Rôle** : Moteur SVG qui dessine une bordure organique animée (ondulation via rAF). Accepte un tracé `chemin` (path SVG), un `viewBox`, une couleur de bordure, une couleur de fond, et un flag `ondule`.
- **Export nommé** : `estCheminOndulationCompatible(chemin)` — garde-fou runtime qui vérifie qu'un tracé ne contient que `M`, `C`, `Z` (+ chiffres). Retourne `false` pour tout tracé avec `L`, `Q`, `A`, `H`, `V`.
- **Précaution test** : `requestAnimationFrame` n'est pas disponible en jsdom — les tests de l'animation ne doivent pas tester le rAF directement. Tester `estCheminOndulationCompatible` en isolation (fonction pure).
- **Tests existants** : `tests/components/EffetsVisuels/CadreOrganique.test.jsx` — 5 tests sur `estCheminOndulationCompatible`.

### `src/components/EffetsVisuels/CadreForme.jsx`

- **Rôle** : Wrapper générique. Lit le catalogue `formesCadres` depuis `formesOrganiques.js` et délègue à `CadreOrganique`. Prop clé : `forme` (défaut `"organique"`). Forme inconnue → fallback `"organique"`.
- **Formes disponibles** : `organique`, `rectangle`, `carre`, `triangle`, `rond`, `ovale`.
- **Prop `ondule`** : override manuel. Si absent, lit `onduleParDefaut` du catalogue.
- **Tests existants** : `tests/components/EffetsVisuels/CadreForme.test.jsx` — teste les 5 formes nommées, le fallback, le SVG aria-hidden, et l'étiquette custom.

### `src/components/EffetsVisuels/formesOrganiques.js`

- **Exports** : `cheminConteneurPrincipal`, `cheminCarre`, `cheminTriangle`, `cheminRond`, `cheminOvale`, `formesCadres` (catalogue objet).
- **Catalogue** : Chaque entrée a `id`, `nom`, `chemin`, `viewBox`, `largeur`, `ratio`, `classeForme`, `ondulationCompatible`, `onduleParDefaut`.
- **Précaution** : `cheminChatbox` et l'entrée `chatbox` ont été **supprimés** — ne pas les réintroduire.

---

## Résultats de validation

### `npm run test:run`

```
 RUN  v4.1.7 D:/Perso/Portfolio/MonSite

 ✓ tests/data/donneesSite.test.js (5 tests) 24ms
 ✓ tests/components/Icone.test.jsx (3 tests) 150ms
 ✓ tests/components/BarreLaterale.test.jsx (2 tests) 682ms
 ✓ tests/components/Header.test.jsx (2 tests) 592ms
 ✓ tests/pages/PageAccueil.test.jsx (3 tests) 608ms
 ✓ tests/Application.test.jsx (2 tests) 715ms

 Test Files  6 passed (6)
      Tests  17 passed (17)
   Duration  13.95s
```

✅ 17/17 tests passent.

### `npm run build`

```
vite v7.3.3 building client environment for production...
✓ 442 modules transformed.
dist/index.html                   0.53 kB │ gzip:   0.33 kB
dist/assets/index-DyPtLijh.css   23.38 kB │ gzip:   4.91 kB
dist/assets/index-DINFQGzA.js   344.45 kB │ gzip: 110.59 kB
✓ built in 5.11s
```

✅ Build réussi sans erreurs.
