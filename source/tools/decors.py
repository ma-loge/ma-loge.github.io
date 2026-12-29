#!/usr/bin/env python3
"""Décors de la tournée : un fond et, selon la salle, un premier plan (le public) par salle.
Usage : decors.py <avatar.png> <dossier de sortie> [salle ...]"""
import math, pathlib, random, subprocess, sys
from PIL import Image

W, H, K = 350, 250, 3
INK, AUB, PLUM, VIOLET = '#0d0818', '#1d1233', '#2a1946', '#3b2166'
MAUVE, LILAC, PALE, GOLD, GOLDL, WARM, ROSE = '#b794f6', '#c4a5fb', '#e9defd', '#f2c66d', '#ffe3a3', '#fff1d6', '#ff9f7a'


def mix(a, b, t):
    a = [int(a[i:i + 2], 16) for i in (1, 3, 5)]; b = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    return '#%02x%02x%02x' % tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


class S:
    def __init__(self):
        self.defs, self.body, self.n, self.cache = [], [], 0, {}
        for s in (1, 2, 3, 5, 8, 14):
            self.defs.append(f'<filter id="b{s}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="{s}"/></filter>')

    def add(self, s): self.body.append(s)

    def _grad(self, kind, attrs, stops):
        key = (kind, attrs, tuple(stops))
        if key not in self.cache:
            self.n += 1; i = f'g{self.n}'
            self.defs.append(f'<{kind} id="{i}" {attrs}>' + ''.join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{a}"/>' for o, c, a in stops) + f'</{kind}>')
            self.cache[key] = f'url(#{i})'
        return self.cache[key]

    def lin(self, stops, x1=0, y1=0, x2=0, y2=1): return self._grad('linearGradient', f'x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"', stops)
    def rad(self, stops, cx=.5, cy=.5, r=.5): return self._grad('radialGradient', f'cx="{cx}" cy="{cy}" r="{r}"', stops)

    def glow(self, cx, cy, r, color, op=.6, ry=None):
        f = self.rad([(0, color, op), (1, color, 0)])
        self.add(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{r:.1f}" ry="{(ry or r):.1f}" fill="{f}"/>')

    def beam(self, xt, wt, xb, wb, yb, color, op=.4, yt=0, blur=2, end=0.0):
        f = self.lin([(0, color, op), (1, color, end)])
        self.add(f'<polygon points="{xt - wt / 2:.1f},{yt} {xt + wt / 2:.1f},{yt} {xb + wb / 2:.1f},{yb} {xb - wb / 2:.1f},{yb}" fill="{f}" filter="url(#b{blur})"/>')

    def bulb(self, x, y, r=2.2, color=GOLD, g=3.4, op=.55, core=WARM):
        self.glow(x, y, r * g, color, op); self.add(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{core}"/>')

    def star4(self, x, y, s, color=GOLD, op=1.0):
        k = s * .26
        self.add(f'<polygon points="{x},{y - s} {x + k},{y - k} {x + s},{y} {x + k},{y + k} {x},{y + s} {x - k},{y + k} {x - s},{y} {x - k},{y - k}" fill="{color}" opacity="{op}"/>')

    def svg(self, fond=None):
        bg = f'<rect width="{W}" height="{H}" fill="{fond}"/>' if fond else ''
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W * K}" height="{H * K}"><defs>' + ''.join(self.defs)
                + f'<clipPath id="cadre"><rect width="{W}" height="{H}"/></clipPath></defs>' + bg + '<g clip-path="url(#cadre)">' + ''.join(self.body) + '</g></svg>')


# ---------- public ----------
def person(rnd, cx, cy, r, arm=False, phone=False, side=None):
    p = [f'<ellipse cx="{cx:.1f}" cy="{cy + r * 2.1:.1f}" rx="{r * 1.95:.1f}" ry="{r * 1.35:.1f}"/>', f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}"/>']
    t = rnd.random()
    if t < .22: p.append(f'<circle cx="{cx:.1f}" cy="{cy - r * 1.02:.1f}" r="{r * .48:.1f}"/>')                                         # chignon
    elif t < .52: p.append(f'<rect x="{cx - r * 1.1:.1f}" y="{cy - r * .3:.1f}" width="{r * 2.2:.1f}" height="{r * 1.9:.1f}" rx="{r * .7:.1f}"/>')   # cheveux longs
    light = None
    if arm:
        sd = side or rnd.choice((-1, 1)); ax, ay = cx + sd * r * 1.55, cy + r * 1.5
        hx, hy = ax + sd * rnd.uniform(-.3, .8) * r, cy - r * rnd.uniform(1.2, 2.5)
        p.append(f'<path d="M{ax:.1f} {ay:.1f}L{hx:.1f} {hy:.1f}" stroke="@" stroke-width="{r * .66:.1f}" stroke-linecap="round" fill="none"/>')
        p.append(f'<circle cx="{hx:.1f}" cy="{hy - r * .15:.1f}" r="{r * .45:.1f}"/>')
        if phone: light = (hx, hy - r * .8, r)
    return p, light


def row(rnd, y, r, dx, p_arm=0.0, p_phone=0.0, yj=1.4, lane=None, x0=None, x1=None):
    out = []; x = x0 if x0 is not None else -dx * rnd.random()
    while x < (x1 if x1 is not None else W + dx):
        rr = r * rnd.uniform(.88, 1.14); cy = y + rnd.uniform(-yj, yj); cx = x + rnd.uniform(-.1, .1) * dx
        arm = rnd.random() < p_arm and not (lane is not None and abs(cx - 175) < lane)
        out.append(person(rnd, cx, cy, rr, arm, arm and rnd.random() < p_phone))
        x += dx * rnd.uniform(.86, 1.18)
    return out


def draw_people(s, people, fill, rim, lamp=PALE, rimdy=.9, rimop=.85):
    lights = []
    for parts, light in people:
        s.add(f'<g fill="{rim}" opacity="{rimop}" transform="translate(0 {-rimdy})">' + ''.join(parts).replace('@', rim) + '</g>')
        s.add(f'<g fill="{fill}">' + ''.join(parts).replace('@', fill) + '</g>')
        if light: lights.append(light)
    for x, y, r in lights:
        s.glow(x, y, r * 2.0, lamp, .8)
        s.add(f'<rect x="{x - r * .3:.1f}" y="{y - r * .45:.1f}" width="{r * .6:.1f}" height="{r * .9:.1f}" rx="{r * .12:.1f}" fill="#ffffff"/>')


def bricks(s, rnd, c0, c1, ymax=200, h=9, w=22):
    for j, y in enumerate(range(0, ymax, h)):
        x = -w // 2 if j % 2 else 0
        while x < W:
            s.add(f'<rect x="{x + .5}" y="{y + .5}" width="{w - 1}" height="{h - 1}" rx="1" fill="{mix(c0, c1, rnd.random())}"/>')
            x += w


def boards(s, y0, y1, color, op=.5, vx=175, vy=None, step=30):
    vy = y0 - 70 if vy is None else vy
    d = []
    for xb in range(-240, W + 241, step):
        t = (y0 - vy) / (y1 - vy); xt = vx + (xb - vx) * t
        d.append(f'M{xt:.1f} {y0}L{xb} {y1}')
    s.add(f'<path d="{"".join(d)}" stroke="{color}" stroke-width=".8" opacity="{op}" fill="none"/>')


def swag(s, x0, y0, x1, y1, sag, n, color=GOLD, wire='#3a2a5c', r=1.9, op=.55):
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2 + sag * 2
    s.add(f'<path d="M{x0} {y0}Q{cx} {cy} {x1} {y1}" stroke="{wire}" stroke-width=".9" fill="none"/>')
    for i in range(1, n):
        t = i / n; x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1; y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1
        s.bulb(x, y + 2.2, r, color, 3.6, op)


def confetti(s, rnd, n, colors, y0=0, y1=210, big=False):
    for _ in range(n):
        x, y, a = rnd.uniform(0, W), rnd.uniform(y0, y1), rnd.uniform(0, 180)
        w = rnd.uniform(3.5, 6) if big else rnd.uniform(1.6, 3.0)
        f = ' filter="url(#b1)"' if big else ''
        s.add(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{w * .5:.1f}" fill="{rnd.choice(colors)}" opacity="{rnd.uniform(.55, 1):.2f}" transform="rotate({a:.0f} {x:.1f} {y:.1f})"{f}/>')


def mot(s, texte, cx, y, h, color=GOLDL, halo=GOLD, plaque=False):
    sw = h * .15; ws = [h * (.2 if c == 'I' else .34 if c == ' ' else .64) for c in texte]; gap = h * .26
    total = sum(ws) + gap * (len(texte) - 1); x = cx - total / 2; d = []
    if plaque:
        s.add(f'<rect x="{cx - total / 2 - 6:.1f}" y="{y - 6}" width="{total + 12:.1f}" height="{h + 12}" rx="4" fill="#150d28" opacity=".82"/><rect x="{cx - total / 2 - 6:.1f}" y="{y - 6}" width="{total + 12:.1f}" height="{h + 12}" rx="4" fill="none" stroke="{GOLD}" stroke-width="1"/>')
    for c, w in zip(texte, ws):
        if c == 'T': d.append(f'M{x:.1f} {y}H{x + w:.1f}M{x + w / 2:.1f} {y}V{y + h}')
        elif c == 'I': d.append(f'M{x + w / 2:.1f} {y}V{y + h}')
        elif c == 'Z': d.append(f'M{x:.1f} {y}H{x + w:.1f}L{x:.1f} {y + h}H{x + w:.1f}')
        elif c == 'A': d.append(f'M{x:.1f} {y + h}L{x + w / 2:.1f} {y}L{x + w:.1f} {y + h}M{x + w * .22:.1f} {y + h * .64:.1f}H{x + w * .78:.1f}')
        elif c == 'N': d.append(f'M{x:.1f} {y + h}V{y}L{x + w:.1f} {y + h}V{y}')
        x += w + gap
    q = ''.join(d)
    s.add(f'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="{q}" stroke="{halo}" stroke-width="{sw * 2.8:.1f}" opacity=".6" filter="url(#b3)"/><path d="{q}" stroke="{color}" stroke-width="{sw:.1f}"/><path d="{q}" stroke="#ffffff" stroke-width="{sw * .34:.1f}" opacity=".9"/></g>')


# ---------- 1. Ma cave ----------
def cave():
    s, rnd = S(), random.Random(11)
    bricks(s, rnd, '#21143a', '#2e1c4e')
    s.add(f'<rect width="{W}" height="{H}" fill="{s.rad([(0, INK, 0), (.5, INK, .05), (1, INK, .9)], .5, .42, .78)}"/>')
    s.add('<path d="M48 200V98A127 96 0 0 1 302 98V200Z" fill="#0d0818" opacity=".35"/>')
    s.add('<path d="M48 200V98A127 96 0 0 1 302 98V200" fill="none" stroke="#3d2a5e" stroke-width="6" opacity=".75"/>')
    s.add('<path d="M48 200V98A127 96 0 0 1 302 98V200" fill="none" stroke="#150d24" stroke-width="1" stroke-dasharray="1 13" opacity=".9"/>')
    # soupirail et rayon de lune
    s.add(f'<rect x="276" y="20" width="52" height="22" rx="3" fill="#0d0818"/><rect x="279" y="23" width="46" height="16" rx="2" fill="{s.lin([(0, PALE, .75), (1, MAUVE, .5)])}"/><path d="M294 23V39M310 23V39" stroke="#0d0818" stroke-width="2.2"/>')
    s.beam(302, 44, 236, 120, 200, PALE, .12, yt=40, blur=5)
    # étagère, cartons, tabouret
    s.add('<rect x="246" y="108" width="92" height="3.5" fill="#33224f"/><path d="M252 111V122M332 111V122" stroke="#33224f" stroke-width="2"/>')
    x = 250
    for hgt, c in ((17, '#4a2f6e'), (22, '#3a2456'), (14, '#5b3a86'), (20, '#33204f'), (24, '#4a2f6e'), (16, '#6a4a2e'), (21, '#3a2456')):
        s.add(f'<rect x="{x}" y="{108 - hgt}" width="8.5" height="{hgt}" rx="1" fill="{c}"/>'); x += 10
    s.add('<rect x="322" y="96" width="12" height="12" rx="2" fill="#2a1946"/><path d="M328 96C324 86 320 86 319 90M328 96C330 84 335 84 337 88M328 96V88" stroke="#4f7a5a" stroke-width="2" fill="none" stroke-linecap="round"/>')
    s.add('<rect x="296" y="164" width="44" height="38" fill="#3a2a40" stroke="#4d3a58"/><path d="M296 176H340M318 164V176" stroke="#4d3a58"/><rect x="304" y="184" width="16" height="9" fill="#e9defd" opacity=".35"/>')
    s.add('<rect x="256" y="176" width="34" height="5" rx="2.5" fill="#4a3160"/><path d="M261 181L256 212M285 181L290 212M263 197H283" stroke="#33224a" stroke-width="2.6" stroke-linecap="round" fill="none"/>')
    # feuilles punaisées
    s.add('<g transform="rotate(-6 68 100)"><rect x="54" y="82" width="28" height="36" fill="#e9defd" opacity=".82"/><path d="M58 90H78M58 96H76M58 102H78M58 108H72" stroke="#6a548f" stroke-width="1.2"/><circle cx="68" cy="84" r="1.6" fill="#f2c66d"/></g>')
    s.add('<g transform="rotate(5 272 74)"><rect x="258" y="58" width="26" height="30" fill="#e9defd" opacity=".72"/></g>'); s.star4(271, 73, 8, GOLD, .95)
    # ampoule nue
    s.add('<path d="M100 0V40" stroke="#0d0818" stroke-width="1.3"/>')
    s.glow(100, 48, 120, GOLD, .34); s.glow(100, 48, 34, GOLDL, .7)
    s.add('<rect x="97" y="38" width="6" height="6" rx="1" fill="#0d0818"/><circle cx="100" cy="49" r="4.8" fill="#fff8e2"/>')
    # sol, tapis, ampli
    s.add(f'<rect y="200" width="{W}" height="50" fill="{s.lin([(0, "#2a1a40", 1), (1, "#150d24", 1)])}"/><path d="M0 200.5H350" stroke="#3d2a5e" stroke-width="1"/>')
    s.add('<path d="M20 222L58 214M250 240L300 236L330 244" stroke="#0d0818" stroke-width=".8" opacity=".6" fill="none"/>')
    s.add('<ellipse cx="175" cy="231" rx="104" ry="15" fill="#4a2a7a"/><ellipse cx="175" cy="231" rx="94" ry="12.5" fill="none" stroke="#f2c66d" stroke-width="1.1" stroke-dasharray="3 3" opacity=".75"/><ellipse cx="175" cy="231" rx="78" ry="9.5" fill="#5e3a98" opacity=".7"/>')
    s.add('<rect x="26" y="158" width="50" height="48" rx="4" fill="#150d24" stroke="#3d2a5e"/><rect x="32" y="163" width="38" height="6" rx="2" fill="#2a1946"/><circle cx="37" cy="166" r="1.5" fill="#f2c66d"/><circle cx="43" cy="166" r="1.5" fill="#b794f6"/><circle cx="51" cy="188" r="13" fill="#0d0818" stroke="#3d2a5e"/><circle cx="51" cy="188" r="5.5" fill="#1d1233"/>')
    s.add('<path d="M76 202C112 214 118 228 146 230" stroke="#0d0818" stroke-width="1.6" fill="none"/>')
    s.glow(160, 226, 110, GOLD, .16, 30)
    return s.svg('#140c22'), None, 178, 233


# ---------- 2. Le café-concert ----------
def cafe():
    s, rnd = S(), random.Random(22)
    bricks(s, rnd, '#2b1a48', '#3b2560')
    s.add(f'<rect width="{W}" height="{H}" fill="{s.rad([(0, GOLD, .16), (.45, INK, .0), (1, INK, .8)], .5, .5, .8)}"/>')
    # étagère du bar
    s.add(f'<rect x="250" y="66" width="100" height="74" fill="{GOLD}" opacity=".07"/>')
    for sy in (98, 136):
        s.add(f'<rect x="248" y="{sy}" width="102" height="3" fill="#1d1233"/>')
        x = 254
        while x < 344:
            hgt = rnd.uniform(15, 25); wd = rnd.uniform(5, 7.5); c = rnd.choice(('#5b3a86', '#3d2a5e', '#7a5a2e', '#4a2f6e', '#2f4a44'))
            s.add(f'<rect x="{x:.1f}" y="{sy - hgt:.1f}" width="{wd:.1f}" height="{hgt:.1f}" rx="1.6" fill="{c}"/><rect x="{x + wd / 2 - 1.1:.1f}" y="{sy - hgt - 6:.1f}" width="2.2" height="7" fill="{c}"/><rect x="{x + 1:.1f}" y="{sy - hgt + 3:.1f}" width="1.2" height="{hgt - 7:.1f}" fill="{WARM}" opacity=".35"/>')
            x += wd + rnd.uniform(3.5, 6)
    # rideau à gauche
    s.add(f'<path d="M0 0H46C42 70 26 130 20 206H0Z" fill="{s.lin([(0, "#3b2166", 1), (1, "#5a35a0", 1)], 0, 0, 1, 0)}"/><path d="M12 0C10 80 6 140 5 206M28 0C25 70 16 140 12 206" stroke="#2c1750" stroke-width="3" fill="none"/><path d="M38 0C35 70 22 130 17 206" stroke="#7a55c4" stroke-width="1" fill="none" opacity=".6"/>')
    # néon
    note = '<ellipse cx="82" cy="112" rx="6.5" ry="4.8" transform="rotate(-20 82 112)"/><ellipse cx="104" cy="105" rx="6.5" ry="4.8" transform="rotate(-20 104 105)"/><path d="M88.2 110V80L110.2 73V103"/>'
    s.add(f'<g fill="none" stroke="{MAUVE}" stroke-linecap="round" stroke-linejoin="round"><g stroke-width="7" opacity=".55" filter="url(#b5)">{note}</g><g stroke-width="3.4" opacity=".9" filter="url(#b1)">{note}</g><g stroke-width="1.5" stroke="#f6efff">{note}</g></g>')
    # guirlandes
    swag(s, -6, 12, 176, 16, 14, 7); swag(s, 174, 16, 356, 12, 14, 7)
    swag(s, 40, 4, 310, 4, 22, 9, GOLDL, r=1.5, op=.45)
    # projecteurs
    s.beam(120, 26, 172, 130, 232, WARM, .30, blur=3); s.beam(236, 26, 180, 130, 232, GOLD, .26, blur=3)
    # petite scène en bois
    s.add(f'<rect y="204" width="{W}" height="34" fill="{s.lin([(0, "#5a3a78", 1), (1, "#3d2658", 1)])}"/>'); boards(s, 204, 238, '#2a1946', .7)
    s.add('<path d="M0 204.5H350" stroke="#7a5aa8" stroke-width="1" opacity=".7"/>')
    s.add(f'<rect y="238" width="{W}" height="12" fill="#1d1233"/><path d="M0 238.5H350" stroke="{GOLD}" stroke-width="1.2" opacity=".8"/>')
    s.glow(175, 228, 96, WARM, .30, 13)
    f, rnd2 = S(), random.Random(23)
    for cx in (52, 300):
        f.add(f'<ellipse cx="{cx}" cy="249" rx="50" ry="9" fill="#0a0613"/><ellipse cx="{cx}" cy="247.6" rx="50" ry="9" fill="none" stroke="{GOLD}" stroke-width=".8" opacity=".5"/>')
        f.glow(cx, 238, 20, GOLD, .7); f.add(f'<rect x="{cx - 2}" y="238" width="4" height="7" rx="1" fill="#e9defd" opacity=".8"/><path d="M{cx} 232C{cx + 2.4} 235 {cx + 1.6} 238 {cx} 238C{cx - 1.6} 238 {cx - 2.4} 235 {cx} 232Z" fill="{GOLDL}"/>')
    ppl = [person(rnd2, 12, 233, 15), person(rnd2, 102, 242, 11.5, True, False, -1), person(rnd2, 250, 242, 12), person(rnd2, 340, 232, 15.5, True, False, -1)]
    draw_people(f, ppl, '#0a0613', GOLD, rimop=.6)
    return s.svg('#1a1030'), f.svg(), 170, 227


# ---------- 3. Le petit théâtre ----------
def theatre():
    s, rnd = S(), random.Random(33)
    for i, x in enumerate(range(0, W, 14)):
        s.add(f'<rect x="{x}" y="0" width="14" height="206" fill="{("#2b1652", "#3a2070")[i % 2]}"/><rect x="{x + 10}" y="0" width="4" height="206" fill="#1d0f3a" opacity=".55"/>')
    s.add(f'<rect width="{W}" height="206" fill="{s.lin([(0, INK, .7), (.6, INK, .05), (1, INK, .3)])}"/>')
    s.glow(175, 140, 116, PALE, .36)
    s.beam(60, 22, 175, 150, 226, LILAC, .34, blur=3); s.beam(290, 22, 175, 150, 226, GOLD, .30, blur=3)
    # plancher
    s.add(f'<rect y="204" width="{W}" height="34" fill="{s.lin([(0, "#6a4696", 1), (1, "#3d2658", 1)])}"/>'); boards(s, 204, 238, '#2a1946', .6, step=26)
    s.glow(175, 226, 110, WARM, .34, 13)
    # rideaux d'avant-scène
    for sd in (1, -1):
        t = f'translate({0 if sd == 1 else W} 0) scale({sd} 1)'
        g = s.lin([(0, '#4a2688', 1), (.5, '#7a4ad0', 1), (1, '#3b2166', 1)], 0, 0, 1, 0)
        s.add(f'<g transform="{t}"><path d="M0 0H92C88 60 58 108 30 132C40 160 50 184 54 206H0Z" fill="{g}"/>'
              '<path d="M14 0C12 60 10 104 12 132C14 160 16 184 16 206M40 0C38 56 30 100 22 130C28 160 34 186 36 206M66 0C62 50 46 100 28 131" stroke="#2c1750" stroke-width="2.6" fill="none" opacity=".8"/>'
              '<path d="M80 0C76 54 54 102 30 130" stroke="#a884ee" stroke-width="1.1" fill="none" opacity=".7"/>'
              f'<path d="M6 126Q20 138 34 130" stroke="{GOLD}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M33 131V150" stroke="{GOLD}" stroke-width="2"/><path d="M30 148H36L37 160H29Z" fill="{GOLD}"/></g>')
    # frise festonnée et frange dorée
    for i in range(5):
        x0, x1 = i * 70, (i + 1) * 70; xm = x0 + 35
        s.add(f'<path d="M{x0} 0H{x1}V20Q{xm} 50 {x0} 20Z" fill="{s.lin([(0, "#5a35a0", 1), (1, "#3b2166", 1)])}"/><path d="M{x0 + 16} 6Q{xm} 30 {x1 - 16} 6M{x0 + 30} 4Q{xm} 16 {x1 - 30} 4" stroke="#2c1750" stroke-width="2" fill="none" opacity=".7"/>'
              f'<path d="M{x0} 20Q{xm} 50 {x1} 20" stroke="{GOLD}" stroke-width="3.2" stroke-dasharray="1.3 1.7" fill="none"/><path d="M{x0} 18.6Q{xm} 48.6 {x1} 18.6" stroke="{GOLDL}" stroke-width="1" fill="none"/>')
    s.add(f'<rect width="{W}" height="11" fill="#3b2166"/><path d="M0 11H350" stroke="{GOLD}" stroke-width="1.6"/>')
    for x in range(35, W, 70): s.star4(x, 5.5, 3.2, GOLDL)
    # rampe
    s.add(f'<rect y="238" width="{W}" height="12" fill="#150d28"/><path d="M0 238.5H350" stroke="{GOLD}" stroke-width="1.4"/>')
    for x in range(22, W, 26):
        s.glow(x, 234, 13, GOLDL, .6); s.add(f'<path d="M{x - 5} 239A5 5 0 0 1 {x + 5} 239Z" fill="#0d0818"/><circle cx="{x}" cy="236.6" r="1.4" fill="{WARM}"/>')
    f, rnd2 = S(), random.Random(34)
    back, front = [], []
    for x in range(8, W + 20, 27):
        f.add(f'<rect x="{x - 11}" y="238" width="22" height="24" rx="7" fill="#2a1650"/><path d="M{x - 7} 239H{x + 7}" stroke="{GOLD}" stroke-width="1" opacity=".6"/>')
        if rnd2.random() < .85: back.append(person(rnd2, x + rnd2.uniform(-2, 2), 235, 7))
    draw_people(f, back, '#120a22', LILAC, rimop=.55)
    for x in range(-4, W + 40, 43):
        f.add(f'<rect x="{x - 18}" y="248" width="36" height="20" rx="11" fill="#1d1038"/><path d="M{x - 11} 249H{x + 11}" stroke="{GOLD}" stroke-width="1.1" opacity=".7"/>')
        if rnd2.random() < .9: front.append(person(rnd2, x + rnd2.uniform(-2, 2), 244, 11))
    draw_people(f, front, '#0a0613', LILAC, rimop=.6)
    return s.svg('#160d28'), f.svg(), 160, 225


# ---------- 4. Le festival d'été ----------
def festival():
    s, rnd = S(), random.Random(44)
    s.add(f'<rect width="{W}" height="208" fill="{s.lin([(0, "#170e33", 1), (.42, "#4a2f86", 1), (.68, "#a568b4", 1), (.86, "#f2a56b", 1), (1, "#f8d58a", 1)])}"/>')
    for _ in range(46):
        s.add(f'<circle cx="{rnd.uniform(0, W):.1f}" cy="{rnd.uniform(0, 86):.1f}" r="{rnd.uniform(.3, .9):.2f}" fill="#ffffff" opacity="{rnd.uniform(.3, .9):.2f}"/>')
    for cx, cy, rx, c in ((70, 118, 60, ROSE), (270, 104, 74, MAUVE), (190, 140, 90, GOLDL)):
        s.add(f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="7" fill="{c}" opacity=".28" filter="url(#b5)"/>')
    s.glow(175, 200, 170, WARM, .7, 90)
    # lointain : collines, grande roue, tentes
    s.add('<path d="M0 190Q40 170 84 184T170 180T262 186T350 174V208H0Z" fill="#3a2068"/><path d="M0 198Q60 184 120 194T240 192T350 190V208H0Z" fill="#2a1650"/>')
    s.add('<g stroke="#2a1650" fill="none"><circle cx="72" cy="158" r="24" stroke-width="2"/><path d="M72 134V182M48 158H96M55 141L89 175M55 175L89 141" stroke-width="1"/><path d="M72 158L60 194M72 158L84 194" stroke-width="2.4"/></g>')
    for a in range(0, 360, 45):
        s.bulb(72 + 24 * math.cos(math.radians(a)), 158 + 24 * math.sin(math.radians(a)), 1.5, GOLDL, 3, .7)
    s.add('<path d="M268 192L284 172L300 192ZM296 194L308 178L320 194Z" fill="#2a1650"/><path d="M284 172V164M308 178V171" stroke="#2a1650" stroke-width="1"/><path d="M284 164L291 166.5L284 169ZM308 171L314 173L308 175Z" fill="#b794f6"/>')
    # structure de la scène
    s.add('<path d="M14 40Q175 -30 336 40V52Q175 -14 14 52Z" fill="#0f0920"/>')
    lat = ''.join(f'M{x} 50L{x + 9} 62L{x + 18} 50' for x in range(16, 334, 18))
    s.add(f'<rect x="14" y="50" width="322" height="12" fill="#120a22"/><path d="{lat}" stroke="#4a3a70" stroke-width=".9" fill="none"/><path d="M14 50H336M14 62H336" stroke="#4a3a70" stroke-width="1"/>')
    for x0 in (14, 314):
        lt = ''.join(f'M{x0} {y}L{x0 + 22} {y + 16}M{x0 + 22} {y}L{x0} {y + 16}' for y in range(62, 206, 16))
        s.add(f'<rect x="{x0}" y="62" width="22" height="146" fill="#120a22"/><path d="{lt}" stroke="#4a3a70" stroke-width=".9" fill="none"/><path d="M{x0} 62V208M{x0 + 22} 62V208" stroke="#4a3a70" stroke-width="1"/>')
        s.add(f'<rect x="{x0 + 3}" y="84" width="16" height="50" fill="#7a4ad0"/><path d="M{x0 + 3} 134L{x0 + 11} 127L{x0 + 19} 134Z" fill="#120a22"/>'); s.star4(x0 + 11, 104, 5.5, GOLDL)
    for i, x in enumerate(range(52, 300, 31)):
        c = (GOLDL, LILAC)[i % 2]
        s.beam(x, 5, 175 + (x - 175) * .3, 52, 214, c, .32, yt=66, blur=3)
        s.add(f'<rect x="{x - 4}" y="60" width="8" height="7" rx="1.5" fill="#0a0613"/>'); s.bulb(x, 68, 1.8, c, 3.6, .8)
    swag(s, 36, 52, 175, 44, 7, 8, GOLDL, r=1.3, op=.6); swag(s, 175, 44, 314, 52, 7, 8, GOLDL, r=1.3, op=.6)
    # enceintes, plateau
    for x0 in (40, 286):
        s.add(f'<rect x="{x0}" y="150" width="24" height="56" rx="2" fill="#0d0818" stroke="#33224f"/><circle cx="{x0 + 12}" cy="166" r="7" fill="#150d24" stroke="#33224f"/><circle cx="{x0 + 12}" cy="190" r="9" fill="#150d24" stroke="#33224f"/>')
    s.add(f'<rect y="206" width="{W}" height="32" fill="{s.lin([(0, "#4a2f6e", 1), (1, "#241637", 1)])}"/>'); boards(s, 206, 238, '#150d24', .55, step=34)
    s.add(f'<rect y="238" width="{W}" height="12" fill="#0f0920"/><path d="M0 238.5H350" stroke="{GOLD}" stroke-width="1.3" opacity=".85"/>')
    s.glow(175, 226, 120, WARM, .36, 14)
    f, rnd2 = S(), random.Random(45)
    draw_people(f, row(rnd2, 232, 5.0, 12.5, .35, .15, lane=52), '#1d1236', ROSE, GOLDL, rimop=.5)
    f.add(f'<path d="M66 250V192" stroke="#0a0613" stroke-width="1.6"/><path d="M66 192L94 200L66 208Z" fill="{MAUVE}"/><path d="M290 250V198" stroke="#0a0613" stroke-width="1.6"/><path d="M290 198L264 205L290 212Z" fill="{GOLD}"/>')
    draw_people(f, row(rnd2, 240, 8.2, 20.5, .45, .2, lane=44), '#120a22', GOLD, GOLDL, rimop=.55)
    draw_people(f, row(rnd2, 249, 12.5, 30, .45, .15, lane=34), '#0a0613', GOLD, GOLDL, rimop=.6)
    return s.svg('#170e33'), f.svg(), 152, 224


# ---------- 5. La grande salle ----------
def salle():
    s, rnd = S(), random.Random(55)
    s.add(f'<rect width="{W}" height="{H}" fill="{s.lin([(0, "#0b0616", 1), (1, "#1a0f33", 1)])}"/>')
    # écran géant
    s.add('<clipPath id="ecran"><rect x="56" y="34" width="238" height="160" rx="3"/></clipPath>')
    s.add('<rect x="52" y="30" width="246" height="168" rx="5" fill="#08050f"/><rect x="56" y="34" width="238" height="160" rx="3" fill="#1d1040"/>')
    rings = ''.join(f'<circle cx="175" cy="118" r="{r}" fill="none" stroke="{(MAUVE, GOLD)[i % 2]}" stroke-width="{2.2 if i % 2 else 3.2}" opacity="{max(.08, .36 - i * .028):.2f}"/>' for i, r in enumerate(range(22, 190, 13)))
    rays = ''.join(f'<path d="M175 118L{175 + 260 * math.cos(math.radians(a)):.0f} {118 + 260 * math.sin(math.radians(a)):.0f}" stroke="{PALE}" stroke-width="1" opacity=".07"/>' for a in range(0, 360, 10))
    s.add(f'<g clip-path="url(#ecran)">{rays}{rings}<circle cx="175" cy="118" r="150" fill="{s.rad([(0, GOLDL, .55), (.3, MAUVE, .28), (1, MAUVE, 0)])}"/></g>')
    s.add(f'<rect x="56" y="34" width="238" height="160" rx="3" fill="none" stroke="{MAUVE}" stroke-width="1" opacity=".6"/>')
    mot(s, 'TIZI ANA', 175, 44, 26, GOLDL, GOLD)
    for x, y, z in ((74, 104, 5), (104, 150, 4), (88, 176, 3), (276, 100, 5), (250, 146, 4), (270, 178, 3)): s.star4(x, y, z, PALE, .8)
    # enceintes suspendues
    for x0, sd in ((30, 1), (320, -1)):
        for i in range(7):
            y = 38 + i * 11; x = x0 + sd * i * 1.3
            s.add(f'<path d="M{x - 9} {y}H{x + 9}L{x + 8} {y + 9}H{x - 8}Z" fill="#08050f" stroke="#33224f" stroke-width=".7"/>')
    # pont lumière et faisceaux
    s.add('<rect x="0" y="8" width="350" height="12" fill="#08050f"/>')
    s.add(f'<path d="{"".join(f"M{x} 8L{x + 8} 20L{x + 16} 8" for x in range(0, 350, 16))}" stroke="#3d2a5e" stroke-width=".8" fill="none"/><path d="M0 8H350M0 20H350" stroke="#3d2a5e" stroke-width="1"/>')
    xs = list(range(24, 330, 30))
    for i, x in enumerate(xs):
        c = (MAUVE, GOLD, PALE)[i % 3]; tx = 175 + (175 - x) * (.55 if i % 2 else -.35)
        s.beam(x, 4, tx, 46, 226, c, .52, yt=24, blur=3)
    for i, x in enumerate(xs):
        c = (MAUVE, GOLD, PALE)[i % 3]
        s.add(f'<rect x="{x - 4.5}" y="18" width="9" height="8" rx="2" fill="#08050f"/>'); s.bulb(x, 26, 2, c, 4, .9, '#ffffff')
    s.add(f'<ellipse cx="96" cy="160" rx="110" ry="34" fill="{MAUVE}" opacity=".2" filter="url(#b14)"/><ellipse cx="262" cy="150" rx="100" ry="30" fill="{GOLD}" opacity=".18" filter="url(#b14)"/>')
    # plateau brillant
    s.add(f'<rect y="204" width="{W}" height="34" fill="{s.lin([(0, "#3a2068", 1), (1, "#150d28", 1)])}"/>')
    for x in range(40, 330, 44):
        s.add(f'<rect x="{x}" y="205" width="10" height="33" fill="{(MAUVE, GOLD)[(x // 44) % 2]}" opacity=".10" filter="url(#b3)"/>')
    s.add('<path d="M0 204.5H350" stroke="#7a5aa8" stroke-width="1" opacity=".7"/>')
    s.add(f'<rect y="238" width="{W}" height="12" fill="#08050f"/><path d="M0 238.5H350" stroke="{GOLDL}" stroke-width="2"/><path d="M0 238.5H350" stroke="{GOLD}" stroke-width="6" opacity=".45" filter="url(#b2)"/>')
    s.glow(175, 226, 126, WARM, .36, 14)
    f, rnd2 = S(), random.Random(56)
    draw_people(f, row(rnd2, 231, 4.6, 11.5, .32, .55, lane=50), '#221540', MAUVE, PALE, rimop=.45)
    draw_people(f, row(rnd2, 236, 6.4, 15.5, .4, .5, lane=46), '#1a1034', MAUVE, PALE, rimop=.5)
    draw_people(f, row(rnd2, 242, 9.0, 22, .45, .45, lane=40), '#120a22', LILAC, PALE, rimop=.55)
    draw_people(f, row(rnd2, 250, 12.5, 30, .45, .35, lane=34), '#0a0613', LILAC, PALE, rimop=.6)
    return s.svg('#0b0616'), f.svg(), 144, 223


# ---------- 6. L'arène ----------
def arene():
    s, rnd = S(), random.Random(66)
    s.add(f'<rect width="{W}" height="{H}" fill="{s.lin([(0, "#07040f", 1), (1, "#170d2e", 1)])}"/>')
    # gradins du fond, constellés de lumières
    for k in range(5):
        yk, hk = 150 - k * 27, 21
        def yy(x, off): return yk + off - 22 * ((x - 175) / 175) ** 2
        top = ' '.join(f'{x},{yy(x, 0):.1f}' for x in range(0, 351, 10)); bot = ' '.join(f'{x},{yy(x, hk):.1f}' for x in range(350, -1, -10))
        s.add(f'<polygon points="{top} {bot}" fill="{mix("#150d2a", "#22143f", k / 4)}"/>')
        s.add(f'<polyline points="{" ".join(f"{x},{yy(x, hk + 1.6):.1f}" for x in range(0, 351, 10))}" fill="none" stroke="{MAUVE}" stroke-width=".8" opacity=".55"/>')
        for r_ in range(4):
            x = rnd.uniform(0, 4)
            while x < W:
                if rnd.random() < .62:
                    c = rnd.choice((PALE, PALE, GOLDL, '#ffffff', MAUVE))
                    s.add(f'<circle cx="{x:.1f}" cy="{yy(x, 3 + r_ * 4.6) + rnd.uniform(-.8, .8):.1f}" r="{rnd.uniform(.45, 1.0):.2f}" fill="{c}" opacity="{rnd.uniform(.35, 1):.2f}"/>')
                x += rnd.uniform(3.2, 5.6)
    s.add(f'<rect width="{W}" height="180" fill="{s.rad([(0, INK, 0), (.6, INK, .1), (1, INK, .75)], .5, .6, .7)}"/>')
    # écrans latéraux
    for x0 in (6, 284):
        s.add(f'<rect x="{x0}" y="62" width="60" height="78" rx="3" fill="#08050f"/><rect x="{x0 + 3}" y="65" width="54" height="72" rx="2" fill="{s.lin([(0, "#5a35a0", 1), (1, "#2a1650", 1)])}"/>')
        s.glow(x0 + 30, 96, 34, GOLDL, .45); s.star4(x0 + 30, 86, 10, GOLDL, .95); s.star4(x0 + 30, 86, 4.5, '#ffffff', .9); mot(s, 'TIZI' if x0 < 100 else 'ANA', x0 + 30, 106, 15, '#ffffff', GOLDL)
    # couronne de projecteurs et faisceaux
    s.add('<ellipse cx="175" cy="16" rx="130" ry="11" fill="none" stroke="#1d1236" stroke-width="6"/><ellipse cx="175" cy="16" rx="130" ry="11" fill="none" stroke="#3d2a5e" stroke-width="1"/>')
    pts = [(175 + 130 * math.cos(math.radians(a)), 16 + 11 * math.sin(math.radians(a))) for a in range(15, 180, 15)]
    for i, (x, y) in enumerate(pts):
        c = (GOLD, MAUVE, PALE)[i % 3]; tx = 175 + (x - 175) * (-1.1 if i % 2 else 1.5)
        s.beam(x, 4, tx, 50, 228, c, .40, yt=y, blur=3)
    for i, (x, y) in enumerate(pts): s.bulb(x, y, 2, (GOLD, MAUVE, PALE)[i % 3], 4, .9, '#ffffff')
    s.add(f'<ellipse cx="175" cy="150" rx="170" ry="40" fill="{MAUVE}" opacity=".13" filter="url(#b14)"/>')
    # scène ronde
    s.add(f'<ellipse cx="175" cy="232" rx="168" ry="22" fill="{s.lin([(0, "#3a2068", 1), (1, "#1a0f33", 1)])}"/><ellipse cx="175" cy="232" rx="168" ry="22" fill="none" stroke="{GOLD}" stroke-width="5" opacity=".4" filter="url(#b2)"/><ellipse cx="175" cy="232" rx="168" ry="22" fill="none" stroke="{GOLDL}" stroke-width="1.6"/>')
    s.add(f'<ellipse cx="175" cy="231" rx="110" ry="13" fill="none" stroke="{MAUVE}" stroke-width="1" opacity=".5"/>')
    s.glow(175, 228, 120, WARM, .38, 14)
    confetti(s, rnd, 110, (GOLD, GOLDL, MAUVE, PALE))
    f, rnd2 = S(), random.Random(67)
    draw_people(f, row(rnd2, 230, 4.2, 10, .36, .7, lane=48), '#20143d', PALE, PALE, rimop=.45)
    draw_people(f, row(rnd2, 235, 5.8, 14, .44, .65, lane=46), '#170e2c', PALE, PALE, rimop=.5)
    draw_people(f, row(rnd2, 241, 8.2, 20, .5, .6, lane=42), '#0f0920', LILAC, PALE, rimop=.55)
    draw_people(f, row(rnd2, 249, 12.0, 29, .5, .45, lane=34), '#08050f', LILAC, PALE, rimop=.6)
    confetti(f, rnd2, 14, (GOLD, GOLDL, MAUVE), 20, 240, big=True)
    return s.svg('#07040f'), f.svg(), 134, 224


# ---------- 7. Las Vegas ----------
def vegas():
    s, rnd = S(), random.Random(77)
    s.add(f'<rect width="{W}" height="{H}" fill="{s.lin([(0, "#1a0f33", 1), (.7, "#3a1f6a", 1), (1, "#4a2a7a", 1)])}"/>')
    # rideau de lumières
    for x in range(6, W, 8):
        s.add(f'<path d="M{x} 0V206" stroke="{GOLD}" stroke-width=".6" opacity=".16"/>')
        y = rnd.uniform(2, 14)
        while y < 204:
            c = rnd.choice((GOLDL, WARM, GOLD, PALE)); r = rnd.uniform(.5, 1.25)
            s.add(f'<circle cx="{x}" cy="{y:.1f}" r="{r:.2f}" fill="{c}" opacity="{rnd.uniform(.4, 1):.2f}"/>'); y += rnd.uniform(6, 15)
    s.glow(175, 150, 190, GOLD, .34)
    # éventail de rayons
    for i, a in enumerate(range(-90, 91, 12)):
        a0, a1 = math.radians(a - 3.6 - 90), math.radians(a + 3.6 - 90); R = 210
        c = (GOLD, MAUVE)[i % 2]
        s.add(f'<polygon points="175,206 {175 + R * math.cos(a0):.1f},{206 + R * math.sin(a0):.1f} {175 + R * math.cos(a1):.1f},{206 + R * math.sin(a1):.1f}" fill="{s.rad([(0, c, .5), (1, c, .04)], .5, 1, 1)}" filter="url(#b1)"/>')
    for R, n in ((84, 13), (126, 19)):
        s.add(f'<path d="M{175 - R} 206A{R} {R} 0 0 1 {175 + R} 206" fill="none" stroke="{GOLD}" stroke-width="1.4" opacity=".75"/>')
        for i in range(n):
            a = math.radians(180 + 180 * i / (n - 1)); s.bulb(175 + R * math.cos(a), 206 + R * math.sin(a), 1.9, GOLDL, 3.6, .7)
    # colonnes lumineuses
    for x0 in (58, 280):
        s.add(f'<rect x="{x0}" y="70" width="12" height="136" rx="6" fill="{s.lin([(0, GOLDL, .9), (1, GOLD, .25)])}"/><rect x="{x0 - 5}" y="64" width="22" height="8" rx="2" fill="{GOLD}"/><rect x="{x0 - 5}" y="200" width="22" height="7" rx="2" fill="{GOLD}"/>')
        s.add(f'<rect x="{x0 - 6}" y="70" width="24" height="136" fill="{GOLD}" opacity=".35" filter="url(#b5)"/>')
        for y in range(80, 200, 14): s.add(f'<circle cx="{x0 + 6}" cy="{y}" r="2" fill="#ffffff" opacity=".9"/>')
    # grand escalier
    for i in range(6):
        y = 206 - (5 - i) * 8.5; hw = 62 + i * 10
        s.add(f'<rect x="{175 - hw}" y="{y - 8.5:.1f}" width="{2 * hw}" height="8.5" fill="{mix("#3a2068", "#5a35a0", i / 5)}"/><path d="M{175 - hw} {y - 8.5:.1f}H{175 + hw}" stroke="{GOLDL}" stroke-width="1.2"/><path d="M{175 - hw} {y - 8.5:.1f}H{175 + hw}" stroke="{GOLD}" stroke-width="4" opacity=".5" filter="url(#b2)"/>')
    # faisceaux
    for i, (xt, xb) in enumerate(((20, 150), (70, 230), (130, 120), (220, 230), (280, 120), (330, 200))):
        s.beam(xt, 5, xb, 54, 226, (WARM, LILAC)[i % 2], .34, blur=3)
    # arche d'ampoules
    def arc(rx, ry, n, r, c, op):
        for i in range(n + 1):
            a = math.radians(180 + 180 * i / n); s.bulb(175 + rx * math.cos(a), 252 + ry * math.sin(a), r, c, 3.4, op)
    s.add('<path d="M3 252A172 244 0 0 1 347 252" fill="none" stroke="#1a0f33" stroke-width="15"/><path d="M3 252A172 244 0 0 1 347 252" fill="none" stroke="#f2c66d" stroke-width="16.5" opacity=".28"/><path d="M3 252A172 244 0 0 1 347 252" fill="none" stroke="#1a0f33" stroke-width="13"/>')
    arc(176, 248, 46, 2.3, GOLDL, .75); arc(168, 240, 44, 1.5, PALE, .55)
    s.glow(175, 9, 30, GOLDL, .9); s.star4(175, 9, 15, GOLDL); s.star4(175, 9, 7.5, '#ffffff')
    # bouquets d'étincelles
    for cx, cy, R, c in ((64, 46, 24, GOLDL), (288, 40, 28, LILAC), (40, 110, 15, PALE), (312, 104, 16, GOLDL)):
        s.glow(cx, cy, R * 1.2, c, .35)
        for k in range(14):
            a = math.radians(k * 360 / 14 + 8); r0, r1 = R * .28, R * rnd.uniform(.8, 1.05)
            s.add(f'<path d="M{cx + r0 * math.cos(a):.1f} {cy + r0 * math.sin(a):.1f}L{cx + r1 * math.cos(a):.1f} {cy + r1 * math.sin(a):.1f}" stroke="{c}" stroke-width="1" stroke-linecap="round" opacity=".85"/><circle cx="{cx + r1 * math.cos(a):.1f}" cy="{cy + r1 * math.sin(a):.1f}" r="1.1" fill="#ffffff"/>')
    mot(s, 'TIZI ANA', 175, 40, 17, GOLDL, GOLD, plaque=True)
    # plateau miroir
    s.add(f'<rect y="206" width="{W}" height="32" fill="{s.lin([(0, "#6a45a8", 1), (1, "#2a1650", 1)])}"/>')
    for x in range(22, 340, 26): s.add(f'<rect x="{x}" y="207" width="7" height="31" fill="{GOLDL}" opacity=".16" filter="url(#b2)"/>')
    s.add(f'<rect y="238" width="{W}" height="12" fill="#150d28"/><path d="M0 238.5H350" stroke="{GOLDL}" stroke-width="2.2"/><path d="M0 238.5H350" stroke="{GOLD}" stroke-width="7" opacity=".5" filter="url(#b2)"/>')
    for x in range(8, W, 14): s.add(f'<circle cx="{x}" cy="244" r="1.6" fill="{GOLDL}"/>')
    s.glow(175, 226, 130, WARM, .46, 15)
    confetti(s, rnd, 80, (GOLD, GOLDL, WARM))
    f, rnd2 = S(), random.Random(78)
    draw_people(f, row(rnd2, 230, 4.2, 10, .38, .7, lane=48), '#2a1a48', GOLDL, WARM, rimop=.5)
    draw_people(f, row(rnd2, 235, 5.8, 14, .46, .65, lane=46), '#1d1236', GOLDL, WARM, rimop=.55)
    draw_people(f, row(rnd2, 241, 8.2, 20, .5, .6, lane=42), '#120a22', GOLD, WARM, rimop=.6)
    draw_people(f, row(rnd2, 249, 12.0, 29, .5, .45, lane=34), '#08050f', GOLD, WARM, rimop=.65)
    confetti(f, rnd2, 18, (GOLD, GOLDL, WARM), 10, 240, big=True)
    return s.svg('#1a0f33'), f.svg(), 144, 223


SALLES = [('1-cave', 'Ma cave', cave), ('2-cafe', 'Le café-concert', cafe), ('3-theatre', 'Le petit théâtre', theatre), ('4-festival', "Le festival d'été", festival),
          ('5-salle', 'La grande salle', salle), ('6-arene', "L'arène", arene), ('7-vegas', 'Las Vegas', vegas)]


def main():
    avatar = Image.open(sys.argv[1]).convert('RGBA'); out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
    voulu = set(sys.argv[3:])
    for cle, nom, fn in SALLES:
        if voulu and cle not in voulu: continue
        bg, fg, h, pied = fn()
        (out / f'{cle}-fond.svg').write_text(bg, encoding='utf8')
        subprocess.run(['rsvg-convert', str(out / f'{cle}-fond.svg'), '-o', str(out / f'{cle}-fond.png')], check=True)
        fond = Image.open(out / f'{cle}-fond.png').convert('RGBA')
        fond.convert('RGB').save(out / f'{cle}-fond.jpg', quality=90)
        hh = h * K; av = avatar.resize((round(avatar.width * hh / avatar.height), hh), Image.LANCZOS)
        vue = fond.copy(); vue.alpha_composite(av, ((W * K - av.width) // 2, pied * K - hh))
        if fg:
            (out / f'{cle}-public.svg').write_text(fg, encoding='utf8')
            subprocess.run(['rsvg-convert', str(out / f'{cle}-public.svg'), '-o', str(out / f'{cle}-public.png')], check=True)
            vue.alpha_composite(Image.open(out / f'{cle}-public.png').convert('RGBA'))
        vue.convert('RGB').save(out / f'{cle}-vue.jpg', quality=90)
        print(cle, nom, 'avatar', h, 'pieds', pied, 'public' if fg else 'sans public')


if __name__ == '__main__':
    main()
