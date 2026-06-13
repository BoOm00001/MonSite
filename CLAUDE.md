# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Contexte principal

**`ContexteTestsAccueil.md`** est la source principale pour les règles de tests, l'analyse détaillée des composants, les gaps de couverture et les précautions. Lire ce fichier en priorité avant d'écrire ou modifier des tests.

---

## Commandes

```bash
npm run dev          # Serveur de développement Vite
npm run build        # Build de production
npm run test         # Vitest en watch mode
npm run test:run     # Exécution unique des tests (CI)
```

---

## Architecture

**Stack** : React 19 + Vite 7 + CSS classique. Pas de router — une seule page active.

**Composant racine** : `src/Application.jsx` — gère le thème global (`sombre`/`clair` via `useState`), compose `PixelCard` (fond canvas animé), `Header`, `BarreLaterale`, et `PageAccueil`. Le `data-theme` sur `.coquille-application` pilote tout le CSS de thème.

**Données statiques** : centralisées dans `src/data/donneesSite.js` — profil, liens de navigation, projets, forces, résumés. C'est la source unique de vérité pour le contenu.

**CSS** : `global.css` → `base.css` / `layout.css` / `theme.css` / `responsive.css`, puis `styles/components/<composant>.css` pour chaque composant.

---

## Règles de tests

- **Ne pas ajouter `cleanup()`** dans les nouveaux fichiers de test — déjà configuré globalement dans `tests/configTests.js`.
- **TexteDecrypte** : le texte visible est dans un `<span aria-hidden="true">`. Cibler le `<span>` screen-reader-only pour les requêtes `getByText`.
- **Canvas jsdom** : `HTMLCanvasElement.getContext()` n'est pas implémenté en jsdom — les warnings liés à `PixelCard` sont attendus et normaux.
- **Liens placeholders** : tous les `href="#accueil"` et `mailto:contact@example.com` sont intentionnels. Ne pas les "corriger" dans les tests.
- **Icônes** : fallback silencieux vers `etincelle` si le nom est inconnu. Les icônes sans `titre` ont `aria-hidden="true"`.

---

## Précautions générales

- **Avant une grosse modification** : adopter une approche économe — lire uniquement les fichiers nécessaires, pas un scan complet. S'appuyer sur `ContexteTestsAccueil.md` plutôt que de relire tous les composants.
- **Compréhension globale du projet** : utiliser `/graphify` au lieu de relire inutilement tous les fichiers. Graphify est installé globalement (`~/.claude/skills/graphify/`).
- **Conversation longue** : utiliser le skill `context-engineering:context-compression` (ou équivalent) quand la fenêtre de contexte devient trop chargée pour éviter la perte de précision.
- **Clés React** : `liensNavigation.libelle` et `projet.titre` servent de clés — doivent rester uniques dans `donneesSite.js`.
- **Couplage PixelCard** : `PixelCard` requiert `.coquille-application` dans le DOM via `document.querySelector` — ne pas renommer cette classe sans vérifier `PixelCard.jsx`.
