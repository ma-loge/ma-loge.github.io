#!/usr/bin/env python3
"""Dessine les icônes de « Tizi Ana » et les enregistre en PNG dans <site>/icons.
Motif : l'avatar de l'appli en buste, détouré d'un liseré blanc, devant un disque doré, sur le fond violet des projecteurs, avec trois éclats.
Usage : icones.py [planche de contrôle.png]
Le dossier du site vient de la variable SITE (« site/ » par défaut) ; l'avatar est lu dans images/ ou, à défaut, dans <site>/img/."""
import os, sys, pathlib, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter, ImageFont

SITE = os.environ.get('SITE', 'site/')
IMAGES = 'images/' if os.path.isdir('images') else SITE + 'img/'
DOSSIER = pathlib.Path(SITE + 'icons/'); DOSSIER.mkdir(parents=True, exist_ok=True)
T = 1024                                   # on dessine en grand puis on réduit : les bords restent nets
E = T / 512                                # les mesures ci-dessous sont données pour une icône de 512
hexa = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
AVATAR = Image.open(IMAGES + 'avatar.webp').convert('RGBA')
VISAGE = (275, 198)                        # centre du visage dans l'image de l'avatar
YY, XX = np.mgrid[0:T, 0:T].astype(np.float32)


def degrade(centre, rayon, arrets):
    """Dégradé circulaire. arrets : [(position de 0 à 1, '#couleur'), ...]"""
    d = np.clip(np.hypot(XX - centre[0], YY - centre[1]) / rayon, 0, 1)
    pos, cols = [a[0] for a in arrets], np.stack([hexa(a[1]) for a in arrets])
    return np.stack([np.interp(d, pos, cols[:, i]) for i in range(3)], -1)


def poser(fond, couleur, masque):
    """Pose une couleur (ou une image) sur le fond, à travers un masque de 0 à 1."""
    m = masque[..., None]
    return fond * (1 - m) + (hexa(couleur) if isinstance(couleur, str) else couleur) * m


def eclat(x, y, r):
    pts = [(0, -r), (r * .26, -r * .26), (r, 0), (r * .26, r * .26), (0, r), (-r * .26, r * .26), (-r, 0), (-r * .26, -r * .26)]
    return [(x + a, y + b) for a, b in pts]


def tracer(polygones):
    im = Image.new('L', (T, T), 0); d = ImageDraw.Draw(im)
    for p in polygones: d.polygon(p, fill=255)
    return np.asarray(im, np.float32) / 255


def icone(k, eclats):
    """k : échelle du motif central. 1 pour l'icône pleine ; plus petit pour la version « masque », dont Android rogne le pourtour.
    eclats : [(x, y, rayon, couleur)], à leur place définitive."""
    u = lambda x, y: ((256 + (x - 256) * k) * E, (256 + (y - 256) * k) * E)
    # le fond : violet des projecteurs, deux faisceaux
    img = degrade((256 * E, 150 * E), .95 * T, [(0, '#9068f3'), (.5, '#5a31c4'), (1, '#351983')])
    faisceaux = tracer([[(150 * E, 0), (240 * E, 0), (150 * E, T), (-60 * E, T)], [(290 * E, 0), (370 * E, 0), (600 * E, T), (380 * E, T)]])
    img = poser(img, '#ffffff', faisceaux * np.clip(.2 * (1 - YY / T), 0, 1))
    # le disque doré, avec son halo
    cx, cy = u(256, 228); r = 210 * k * E
    d = np.hypot(XX - cx, YY - cy)
    halo = cv2.GaussianBlur((d < r + 10 * E).astype(np.float32), (0, 0), 16 * E)
    img = poser(img, '#ffd76e', halo * .55)
    disque = np.clip((r - d) / 1.5 + .5, 0, 1)
    img = poser(img, degrade((cx, cy - .25 * r), 1.25 * r, [(0, '#fff7da'), (.55, '#ffe08a'), (1, '#f3b83c')]), disque)
    img = poser(img, '#fff5d2', np.clip(1 - np.abs(d - (r - 3 * E)) / (2.5 * E), 0, 1) * .9)
    # les éclats
    for x, y, rr, couleur in eclats:
        img = poser(img, couleur, cv2.GaussianBlur(tracer([eclat(x * E, y * E, rr * E)]), (0, 0), .6))
    # l'avatar : ombre, liseré blanc, puis le dessin
    s = .88 * k * E
    av = AVATAR.resize((round(AVATAR.width * s), round(AVATAR.height * s)), Image.LANCZOS)
    fx, fy = u(256, 220)
    calque = Image.new('RGBA', (T, T), (0, 0, 0, 0))
    calque.paste(av, (round(fx - VISAGE[0] * s), round(fy - VISAGE[1] * s)))
    A = np.asarray(calque, np.float32) / 255
    rayon = max(2, round(6.5 * k * E))
    gros = cv2.dilate(A[..., 3], cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * rayon + 1, 2 * rayon + 1)))
    gros = cv2.GaussianBlur(gros, (0, 0), 1.2)
    ombre = cv2.GaussianBlur(np.roll(gros, round(9 * E), axis=0), (0, 0), 12 * E)
    img = poser(img, '#2a1266', ombre * .45)
    img = poser(img, '#ffffff', gros)
    img = poser(img, A[..., :3] * 255, A[..., 3])
    return Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), 'RGB')


