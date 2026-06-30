# Analyse — Fond blanc qui suit les vagues animées

## Ce que j'ai compris

Les formes (carré, triangle, rond, ovale, organique) ont une **bordure SVG animée** :
le tracé ondule via `requestAnimationFrame` — les vagues bougent et se déforment en
continu. Tu veux que l'**intérieur de la forme soit rempli de blanc**, et que ce fond
blanc **épouse exactement le contour animé** en temps réel — qu'il ne déborde pas ni
ne reste derrière quand les vagues avancent.

---

## Pourquoi ça ne marche pas aujourd'hui

Dans `CadreOrganique.jsx`, deux `<path>` SVG sont rendus :

```
<path className="cadre-organique-remplissage" d={chemin} />   ← fond (pas de ref)
<path ref={refBordure}  className="cadre-organique-bordure"  d={chemin} />  ← bordure animée
```

La boucle d'animation (`requestAnimationFrame`) fait ça à chaque frame :

```js
path.setAttribute('d', d)              // d = tracé ondulé recalculé
if (refPoignee.current) refPoignee.current.setAttribute('d', d)
```

**Seule la bordure** reçoit le nouveau tracé. Le path de remplissage n'a pas de `ref`
et reste figé sur le `chemin` initial. Résultat : les vagues de la bordure avancent,
mais le fond blanc reste immobile derrière — il déborde d'un côté et laisse un blanc
des deux côtés en décalage.

---

## Comment le résoudre

### 1. Ajouter un ref au path de remplissage

Dans `CadreOrganique.jsx` :

```js
const refRemplissage = useRef(null)
```

```jsx
<path
  ref={refRemplissage}
  className="cadre-organique-remplissage"
  d={chemin}
/>
```

### 2. Mettre à jour le remplissage dans la boucle d'animation

Dans le `useEffect` de l'ondulation, là où on écrit sur `refBordure` :

```js
path.setAttribute('d', d)
refRemplissage.current?.setAttribute('d', d)   // ← ajouter cette ligne
if (refPoignee.current) refPoignee.current.setAttribute('d', d)
```

Et dans les cas statiques (quand `!ondule` ou tracé incompatible ou mouvements
réduits), synchroniser aussi le remplissage :

```js
path.setAttribute('d', chemin)
refRemplissage.current?.setAttribute('d', chemin)
```

### 3. Activer le fond blanc

Le CSS utilise déjà `fill: var(--cadre-couleur-fond, transparent)`. Il suffit de
passer la couleur souhaitée via le prop `couleurFond` sur `CadreForme` :

```jsx
<CadreForme forme="carre" couleurFond="white">…</CadreForme>
// ou avec une variable CSS de thème :
<CadreForme forme="rond" couleurFond="var(--couleur-fond-surface)">…</CadreForme>
```

---

## Fichiers à modifier

| Fichier | Changement |
|---|---|
| `src/components/EffetsVisuels/CadreOrganique.jsx` | Ajouter `refRemplissage`, le brancher sur le path, l'updater dans la boucle rAF et les cas statiques |
| `src/components/CadreForme/CadreOrganique.jsx` | Même modification (copie autonome à garder synchrone) |

---

## Ce qu'on ne touche pas

- Le CSS (`cadreOrganique.css`) — `fill: var(--cadre-couleur-fond)` est déjà en place.
- `CadreForme.jsx` — la logique du wrapper ne change pas.
- Les tests existants — le fix est interne au `useEffect`, les tests ne testent pas le
  rAF.
