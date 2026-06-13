# Système de design — Portfolio Chérif Ouattara

> Source unique de vérité pour le design. Documente l'identité **déjà en place**
> dans le code (`theme.css`, `base.css`) + raffinements recommandés.
> Avant de styler une page spécifique, vérifier `design-system/pages/<nom>.md`
> (les règles d'une page priment sur ce fichier).

---

## 1. Identité / Pattern

- **Type de produit** : portfolio personnel de développeur junior (programmation, BD, serveurs).
- **Pattern** : *Portfolio Grid* — le contenu d'abord, chargement rapide, grilles de projets/résumés.
- **Ton** : technique, sobre, fiable. Petite touche « terminal / hacker » via l'effet de décryptage de texte (`TexteDecrypte`).
- **CTA** : un seul CTA primaire par écran (héros + contact en pied de page).
- **Sections accueil** : Héros (nom/rôle) → Liens rapides → Résumés sections → Projets → Contact.

---

## 2. Style visuel

- **Style** : Glassmorphism sobre + double thème (clair / sombre).
  - Panneaux translucides : `backdrop-filter: blur(10–14px)` + fond semi-opaque.
  - **Cohérence** : garder le même style sur toutes les pages. Ne pas mélanger flat et glass au hasard.
- **Mode** : Clair ✓ et Sombre ✓ (piloté par `data-theme` sur `.coquille-application`). Sombre = défaut.
  - Les deux thèmes se conçoivent **ensemble** : tester le contraste séparément, pas seulement en sombre.
- **Icônes** : SVG uniquement (composant `Icone`), jamais d'emoji. Une seule famille, traits cohérents.

---

## 3. Couleurs (tokens existants)

### Thème SOMBRE (défaut)
| Rôle | Hex | Usage |
|------|-----|-------|
| Fond (dégradé) | `#130f10 → #171111 → #0d1110` | `body`, `.coquille-application` |
| Texte titres | `#fff8ef` | h1/h2/h3 |
| Texte courant | `#aab8b1` | `p` |
| Texte secondaire | `#f4f0e8` | liens rail, labels |
| Accent | `#ef4444` | CTA, icônes actives |
| Accent clair | `#ff6b6b` | surtitre, icônes, hover |
| Verre (panneau) | `rgba(13, 17, 16, 0.76)` + blur(14px) | rail, panneaux |
| Bordure | `rgba(244, 240, 232, 0.08–0.10)` | cartes, liens |

### Thème CLAIR
| Rôle | Hex | Usage |
|------|-----|-------|
| Fond (dégradé) | `#fff7f4 → #f8f0ed → #fff1f1` | `.coquille-application[data-theme='clair']` |
| Texte titres | `#14201d` | h1/h2/h3 |
| Texte courant | `#42534e` | `p`, liens |
| Accent | `#dc2626` | titres accent, icônes, boutons pleins |
| Accent foncé | `#b91c1c` | surtitre, actions |
| Verre (panneau) | `rgba(255, 255, 255, 0.6)` + blur(10px) | cartes, panneaux |
| Bordure | `rgba(21, 38, 34, 0.12–0.14)` | cartes, liens |

**Règles couleur**
- L'accent rouge est l'identité de la marque — ne pas introduire un deuxième accent (pas de vert/bleu CTA).
- Contraste texte/fond ≥ 4.5:1 (corps), ≥ 3:1 (gros titres). Vérifier surtout `#aab8b1` sur fond sombre.
- La couleur ne doit jamais être le seul porteur de sens (ajouter icône/texte pour statut projet : « En cours », « Idée »…).

---

## 4. Typographie

- **Actuel** : `Inter` (+ pile système). Bon choix neutre, à conserver si tu veux la simplicité.
- **Recommandé (optionnel, renforce le ton dev)** : *Developer Mono*
  - Titres : **JetBrains Mono** · Corps : **IBM Plex Sans**
  - Cohérent avec l'effet de décryptage / vibe terminal.
  ```css
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
  ```
- **Échelle (existante, à garder)** :
  | Élément | Taille | Interligne |
  |---------|--------|-----------|
  | h1 | `clamp(3.1rem, 8vw, 7.2rem)` | 0.94 |
  | h2 | `clamp(2rem, 4vw, 3.7rem)` | 1.03 |
  | h3 | `1.08rem` | 1.25 |
  | surtitre | `0.95rem` maj., poids 850, `letter-spacing 0.05em` | — |
  | corps `p` | 16px (1rem) | 1.72 |
- Corps mobile ≥ 16px (évite le zoom auto iOS). Largeur de ligne 60–75 car. en desktop.

---

## 5. Effets & espacement

- **Verre** : `backdrop-filter: blur(10–14px)` sur cartes/rail/panneaux.
- **Ombres** (échelle cohérente, ne pas inventer de valeurs au hasard) :
  - Carte : `0 14px 30px rgba(21,38,34,0.12)`
  - Panneau élevé : `0 24px 60px rgba(21,38,34,0.14)`
- **Rayons** : 8px (liens nav), arrondis cohérents sur cartes/boutons.
- **Espacement** : rythme 4/8px. Gaps de section déjà en place (28–44px).
- **Transitions** : 150–300ms, `transform`/`opacity` seulement. `ease-out` à l'entrée, `ease-in` à la sortie.
- **Mouvement** : respecter `prefers-reduced-motion` (important : tu as une animation de décryptage + canvas PixelCard).

---

## 6. Layout & responsive

- **Breakpoints en place** : 1150px (rail vertical → barre horizontale + burger), 1024px (reflow tablette), 900px, 640px (petits mobiles).
- Desktop : rail latéral fixe 140px + `.contenu-page` décalé de 140px.
- Conteneur : `min(1180px, 100% - marges)` centré.
- Mobile-first, pas de scroll horizontal, `100dvh` (déjà utilisé) plutôt que `100vh`.
- **Cible touch** ≥ 44×44px. Vérifier les liens du rail en mode horizontal compact.

---

## 7. Anti-patterns à éviter

- ❌ Emoji utilisés comme icônes.
- ❌ Deuxième couleur d'accent qui dilue le rouge de marque.
- ❌ Hauteur verrouillée sans overflow (cf. bug rail latéral non-scrollable sur fenêtre courte — corrigé).
- ❌ États (hover/focus/disabled) définis pour un seul thème.
- ❌ Texte gris sur gris peu contrasté.
- ❌ Animer `width`/`height`/`top`/`left` (utiliser `transform`).

---

## 8. Checklist avant livraison UI

- [ ] Aucun emoji-icône ; SVG via `Icone` partout.
- [ ] `cursor: pointer` sur tout élément cliquable.
- [ ] Focus visible au clavier (`:focus-visible`).
- [ ] Contraste ≥ 4.5:1 en **clair ET sombre** (testés séparément).
- [ ] `prefers-reduced-motion` respecté (décryptage, canvas).
- [ ] Cibles touch ≥ 44px.
- [ ] Testé à 375px et en paysage ; pas de scroll horizontal.
- [ ] Un seul CTA primaire par écran.