def arrondir(im, rayon):
    """Coins arrondis et transparents, pour l'icône « pleine »."""
    m = Image.new('L', im.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, im.width - 1, im.height - 1), radius=rayon, fill=255)
    out = im.convert('RGBA'); out.putalpha(m); return out


def badge():
    """Petit motif blanc sur fond transparent, pour la barre de notifications."""
    k = 8; im = Image.new('L', (96 * k, 96 * k), 0); d = ImageDraw.Draw(im)
    d.polygon(eclat(40 * k, 48 * k, 36 * k), fill=255); d.polygon(eclat(76 * k, 22 * k, 15 * k), fill=255)
    m = im.resize((96, 96), Image.LANCZOS); out = Image.new('RGBA', (96, 96), (255, 255, 255, 0)); out.putalpha(m); return out


OR, BLANC = '#ffd76e', '#ffffff'
pleine = icone(1, [(450, 74, 40, OR), (484, 152, 17, BLANC), (56, 108, 23, OR)])
masque = icone(.84, [(388, 104, 28, OR), (428, 160, 12, BLANC), (110, 128, 17, OR)])
reduire = lambda im, t: im.resize((t, t), Image.LANCZOS)
arrondie = arrondir(pleine, round(.225 * T))
reduire(arrondie, 512).save(DOSSIER / 'icone-512.png', optimize=True)
reduire(arrondie, 192).save(DOSSIER / 'icone-192.png', optimize=True)
reduire(pleine, 180).save(DOSSIER / 'icone-180.png', optimize=True)          # iPhone : pleine, sans transparence
reduire(masque, 512).save(DOSSIER / 'icone-masque-512.png', optimize=True)
badge().save(DOSSIER / 'badge-96.png', optimize=True)
print('icônes écrites dans', DOSSIER)

if len(sys.argv) > 1:                      # planche de contrôle : l'icône telle qu'un téléphone Android la montre
    vue = masque.crop([round(T * v) for v in (.0635, .0635, .9365, .9365)])   # Android ne montre que le centre de la version « masque »
    def forme(nom, t):
        im = reduire(vue, t * 4); m = Image.new('L', im.size, 0); d = ImageDraw.Draw(m)
        if nom == 'rond': d.ellipse((0, 0, im.width - 1, im.height - 1), fill=255)
        else: d.rounded_rectangle((0, 0, im.width - 1, im.height - 1), radius=im.width * (.3 if nom == 'galet' else .18), fill=255)
        out = im.convert('RGBA'); out.putalpha(m); return reduire(out, t)
    police = lambda t: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', t)
    W, H = 1500, 720
    yy = np.linspace(0, 1, H)[:, None, None]
    fond = Image.fromarray((np.array([58, 64, 92]) * (1 - yy) + np.array([150, 112, 140]) * yy + np.zeros((H, W, 3))).astype(np.uint8), 'RGB').convert('RGBA')
    d = ImageDraw.Draw(fond)
    x = 60
    for nom, titre in (('rond', 'ronde'), ('galet', 'en galet'), ('carre', 'carrée')):
        g = forme(nom, 300); fond.alpha_composite(g, (x, 60)); d.text((x + 150, 380), titre, font=police(24), fill='#ffffff', anchor='mt'); x += 340
    fond.alpha_composite(reduire(arrondie, 300), (x, 60)); d.text((x + 150, 380), 'image complète', font=police(24), fill='#ffffff', anchor='mt')
    x = 60                                 # en taille réelle d'écran d'accueil, avec le nom dessous
    for nom, t in (('rond', 132), ('galet', 132), ('carre', 132), ('rond', 96), ('galet', 96), ('rond', 64)):
        g = forme(nom, t); fond.alpha_composite(g, (x + (150 - t) // 2, 470 + (132 - t) // 2))
        d.text((x + 75, 470 + 132 + 14), 'Tizi Ana', font=police(26 if t > 96 else 22), fill='#ffffff', anchor='mt', stroke_width=1, stroke_fill='#00000055')
        x += 190
    fond.convert('RGB').save(sys.argv[1])
    print('planche :', sys.argv[1])
