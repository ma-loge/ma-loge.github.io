import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
src, dst, apercu = sys.argv[1], sys.argv[2], sys.argv[3]
im8 = np.asarray(Image.open(src).convert('RGB'))
im = im8.astype(np.float32)
H, W, _ = im.shape
coins = np.concatenate([im[:8, :8].reshape(-1, 3), im[:8, -8:].reshape(-1, 3), im[-8:, :8].reshape(-1, 3), im[-8:, -8:].reshape(-1, 3)])
bg = np.median(coins, axis=0)
d = np.linalg.norm(im - bg, axis=2)
sh = np.median(im[int(H * .962):int(H * .98), int(W * .3):int(W * .74)].reshape(-1, 3), axis=0)   # ombre au sol
v = sh - bg; L2 = float((v * v).sum())
t = np.clip(((im - bg) @ v) / L2, 0, 1.15)
dseg = np.linalg.norm(im - (bg + t[..., None] * v), axis=2)
ys = np.arange(H)[:, None]
cand = (d < 26) | ((ys > H * .86) & (dseg < 16))
lab, n = ndi.label(cand)
bord = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])); bord = bord[bord != 0]
dehors = np.isin(lab, bord)
serre = (d < 12) & ~dehors                                   # petits trous de fond enfermés dans les boucles
lab2, n2 = ndi.label(serre)
tailles = ndi.sum(serre, lab2, index=np.arange(1, n2 + 1)) if n2 else np.array([])
garde = np.zeros(n2 + 1, bool); garde[1:] = tailles >= 12
retire = dehors | garde[lab2]
a = ndi.binary_erosion(~retire, iterations=1).astype(np.float32)
a = ndi.gaussian_filter(a, 0.8)
rgba = np.dstack([im8, (a * 255).round().astype(np.uint8)])
yy, xx = np.where(a > 0.05)
y0, y1, x0, x1 = max(0, yy.min() - 6), min(H, yy.max() + 7), max(0, xx.min() - 6), min(W, xx.max() + 7)
out = Image.fromarray(rgba[y0:y1, x0:x1], 'RGBA')
h = 900; w = round(out.width * h / out.height)
out = out.resize((w, h), Image.LANCZOS)
out.save(dst, optimize=True)
fond = Image.new('RGBA', (w + 80, h + 80), (29, 18, 51, 255)); fond.alpha_composite(out, (40, 40))
fond.convert('RGB').resize(((w + 80) // 2, (h + 80) // 2), Image.LANCZOS).save(apercu, quality=88)
print('fond', bg.round().tolist(), 'ombre', sh.round().tolist(), 'trous retirés', int(garde.sum()), 'taille', out.size)
