# Formes sources — CadreOrganique

Ce dossier contient les formes validées par Chérif pour préparer la vectorisation SVG du système `CadreOrganique`.

## Structure

```text
formes/
├── formes-sources/
│   ├── carre.png
│   ├── rond.png
│   ├── ovale.png
│   └── triangle.png
├── images-reference/
│   ├── carre-reference.png
│   ├── rond-reference.png
│   ├── ovale-reference.png
│   └── triangle-reference.png
└── manifeste-formes.json
```

## Règles à respecter

Les images dans `formes-sources/` sont préparées pour la vectorisation :

- fond transparent ;
- une seule forme fermée ;
- contour unique ;
- pas de double trait ;
- pas d’ombre ;
- pas de dégradé ;
- pas de texture ;
- pas de flou volontaire ;
- taille autour de 512 px ;
- rectangle retiré de la liste.

## Utilisation prévue

1. Lire `manifeste-formes.json`.
2. Vectoriser chaque image source.
3. Convertir chaque contour en path SVG propre.
4. Nettoyer/simplifier le path.
5. Ajouter les chemins dans `src/components/EffetsVisuels/formesOrganiques.js`.
6. Ajouter les métadonnées dans le catalogue `formesCadres`.

## Important

Les fichiers dans `images-reference/` sont seulement les images visuelles de référence générées pendant la discussion. Les fichiers dans `formes-sources/` sont ceux à utiliser pour la vectorisation.
