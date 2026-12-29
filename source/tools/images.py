#!/usr/bin/env python3
"""Fabrique les images de l'appli dans images/ : l'avatar, les pièces de la garde-robe (calques transparents, même cadrage que l'avatar)
et les décors des sept salles dans cinq teintes (une par famille d'ambiances).
Usage : images.py <avatar détouré.png> <dossier des décors d'origine> <dossier de sortie> [planche de contrôle.jpg] [--sans-decors]
Les décors d'origine (N-nom-fond.png, N-nom-public.png) viennent de l'outil de dessin des salles ; rien de tout cela n'est une photo."""
import sys, pathlib, numpy as np, cv2
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

src_avatar, src_decors, out = sys.argv[1], pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3])
planche = sys.argv[4] if len(sys.argv) > 4 and not sys.argv[4].startswith('--') else None
SANS_DECORS = '--sans-decors' in sys.argv          # pour ne refaire que l'avatar et la garde-robe
out.mkdir(parents=True, exist_ok=True)          # tout à plat dans un seul dossier : decor-<teinte>-<salle>-fond.webp, tenue-<famille>-<pièce>.webp
hexa = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255

# ---------------------------------------------------------------- avatar et garde-robe
av = Image.open(src_avatar).convert('RGBA'); A = np.asarray(av).astype(np.float32) / 255
RGB, AL = A[..., :3], A[..., 3]
HSV = cv2.cvtColor(RGB, cv2.COLOR_RGB2HSV); Hh, Ss, Vv = HSV[..., 0], HSV[..., 1], HSV[..., 2]
Hi, Wi = AL.shape; yy, xx = np.mgrid[0:Hi, 0:Wi]
av.save(out / 'avatar.webp', quality=92, method=6)

# masques : le haut (tracé à la main, puis les pixels sombres), le jean (bleu), les chaussures (sombres, en bas)
poly = [(264, 301), (316, 291), (322, 310), (331, 319), (329, 335), (327, 360), (330, 377), (337, 385), (334, 395), (331, 410), (327, 425), (322, 440), (318, 458),
        (290, 458), (204, 453), (209, 435), (210, 420), (209, 402), (200, 380), (200, 368), (204, 358), (212, 346), (222, 335), (236, 321), (252, 312), (254, 304)]
pm = Image.new('L', (Wi, Hi), 0); ImageDraw.Draw(pm).polygon(poly, fill=255); PM = np.asarray(pm) > 0
M_HAUT = PM & (Vv < .34) & (AL > .5)
bleu = (Hh > 195) & (Hh < 245) & (Ss > .09) & (Vv > .33) & (AL > .5) & (yy > 440) & (yy < 862)
M_JEAN = ndi.binary_closing(bleu, structure=np.ones((5, 5)), iterations=2) & (AL > .5) & ~((Vv < .2) & (yy > 820))
M_JEAN = ndi.binary_opening(M_JEAN, structure=np.ones((3, 3)))
lab, n = ndi.label(M_JEAN); tailles = ndi.sum(M_JEAN, lab, index=np.arange(1, n + 1)); M_JEAN = np.isin(lab, 1 + np.where(tailles > 800)[0])
M_BOTTES = (Vv < .42) & (Ss < .35) & (yy > 822) & (AL > .5) & ~M_JEAN
M_BOTTES = ndi.binary_opening(M_BOTTES, structure=np.ones((3, 3)))

def calque(mask, rgb):
    a = ndi.gaussian_filter(mask.astype(np.float32), .7) * AL
    rgb = np.clip(rgb, 0, 1) * (a > .004)[..., None]                     # rien sous les zones transparentes : fichiers bien plus légers
    return Image.fromarray((np.dstack([rgb, a]) * 255).astype(np.uint8), 'RGBA')

