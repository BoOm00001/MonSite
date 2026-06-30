# -*- coding: utf-8 -*-
"""Vectorise les contours ondules (rond, ovale, carre, triangle) en paths SVG
C-only, en extrayant la ligne centrale du trait (rayon par angle autour du
centre). Sortie : formes_paths.json + apercu SVG par forme.
"""
import json, math, os
import numpy as np
from PIL import Image

SRC = r"D:/Perso/Portfolio/MonSite/formes/formes/formes-sources"
OUT = os.path.dirname(os.path.abspath(__file__))
N = 80          # nombre de points d'ancrage (ancres) du path final
ANG_BINS = 1440 # finesse d'echantillonnage angulaire
MARGE = 4.0     # marge dans le viewBox normalise (sur 100)

def charger_masque(path):
    im = Image.open(path).convert("RGBA")
    a = np.asarray(im).astype(np.float32)
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    # "encre" = pixel opaque et sombre/colore (exclut blanc et transparent)
    masque = (al > 100) & (lum < 200)
    return masque

def centerline(masque):
    ys, xs = np.nonzero(masque)
    cx, cy = xs.mean(), ys.mean()
    ang = np.arctan2(ys - cy, xs - cx)        # -pi..pi
    rad = np.hypot(xs - cx, ys - cy)
    # rayon median par bin angulaire -> ligne centrale du trait
    idx = ((ang + math.pi) / (2 * math.pi) * ANG_BINS).astype(int) % ANG_BINS
    r_bin = np.full(ANG_BINS, np.nan)
    for k in range(ANG_BINS):
        sel = rad[idx == k]
        if sel.size:
            r_bin[k] = np.median(sel)
    # comble les trous par interpolation circulaire
    good = ~np.isnan(r_bin)
    if not good.all():
        kk = np.arange(ANG_BINS)
        r_bin = np.interp(kk, kk[good], r_bin[good], period=ANG_BINS)
    thetas = -math.pi + (np.arange(ANG_BINS) + 0.5) / ANG_BINS * 2 * math.pi
    px = cx + r_bin * np.cos(thetas)
    py = cy + r_bin * np.sin(thetas)
    return np.column_stack([px, py])

def reechantillonner(poly, n):
    # ferme la boucle puis rééchantillonne n points equidistants en longueur d'arc
    pts = np.vstack([poly, poly[:1]])
    seg = np.hypot(np.diff(pts[:, 0]), np.diff(pts[:, 1]))
    cum = np.concatenate([[0], np.cumsum(seg)])
    total = cum[-1]
    cibles = np.linspace(0, total, n, endpoint=False)
    rx = np.interp(cibles, cum, pts[:, 0])
    ry = np.interp(cibles, cum, pts[:, 1])
    return np.column_stack([rx, ry])

def normaliser(pts, ratio_carre):
    minx, miny = pts.min(0)
    maxx, maxy = pts.max(0)
    w, h = maxx - minx, maxy - miny
    inner = 100 - 2 * MARGE
    if ratio_carre:
        s = inner / max(w, h)
        vb_w = vb_h = 100.0
        ox = MARGE + (inner - w * s) / 2
        oy = MARGE + (inner - h * s) / 2
    else:
        s = inner / w
        vb_w = 100.0
        vb_h = h * s + 2 * MARGE
        ox = MARGE
        oy = MARGE
    out = np.empty_like(pts)
    out[:, 0] = (pts[:, 0] - minx) * s + ox
    out[:, 1] = (pts[:, 1] - miny) * s + oy
    return out, vb_w, vb_h

def catmull_rom_ferme(P):
    n = len(P)
    d = f"M{P[0,0]:.2f} {P[0,1]:.2f}"
    for i in range(n):
        p0 = P[(i - 1) % n]; p1 = P[i]; p2 = P[(i + 1) % n]; p3 = P[(i + 2) % n]
        c1 = p1 + (p2 - p0) / 6.0
        c2 = p2 - (p3 - p1) / 6.0
        d += f" C{c1[0]:.2f} {c1[1]:.2f} {c2[0]:.2f} {c2[1]:.2f} {p2[0]:.2f} {p2[1]:.2f}"
    return d + " Z"

formes = {
    "rond":     dict(fichier="rond.png",     carre=True),
    "carre":    dict(fichier="carre.png",    carre=True),
    "triangle": dict(fichier="triangle.png", carre=True),
    "ovale":    dict(fichier="ovale.png",    carre=False),
}

resultat = {}
for fid, meta in formes.items():
    masque = charger_masque(os.path.join(SRC, meta["fichier"]))
    poly = centerline(masque)
    pts = reechantillonner(poly, N)
    pts, vbw, vbh = normaliser(pts, meta["carre"])
    chemin = catmull_rom_ferme(pts)
    ratio = f"{vbw:.0f} / {vbh:.0f}"
    resultat[fid] = dict(chemin=chemin, viewBox=f"0 0 {vbw:.0f} {vbh:.0f}", ratio=ratio,
                         nb_points=N, longueur=len(chemin))
    # apercu SVG autonome pour controle visuel
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {vbw:.0f} {vbh:.0f}" '
           f'width="300" preserveAspectRatio="none">'
           f'<path d="{chemin}" fill="none" stroke="#ff3b3b" stroke-width="1.25" '
           f'stroke-linejoin="round" stroke-linecap="round"/></svg>')
    with open(os.path.join(OUT, f"apercu_{fid}.svg"), "w", encoding="utf-8") as fh:
        fh.write(svg)
    print(f"{fid:9s} viewBox='0 0 {vbw:.0f} {vbh:.0f}' ratio='{ratio}' "
          f"chars={len(chemin)}")

with open(os.path.join(OUT, "formes_paths.json"), "w", encoding="utf-8") as fh:
    json.dump(resultat, fh, ensure_ascii=False, indent=2)
print("OK -> formes_paths.json + apercu_*.svg")
