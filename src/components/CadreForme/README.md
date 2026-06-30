# CadreForme

Composant de **cadre à bordure SVG paramétrable par forme** (carré, rectangle,
triangle, rond, ovale, organique…). C'est une **copie autonome** : les fichiers
réellement utilisés par l'application vivent dans
`src/components/EffetsVisuels/`. Ce dossier sert de paquet portable / référence.

> ⚠️ Comme c'est une copie, toute modification ici n'affecte **pas** l'app tant
> que tu ne rebranches pas les imports. Si tu décides d'en faire la source
> unique, fais pointer les imports vers ce dossier et supprime les doublons de
> `EffetsVisuels/`.

---

## Contenu du dossier

```
CadreForme/
├── index.js              Point d'entrée (barrel) : import CadreForme from '.../CadreForme'
├── CadreForme.jsx        Wrapper : choisit une forme du catalogue via forme="..."
├── CadreOrganique.jsx    Moteur : dessine le SVG, la bordure, le halo, l'ondulation
├── formesOrganiques.js   Catalogue `formesCadres` + tous les tracés (paths) SVG
├── styles/
│   ├── cadreOrganique.css  Style du moteur (bordure, halo, contenu)
│   └── cadreForme.css      Padding par forme (.cadre-forme-<id>)
├── formes-sources/
│   └── formes.manifest.json  Associe images → formes (pour la vectorisation)
└── outils/
    └── vectoriser.py     Convertit une image de forme en path SVG (C-only)
```

## Utilisation

```jsx
import CadreForme from '.../components/CadreForme'

<CadreForme forme="carre" couleurFond="#ffffff">Mon contenu</CadreForme>
<CadreForme forme="triangle" etiquette="Bloc projet" couleurFond="#ffffff">…</CadreForme>
<CadreForme forme="rond" couleurFond="#ffffff">…</CadreForme>
```

Props : `forme` (défaut `"organique"`), `etiquette`, `classeSupplementaire`,
`couleurBordure`, `couleurFond`, `dureeAnimation`, `ondule`, `redimensionnable`.
Une `forme` inconnue retombe automatiquement sur `"organique"`.

**Formes disponibles** : `organique`, `rectangle`, `carre`, `triangle`, `rond`, `ovale`.

> `couleurFond` est `"transparent"` par défaut. Passe `"#ffffff"` (ou toute couleur)
> pour remplir l'intérieur — le fond suit les vagues animées grâce au `refRemplissage`
> dans `CadreOrganique`.

---

## Comment fonctionne l'ondulation (à lire avant d'ajouter une forme)

Le moteur anime une vague le long du contour. Pour cela il **suppose un tracé
`M + C… + Z`** (une accroche puis des courbes cubiques). Si un tracé contient
autre chose (`L`, `Q`, `A`, `H`, `V`…), le garde-fou
`estCheminOndulationCompatible` **désactive l'animation** : la forme s'affiche
quand même, mais figée.

Le remplissage (`cadre-organique-remplissage`) reçoit le même tracé recalculé à
chaque frame que la bordure — le fond suit donc les vagues en temps réel.

Toutes les formes du catalogue ont `onduleParDefaut: true`.

---

## Workflow : ajouter une nouvelle forme

### Cas A — la forme vient d'une image

1. **Déposer l'image** dans `formes-sources/` (PNG, fond transparent, **un seul
   contour net**, pas d'ombre/dégradé/texture) et ajouter une entrée dans
   `formes-sources/formes.manifest.json` (`id`, `nom`, `image`, `ratio`).

2. **Vectoriser** avec l'outil :
   ```bash
   python outils/vectoriser.py
   ```
   Il extrait la **ligne centrale** du trait et sort, pour chaque forme :
   un `chemin` (path `C`-only fermé), un `viewBox` et un `ratio`.
   Vérifie le rendu (aperçus rasterisés générés à côté).

3. **Ajouter au catalogue** dans `formesOrganiques.js` :
   ```js
   export const cheminMaForme = `M… C… Z`

   // dans formesCadres :
   maForme: {
     id: 'maForme',
     nom: 'Ma forme',
     chemin: cheminMaForme,
     viewBox: '0 0 100 100',   // donné par le script
     ratio: '1 / 1',           // = viewBox pour éviter toute déformation
     largeur: 'min(420px, 90vw)',
     classeForme: 'cadre-forme-maForme',
     ondulationCompatible: true,
     onduleParDefaut: true,
   },
   ```

4. *(optionnel)* **CSS** dans `styles/cadreForme.css` si le padding par défaut
   ne convient pas :
   ```css
   .cadre-forme-maForme > .cadre-organique-contenu { padding: …; }
   ```

5. *(optionnel)* **Test** : ajouter l'`id` au tableau `formes` de
   `CadreForme.test.jsx`.

### Cas B — forme codée à la main (sans image)

Mêmes étapes **3 → 5**, sans 1 ni 2 : tu écris directement le `chemin` en
courbes `C` (fermé par `Z`). Pour qu'elle soit animable, garde une structure
`M + C… + Z` uniquement et mets `onduleParDefaut: true`.

---

## Points d'attention

- **Rond / ovale** : le SVG utilise `preserveAspectRatio="none"`. Pour ne pas
  déformer un cercle, force `ratio` égal au `viewBox` (ex. `1 / 1`).
- **viewBox normalisé** : garder les coordonnées dans un espace cohérent
  (≈ `0 0 100 100`) maintient une amplitude d'ondulation comparable d'une forme
  à l'autre.
- **Clés / unicité** : `id` et `nom` doivent rester uniques dans `formesCadres`.
- **CSS global** : les styles sont chargés une seule fois (ici via la feuille
  globale de l'app). Si tu portes ce composant ailleurs, importe les deux
  fichiers de `styles/`.