def paillettes(rgb, graine):
    rng = np.random.default_rng(graine); g = rng.random((Hi // 2 + 1, Wi // 2 + 1)); g = np.kron(g, np.ones((2, 2)))[:Hi, :Wi]
    rgb = np.where((g > .93)[..., None], rgb * .25 + .78, rgb)
    return np.where((g < .08)[..., None], rgb * .72, rgb)

def sombre_vers(mask, teinte, lo=.52, hi=1.12, brille=0):
    """Un vêtement noir prend une couleur : son relief (les reflets du tissu) est gardé."""
    d = np.clip((Vv - .04) / .28, 0, 1) ** .8
    rgb = hexa(teinte)[None, None, :] * (lo + (hi - lo) * d)[..., None]
    return calque(mask, paillettes(rgb, brille) if brille else rgb)

def jean_vers(h=None, s_mul=1.0, s_add=0.0, v_mul=1.0, v_add=0.0, brille=0):
    """Le jean change de teinte : sa trame et ses coutures sont gardées."""
    h2 = np.where(M_JEAN, Hh if h is None else h, Hh); s2 = np.clip(Ss * s_mul + s_add, 0, 1); v2 = np.clip(Vv * v_mul + v_add, 0, 1)
    rgb = cv2.cvtColor(np.dstack([h2, s2, v2]).astype(np.float32), cv2.COLOR_HSV2RGB)
    return calque(M_JEAN, paillettes(rgb, brille) if brille else rgb)

TENUES = {
    'haut': {'mauve': sombre_vers(M_HAUT, '#a678f5', .64, 1.16), 'rouge': sombre_vers(M_HAUT, '#e63946', .62, 1.14), 'rose': sombre_vers(M_HAUT, '#f772b0', .66, 1.14),
             'blanc': sombre_vers(M_HAUT, '#faf8ff', .82, 1.03), 'bleu': sombre_vers(M_HAUT, '#3d63d8', .62, 1.22), 'emeraude': sombre_vers(M_HAUT, '#1fa87a', .62, 1.2),
             'corail': sombre_vers(M_HAUT, '#ff7a59', .8, 1.14), 'turquoise': sombre_vers(M_HAUT, '#22b8c7', .78, 1.18), 'soleil': sombre_vers(M_HAUT, '#ffd23f', .86, 1.1),
             'argent': sombre_vers(M_HAUT, '#c9ced8', .6, 1.14, brille=5), 'or': sombre_vers(M_HAUT, '#e8b84a', .62, 1.12, brille=1)},
    'bas': {'noir': jean_vers(s_mul=.35, v_mul=.27), 'gris': jean_vers(s_mul=.16, v_mul=.74), 'blanc': jean_vers(s_mul=.14, v_mul=.22, v_add=.78), 'rose': jean_vers(h=338, s_mul=1.25, s_add=.06),
            'mauve': jean_vers(h=272, s_mul=1.3, s_add=.05), 'brut': jean_vers(h=222, s_mul=1.7, s_add=.22, v_mul=.5), 'rouge': jean_vers(h=356, s_mul=1.6, s_add=.42, v_mul=.88),
            'emeraude': jean_vers(h=160, s_mul=1.5, s_add=.32, v_mul=.8), 'or': jean_vers(h=43, s_mul=1.5, s_add=.42, v_mul=.98, brille=9)},
    'pieds': {'blanches': sombre_vers(M_BOTTES, '#f6f3fb', .7, 1.02), 'rouges': sombre_vers(M_BOTTES, '#e63946', .58, 1.22), 'roses': sombre_vers(M_BOTTES, '#f772b0', .62, 1.18),
              'mauves': sombre_vers(M_BOTTES, '#a678f5', .6, 1.22), 'turquoise': sombre_vers(M_BOTTES, '#22b8c7', .58, 1.22), 'argent': sombre_vers(M_BOTTES, '#c9ced8', .56, 1.2, brille=7),
              'or': sombre_vers(M_BOTTES, '#e8b84a', .55, 1.25, brille=3)},
}
for fam, d in TENUES.items():
    for nom, im in d.items(): im.save(out / f'tenue-{fam}-{nom}.webp', quality=90, method=6)

if planche:                                                              # toutes les pièces sur une planche, pour les regarder d'un coup
    pieces = [(f, n) for f, d in TENUES.items() for n in d]
    cols = 9; lignes = -(-len(pieces) // cols); w, h = 275, 450
    pl = Image.new('RGB', (cols * w, lignes * h), (90, 49, 196))
    for i, (fam, nom) in enumerate(pieces):
        c = Image.new('RGBA', av.size, (90, 49, 196, 255) if (i // cols) % 2 == 0 else (239, 226, 255, 255)); c.alpha_composite(av); c.alpha_composite(TENUES[fam][nom])
        pl.paste(c.convert('RGB').resize((w, h), Image.LANCZOS), ((i % cols) * w, (i // cols) * h))
    pl.save(planche, quality=86)

# ---------------------------------------------------------------- décors : cinq teintes
def teinter(src, dst, cible, gamma, sat, voile, alpha=False):
    """Les violets glissent vers une autre couleur, les lumières dorées restent. cible = None : décor d'origine."""
    im = Image.open(src).convert('RGBA' if alpha else 'RGB'); a = np.asarray(im).astype(np.float32) / 255
    rgb, al = a[..., :3], (a[..., 3:] if alpha else None)
    if cible is not None:
        hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV); h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
        d = np.abs(((h - 265 + 180) % 360) - 180)
        m = np.maximum(np.clip((75 - d) / 30, 0, 1) * np.clip(s / .12, 0, 1), np.clip((.16 - v) / .16, 0, 1))
        h2 = (h + m * (((cible - 265 + 180) % 360) - 180)) % 360
        rgb = cv2.cvtColor(np.dstack([h2, np.clip(s * (1 + (sat - 1) * m), 0, 1), v ** gamma]).astype(np.float32), cv2.COLOR_HSV2RGB)
        if voile: rgb = 1 - (1 - rgb) * (1 - hexa(voile[0]) * voile[1])
    rgb = np.clip(rgb, 0, 1)
    if alpha:
        rgb = rgb * (al > .004)
        Image.fromarray((np.dstack([rgb, al]) * 255).astype(np.uint8), 'RGBA').save(dst, quality=84, method=6)
    else: Image.fromarray((rgb * 255).astype(np.uint8)).save(dst, quality=80, method=6)

SALLES = [(1, 'cave'), (2, 'cafe'), (3, 'theatre'), (4, 'festival'), (5, 'salle'), (6, 'arene'), (7, 'vegas')]
TEINTES = {'nuit': None, 'clair': (265, .6, .8, ('#b794f6', .3)), 'soleil': (22, .62, .95, ('#ffd27a', .22)), 'rose': (335, .62, .85, ('#ffc2d6', .22)), 'lagon': (186, .62, .9, ('#9fe8de', .20))}
for nom, t in ([] if SANS_DECORS else TEINTES.items()):
    for n, salle in SALLES:
        teinter(src_decors / f'{n}-{salle}-fond.png', out / f'decor-{nom}-{salle}-fond.webp', *(t or (None, 1, 1, None)))
        pub = src_decors / f'{n}-{salle}-public.png'
        if pub.exists(): teinter(pub, out / f'decor-{nom}-{salle}-public.webp', *((t[0], .8, .8, None) if t else (None, 1, 1, None)), alpha=True)
total = sum(f.stat().st_size for f in out.rglob('*.webp'))
print(len(list(out.rglob('*.webp'))), 'images,', round(total / 1048576, 2), 'Mo')
