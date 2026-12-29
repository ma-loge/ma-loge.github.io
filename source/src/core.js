'use strict';
/* =====================================================================
   CŒUR : données (aliments, repas) et calculs. Repris de Rang S, sans le sport.
   Aucun accès à la page ici : tout se teste séparément.
   ===================================================================== */

const JOURS = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
const JOURS_L = { lun: 'Lundi', mar: 'Mardi', mer: 'Mercredi', jeu: 'Jeudi', ven: 'Vendredi', sam: 'Samedi', dim: 'Dimanche' };
const SLOTS = ['pdj', 'dej', 'col', 'din'];
const SLOTS_L = { pdj: 'Petit-déjeuner', dej: 'Déjeuner', col: 'Collation', din: 'Dîner', extra: 'En plus' };
const RAYONS = [['fl', 'Fruits et légumes'], ['vi', 'Viandes et volailles'], ['po', 'Poissonnerie'], ['fr', 'Frais et œufs'], ['fe', 'Féculents et pain'],
  ['ep', 'Épicerie et conserves'], ['su', 'Surgelés'], ['pl', 'Placard à vérifier']];

/* ---------- Outils ---------- */
const r5 = x => Math.round(x / 5) * 5;
const r10 = x => Math.round(x / 10) * 10;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const norm = s => String(s || '').trim().toLowerCase();
function nf(x, d) { d = d || 0; return Number(x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }); }
function sgn(x, d) { const v = +(+x).toFixed(d || 0); return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v), d || 0); }
function isoOf(dt) { return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'); }
function dateOf(iso) { const a = String(iso).split('-').map(Number); return new Date(a[0], a[1] - 1, a[2], 12); }
function addDays(iso, n) { const d = dateOf(iso); d.setDate(d.getDate() + n); return isoOf(d); }
function dayNum(iso) { const a = String(iso).split('-').map(Number); return Math.round(Date.UTC(a[0], a[1] - 1, a[2]) / 864e5); }
function jourKey(iso) { return JOURS[(dateOf(iso).getDay() + 6) % 7]; }
function mondayOf(iso) { return addDays(iso, -((dateOf(iso).getDay() + 6) % 7)); }

/* =====================================================================
   1. Aliments
   Valeurs pour 100 g (ou 100 ml), moyennes de tables de composition.
   u1 / uN : mesure ménagère (singulier, pluriel) ; ug : grammes par mesure.
   m : 'f' fractions de mesure, 'n' pièces, 'c' cuillères.
   liq : quantités en ml. sg : afficher aussi les grammes. half : demi-pièces admises.
   pk : conditionnement courant [taille, singulier, pluriel]. pl : produit de placard.
   ===================================================================== */
const F = {};
function al(id, n, r, k, p, g, l, u1, uN, ug, m, o) { F[id] = Object.assign({ id, n, r, k, p, g, l, u1, uN, ug, m }, o || {}); }

al('poulet', 'Blanc de poulet', 'vi', 110, 23, 0, 1.8, 'blanc', 'blancs', 150, 'n', { sg: 1, half: 1 });
al('dinde', 'Escalope de dinde', 'vi', 105, 23.5, 0, 1.2, 'escalope', 'escalopes', 150, 'n', { sg: 1, half: 1 });
al('boeuf', 'Bœuf haché 5 % MG', 'vi', 125, 21, 0, 5, 'steak haché', 'steaks hachés', 125, 'n', { sg: 1, half: 1 });
al('porc', 'Filet mignon de porc', 'vi', 120, 22, 0, 3.5, 'part', 'parts', 175, 'n', { sg: 1, half: 1 });
al('jambon', 'Jambon blanc dégraissé', 'vi', 110, 20, 1, 3, 'tranche', 'tranches', 40, 'n');
al('blancdinde', 'Blanc de dinde en tranches', 'vi', 105, 21, 1.5, 1.5, 'tranche', 'tranches', 30, 'n');

al('saumon', 'Pavé de saumon', 'po', 200, 20.4, 0, 13.1, 'pavé', 'pavés', 130, 'n', { sg: 1, half: 1 });
al('cabillaud', 'Filet de cabillaud', 'po', 78, 17.9, 0, 0.7, 'filet', 'filets', 140, 'n', { sg: 1, half: 1 });
al('thon', 'Thon au naturel en boîte', 'ep', 143, 26.8, 0, 3.9, 'petite boîte', 'petites boîtes', 100, 'f', { sg: 1, pk: [100, 'petite boîte', 'petites boîtes'] });

al('oeuf', 'Œufs', 'fr', 143, 12.6, 0.7, 9.9, '', '', 55, 'n');
al('skyr', 'Skyr nature', 'fr', 60, 10.5, 4, 0.2, 'pot', 'pots', 150, 'f', { sg: 1, pk: [150, 'pot', 'pots'] });
al('lait', 'Lait demi-écrémé sans lactose', 'fr', 46, 3.3, 4.8, 1.5, 'verre', 'verres', 250, 'f', { liq: 1, pk: [1000, 'brique d’un litre', 'briques d’un litre'] });
al('emmental', 'Emmental râpé', 'fr', 370, 27, 0, 29, 'poignée', 'poignées', 30, 'f', { sg: 1, pk: [200, 'sachet', 'sachets'] });
al('mozza', 'Mozzarella', 'fr', 250, 18, 2, 19, 'boule', 'boules', 125, 'f', { pk: [125, 'boule', 'boules'] });
al('feta', 'Feta', 'fr', 265, 14, 1, 22, 'bloc', 'blocs', 200, 'f', { sg: 1, pk: [200, 'bloc', 'blocs'] });
al('parmesan', 'Parmesan râpé', 'fr', 400, 36, 0, 28, 'c. à soupe', 'c. à soupe', 7, 'c', { pl: 1 });
al('creme', 'Crème légère 15 %', 'fr', 160, 2.5, 4, 15, 'c. à soupe', 'c. à soupe', 15, 'c', { pk: [200, 'briquette', 'briquettes'] });

al('avoine', 'Flocons d’avoine', 'fe', 370, 13, 59, 7, 'c. à soupe', 'c. à soupe', 10, 'c', { sg: 1 });
al('pain', 'Pain complet', 'fe', 250, 9, 44, 3, 'tranche', 'tranches', 40, 'n');
al('riz', 'Riz basmati (cru)', 'fe', 350, 7.5, 77, 0.8, 'verre', 'verres', 180, 'f', { sg: 1 });
al('pates', 'Pâtes complètes (crues)', 'fe', 350, 13, 66, 2.5, 'verre', 'verres', 80, 'f', { sg: 1 });
al('semoule', 'Semoule de couscous (crue)', 'fe', 360, 12.5, 72, 1.5, 'verre', 'verres', 170, 'f', { sg: 1 });
al('wrap', 'Tortillas de blé', 'fe', 300, 8, 50, 7, '', '', 60, 'n');
al('painburger', 'Pain burger complet', 'fe', 270, 9.5, 46, 4.5, '', '', 75, 'n');
al('galette', 'Galettes de riz', 'fe', 385, 8, 81, 3, '', '', 9, 'n', { pk: [120, 'paquet', 'paquets'] });

al('lentilles', 'Lentilles corail (sèches)', 'ep', 340, 25, 50, 1.5, 'verre', 'verres', 180, 'f', { sg: 1 });
al('haricotsr', 'Haricots rouges en boîte', 'ep', 110, 8, 15, 0.6, 'boîte', 'boîtes', 250, 'f', { sg: 1, pk: [250, 'boîte', 'boîtes'] });
al('poischiches', 'Pois chiches en boîte', 'ep', 130, 7, 17, 2.5, 'boîte', 'boîtes', 240, 'f', { sg: 1, pk: [240, 'boîte', 'boîtes'] });
al('tomconc', 'Tomates concassées', 'ep', 22, 1.1, 3.5, 0.2, 'boîte', 'boîtes', 400, 'f', { pk: [400, 'boîte', 'boîtes'] });
al('coulis', 'Coulis de tomate', 'ep', 35, 1.5, 6, 0.3, 'verre', 'verres', 200, 'f', { sg: 1, pk: [500, 'brique', 'briques'] });
al('coco', 'Lait de coco léger', 'ep', 75, 0.8, 2, 7, 'briquette', 'briquettes', 200, 'f', { liq: 1, pk: [200, 'briquette', 'briquettes'] });
al('mais', 'Maïs doux', 'ep', 90, 3, 16, 1.5, 'petite boîte', 'petites boîtes', 140, 'f', { pk: [140, 'petite boîte', 'petites boîtes'] });
al('huile', 'Huile d’olive', 'ep', 900, 0, 0, 100, 'c. à soupe', 'c. à soupe', 10, 'c', { pl: 1 });
al('bcac', 'Beurre de cacahuète', 'ep', 625, 25, 13, 52, 'c. à soupe', 'c. à soupe', 15, 'c', { pl: 1 });
al('amandes', 'Amandes ou noix', 'ep', 610, 20, 8, 54, 'poignée', 'poignées', 25, 'f', { sg: 1 });
al('miel', 'Miel', 'ep', 304, 0.3, 82, 0, 'c. à café', 'c. à café', 7, 'c', { pl: 1 });
al('choco', 'Chocolat noir 70 %', 'ep', 580, 9, 35, 43, 'carré', 'carrés', 10, 'n');
al('pesto', 'Pesto', 'ep', 470, 5, 5, 47, 'c. à soupe', 'c. à soupe', 15, 'c', { pl: 1 });

al('banane', 'Bananes', 'fl', 89, 1.1, 20, 0.3, '', '', 120, 'n');
al('pomme', 'Pommes', 'fl', 52, 0.3, 12, 0.2, '', '', 150, 'n');
al('clementine', 'Clémentines', 'fl', 47, 0.8, 10.5, 0.2, '', '', 70, 'n');
al('brocoli', 'Brocoli', 'fl', 30, 3, 3, 0.4, 'poignée', 'poignées', 100, 'f', { sg: 1 });
al('courgette', 'Courgettes', 'fl', 17, 1.2, 2.2, 0.3, '', '', 200, 'n', { half: 1 });
al('poivron', 'Poivrons', 'fl', 27, 1, 5, 0.3, '', '', 150, 'n', { half: 1 });
al('tomate', 'Tomates', 'fl', 18, 0.9, 3, 0.2, '', '', 120, 'n', { half: 1 });
al('carotte', 'Carottes', 'fl', 36, 0.8, 7, 0.2, '', '', 80, 'n');
al('oignon', 'Oignons', 'fl', 40, 1.1, 8, 0.1, '', '', 100, 'n', { half: 1 });
al('salade', 'Salade verte', 'fl', 15, 1.3, 1.5, 0.2, 'poignée', 'poignées', 30, 'f', { pk: [200, 'sachet ou une salade', 'sachets ou salades'] });
al('concombre', 'Concombre', 'fl', 12, 0.6, 2, 0.1, '', '', 300, 'n', { half: 1 });
al('champignons', 'Champignons de Paris', 'fl', 22, 3, 1.5, 0.3, 'barquette', 'barquettes', 250, 'f', { sg: 1, pk: [250, 'barquette', 'barquettes'] });
al('pdt', 'Pommes de terre', 'fl', 80, 2, 17, 0.1, '', '', 150, 'n', { sg: 1, half: 1 });

al('fruitsrouges', 'Fruits rouges surgelés', 'su', 45, 1, 8, 0.4, 'poignée', 'poignées', 80, 'f', { sg: 1 });
al('haricotsv', 'Haricots verts surgelés', 'su', 30, 2, 4, 0.2, 'poignée', 'poignées', 100, 'f', { sg: 1 });
al('epinards', 'Épinards surgelés', 'su', 23, 2.9, 1.5, 0.4, 'poignée', 'poignées', 100, 'f', { sg: 1 });
al('wok', 'Légumes pour wok surgelés', 'su', 35, 2, 5, 0.4, 'poignée', 'poignées', 100, 'f', { sg: 1 });

/* ---------- Recherche d'un aliment ----------
   Sans accents ni majuscules, « oe » pour « œ », pluriels confondus, mots dans n'importe quel ordre, petits mots ignorés,
   et une faute de frappe tolérée sur les mots d'au moins cinq lettres. */
const VIDES = new Set(['a', 'au', 'aux', 'd', 'de', 'des', 'du', 'en', 'et', 'l', 'la', 'le', 'les', 'un', 'une']);
const platTexte = s => String(s || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9%]+/g, ' ').trim();
const racineMot = w => (w.length > 3 ? w.replace(/[sx]$/, '') : w);
function motsCles(texte, tous) { return platTexte(texte).split(' ').filter(w => w && (tous || !VIDES.has(w))).map(racineMot); }
function fautes(a, b) {                                    // nombre de lettres à changer, ajouter ou enlever pour passer de a à b
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
/* Une faute admise à partir de cinq lettres, deux à partir de sept ; le mot cherché peut n'être que le début du mot trouvé. */
function presque(w, m) {
  const max = m.length >= 7 ? 2 : m.length >= 5 ? 1 : 0; if (!max || w[0] !== m[0]) return false;
  return [w, w.slice(0, m.length), w.slice(0, m.length + 1)].some(x => Math.abs(x.length - m.length) <= max && fautes(x, m) <= max);
}
/* Note d'un libellé pour les mots cherchés : 0 si l'un d'eux ne s'y retrouve pas ; plus c'est haut, mieux ça colle. */
function noteRecherche(mots, nom, alias) {
  const n = motsCles(nom, true), a = alias ? motsCles(alias, true) : [];
  let note = 0;
  for (const m of mots) {
    let s = 0;
    n.forEach((w, i) => {
      const v = w === m ? (i === 0 ? 100 : 80) : w.startsWith(m) ? (i === 0 ? 72 : 56) : presque(w, m) ? 22 : 0;      // pas de recherche au milieu des mots : « oeuf » ne doit pas ramener le bœuf
      if (v > s) s = v;
    });
    if (s < 50) for (const w of a) { const v = w === m ? 50 : w.startsWith(m) ? 40 : 0; if (v > s) s = v; }
    if (!s) return 0;
    note += s;
  }
  return note / mots.length - Math.min(12, n.length);        // à égalité, le libellé le plus court passe devant
}

/* Aliments et plats du quotidien (src/aliments.js, d'après la table Ciqual de l'Anses) : ils rejoignent la même table, marqués b.
   Ils servent au journal ; les recettes et les courses n'utilisent que les aliments ci-dessus, qui gardent la priorité à nom égal. */
if (typeof BASE !== 'undefined') {
  const cle = n => motsCles(n, true).join(' '), quotidien = new Set(BASE.map(b => cle(b[1])));
  for (const id of Object.keys(F)) if (quotidien.has(cle(F[id].n))) F[id].dbl = 1;      // même aliment des deux côtés : le journal montre celui du quotidien
  for (const b of BASE) {
    const o = b[9], f = { id: b[0], n: b[1], r: b[10], k: b[2], p: b[3], g: b[4], l: b[5], u1: b[6], uN: b[7], ug: b[8], m: o.includes('c') ? 'c' : o.includes('f') ? 'f' : 'n', b: 1, al: b[11] || '' };
    if (o.includes('d')) f.half = 1; if (o.includes('s')) f.sg = 1; if (o.includes('l')) f.liq = 1; if (b[12]) f.est = 1;
    F[f.id] = f;
  }
}
/* Aliments correspondant à une recherche, du meilleur au moins bon. */
function chercherAliments(q, max) {
  const mots = motsCles(q); if (!mots.length) return [];
  const out = [];
  for (const id of Object.keys(F)) { const f = F[id]; if (f.dbl) continue; const s = noteRecherche(mots, f.n, f.al); if (s > 0) out.push([s + (f.b ? 1.5 : 0), f]); }
  out.sort((x, y) => y[0] - x[0] || x[1].n.localeCompare(y[1].n, 'fr'));
  const net = out.filter(x => x[0] >= 40);                    // dès qu'un libellé colle vraiment, les « à une faute près » ne s'affichent plus
  return (net.length ? net : out).slice(0, max || 30).map(x => x[1]);
}

/* =====================================================================
   2. Repas
   s : créneaux possibles (pdj, dej, col, din).
   ing : [aliment, grammes, 1 si c'est le féculent qui s'ajuste à la cible du jour].
   ===================================================================== */
const MEALS = [];
function repas(id, s, n, t, tags, ing, st, steps, tip) { MEALS.push({ id, s, n, t, tags, ing, st: st || [], steps, tip: tip || '' }); }

/* Petits-déjeuners */
repas('b1', ['pdj'], 'Porridge à la banane', 5, ['rapide'],
  [['avoine', 40, 1], ['lait', 200], ['skyr', 150], ['banane', 120], ['amandes', 12.5]], ['cannelle'],
  ['Chauffe les flocons avec le lait 2 min au micro-ondes (ou 4 min à la casserole) en remuant.',
    'Hors du feu, ajoute le skyr et mélange bien. Un trait de lait si c’est trop épais.',
    'Ajoute la banane en rondelles, les amandes et une pincée de cannelle.']);
repas('b2', ['pdj'], 'Tartines aux œufs brouillés', 8, ['rapide'],
  [['pain', 80, 1], ['oeuf', 110], ['jambon', 80], ['tomate', 120]], [],
  ['Fais griller le pain.', 'Bats les œufs et cuis-les 2 min à feu doux dans une poêle antiadhésive, en remuant.',
    'Sers sur les tartines avec le jambon et la tomate en tranches.']);
repas('b3', ['pdj'], 'Bol de skyr, flocons et fruits rouges', 3, ['rapide'],
  [['skyr', 300], ['avoine', 40, 1], ['fruitsrouges', 80], ['amandes', 12.5], ['miel', 7]], [],
  ['Verse le skyr dans un bol.', 'Ajoute les flocons, les fruits rouges (décongelés la veille ou 30 s au micro-ondes) et les amandes.',
    'Termine par le miel.']);
repas('b4', ['pdj'], 'Pancakes banane-avoine', 10, ['famille'],
  [['banane', 120], ['oeuf', 110], ['avoine', 40, 1], ['skyr', 150], ['miel', 7]], [],
  ['Écrase la banane, mélange avec les œufs et les flocons (mixés si tu veux une pâte lisse).',
    'Cuis 4 petits pancakes, 1 à 2 min par face, dans une poêle antiadhésive.', 'Sers avec le skyr et le miel.'],
  'La pâte se double facilement pour toute la famille.');
repas('b5', ['pdj'], 'Smoothie banane-skyr et tartine', 3, ['rapide', 'à emporter'],
  [['lait', 200], ['skyr', 150], ['banane', 120], ['pain', 40, 1]], [],
  ['Mixe le lait, le skyr et la banane.', 'Mange la tartine grillée à côté.']);
repas('b6', ['pdj'], 'Omelette jambon-fromage', 8, ['rapide'],
  [['oeuf', 110], ['jambon', 80], ['emmental', 15], ['pain', 80, 1]], [],
  ['Bats les œufs et verse-les dans une poêle chaude.', 'Ajoute le jambon en lanières et le fromage, replie quand l’omelette est prise.',
    'Sers avec le pain grillé.']);
repas('b7', ['pdj'], 'Overnight oats chocolat-cacahuète', 3, ['à préparer la veille', 'à emporter'],
  [['avoine', 40, 1], ['lait', 200], ['skyr', 150], ['bcac', 15]], ['cacao non sucré'],
  ['La veille, mélange dans un bocal les flocons, le lait, le skyr et une cuillère à café de cacao non sucré.',
    'Laisse au frigo toute la nuit.', 'Le matin, ajoute le beurre de cacahuète. Ça se mange froid, même en route.']);

/* Déjeuners */
repas('l1', ['dej', 'din'], 'Bowl poulet, riz et brocoli', 15, ['se garde 2 jours', 'à emporter'],
  [['poulet', 150], ['riz', 90, 1], ['brocoli', 200], ['huile', 10]], ['sauce soja'],
  ['Lance le riz (10 min dans l’eau bouillante).', 'Coupe le poulet en dés et fais-le dorer 6 à 8 min dans l’huile.',
    'Cuis le brocoli 5 min à la vapeur ou au micro-ondes.', 'Assemble et arrose d’un trait de sauce soja.'],
  'Double les quantités : le bowl se garde 2 jours au frigo.');
repas('l2', ['dej'], 'Wraps poulet-crudités', 10, ['rapide', 'à emporter'],
  [['wrap', 120], ['poulet', 120], ['salade', 30], ['tomate', 120], ['skyr', 50], ['emmental', 20]], ['paprika'],
  ['Fais dorer le poulet en lanières 6 min, ou utilise un reste de poulet cuit.',
    'Tartine les tortillas de skyr assaisonné (sel, poivre, paprika).', 'Garnis de poulet, salade, tomate et fromage, puis roule.'],
  'Pour le bureau : prépare-les le matin, emballés serrés dans du papier.');
repas('l3', ['dej'], 'Salade poulet, feta et pois chiches', 10, ['rapide', 'à emporter'],
  [['poulet', 120], ['feta', 40], ['poischiches', 120], ['salade', 60], ['tomate', 120], ['concombre', 150], ['huile', 10], ['pain', 40, 1]], ['vinaigre', 'moutarde'],
  ['Fais dorer le poulet en dés 6 min, ou utilise un reste.', 'Rince les pois chiches, coupe la tomate et le concombre.',
    'Mélange le tout avec la salade et la feta émiettée.', 'Assaisonne : huile d’olive, vinaigre, moutarde. Sers avec le pain.']);
repas('l4', ['dej'], 'Sandwichs jambon-œuf et skyr', 5, ['rapide', 'à emporter'],
  [['pain', 120, 1], ['jambon', 80], ['oeuf', 110], ['tomate', 120], ['salade', 30], ['skyr', 150]], ['moutarde'],
  ['Cuis les œufs durs 9 min (ça se fait la veille).', 'Monte les sandwichs : pain, jambon, œuf en rondelles, tomate, salade, un peu de moutarde.',
    'Skyr en dessert.']);
repas('l5', ['dej', 'din'], 'Pâtes au poulet et pesto', 15, ['famille'],
  [['pates', 80, 1], ['poulet', 130], ['pesto', 15], ['courgette', 200], ['parmesan', 7], ['tomate', 120], ['huile', 5]], [],
  ['Cuis les pâtes.', 'Pendant ce temps, fais revenir le poulet en dés et la courgette en demi-rondelles 8 min dans l’huile.',
    'Mélange avec les pâtes égouttées, le pesto et la tomate en dés. Parmesan au-dessus.']);
repas('l6', ['dej', 'din'], 'Omelette aux champignons, pommes de terre et salade', 15, ['sans viande rouge'],
  [['oeuf', 165], ['jambon', 40], ['champignons', 125], ['pdt', 300, 1], ['salade', 60], ['huile', 5]], [],
  ['Cuis les pommes de terre en cubes 8 min au micro-ondes avec un fond d’eau (ou 15 min à l’eau).',
    'Fais revenir les champignons émincés, ajoute les œufs battus et le jambon en dés.', 'Sers avec les pommes de terre et la salade.']);
repas('l8', ['dej', 'din'], 'Burrito bowl bœuf et haricots rouges', 15, ['se garde 2 jours'],
  [['boeuf', 125], ['riz', 60, 1], ['haricotsr', 125], ['mais', 70], ['tomate', 120], ['skyr', 50], ['huile', 5]], ['paprika', 'cumin'],
  ['Lance le riz.', 'Fais revenir le bœuf dans l’huile avec paprika et cumin, ajoute les haricots rincés et le maïs 3 min.',
    'Sers sur le riz avec la tomate en dés et une cuillère de skyr.']);
repas('l9', ['dej', 'din'], 'Couscous express poulet et légumes', 12, ['rapide', 'famille'],
  [['semoule', 57, 1], ['poulet', 130], ['courgette', 200], ['carotte', 80], ['poischiches', 80], ['huile', 10]], ['ras el hanout ou cumin', 'bouillon'],
  ['Fais revenir le poulet en dés, la carotte et la courgette en petits cubes 8 min dans l’huile avec les épices.',
    'Ajoute les pois chiches et un demi-verre de bouillon, laisse 3 min.',
    'Verse la même hauteur d’eau bouillante sur la semoule, couvre 5 min, égrène.']);
repas('l10', ['dej'], 'Croque-madame, salade et skyr', 10, ['famille'],
  [['pain', 80, 1], ['jambon', 80], ['emmental', 30], ['oeuf', 55], ['salade', 60], ['tomate', 120], ['skyr', 150], ['pomme', 150]], [],
  ['Monte le croque : pain, jambon, fromage, pain. Fais-le dorer à la poêle ou à l’appareil à croques.',
    'Cuis l’œuf au plat et pose-le dessus.', 'Sers avec la salade et la tomate. Skyr et pomme en dessert.']);

/* Dîners */
repas('d1', ['din', 'dej'], 'Chili con carne et riz', 25, ['famille', 'se congèle'],
  [['boeuf', 125], ['haricotsr', 125], ['tomconc', 200], ['oignon', 50], ['poivron', 75], ['riz', 60, 1], ['huile', 10]], ['paprika', 'cumin'],
  ['Fais revenir l’oignon et le poivron émincés dans l’huile, ajoute le bœuf et les épices.',
    'Verse les tomates concassées et les haricots rincés, laisse mijoter 15 min.', 'Sers avec le riz.'],
  'Prévois une portion de plus : elle fait le déjeuner du lendemain.');
repas('d2', ['din', 'dej'], 'Poulet curry coco, riz et haricots verts', 20, ['famille'],
  [['poulet', 150], ['coco', 100], ['oignon', 50], ['haricotsv', 200], ['riz', 90, 1], ['huile', 5]], ['curry'],
  ['Lance le riz.', 'Fais revenir l’oignon puis le poulet en dés dans l’huile, ajoute une cuillère à soupe de curry.',
    'Verse le lait de coco et laisse 8 min à feu doux.', 'Cuis les haricots verts 6 min à l’eau ou à la vapeur.']);
repas('d3', ['din', 'dej'], 'Pâtes bolognaise maison', 20, ['famille', 'se congèle'],
  [['pates', 80, 1], ['boeuf', 125], ['coulis', 150], ['oignon', 50], ['carotte', 80], ['parmesan', 14], ['huile', 5], ['salade', 60]], ['herbes de Provence'],
  ['Fais revenir l’oignon et la carotte râpée dans l’huile, ajoute le bœuf.', 'Verse le coulis et les herbes, laisse mijoter 10 min.',
    'Cuis les pâtes, mélange avec la sauce, parmesan au-dessus. Salade à côté.']);
repas('d4', ['din'], 'Fajitas de poulet', 20, ['famille'],
  [['wrap', 120], ['poulet', 150], ['poivron', 150], ['oignon', 100], ['skyr', 50], ['emmental', 20], ['huile', 5], ['salade', 30]], ['paprika', 'cumin'],
  ['Fais revenir l’oignon et le poivron en lanières 5 min dans l’huile.', 'Ajoute le poulet en lanières et les épices, 7 min.',
    'Réchauffe les tortillas, garnis, ajoute skyr, fromage et salade.'],
  'Chacun garnit la sienne à table.');
repas('d5', ['din'], 'Burger maison et potatoes au four', 30, ['famille', 'plaisir'],
  [['painburger', 75], ['boeuf', 125], ['emmental', 20], ['tomate', 60], ['salade', 30], ['pdt', 225, 1], ['huile', 5], ['oignon', 30]], ['paprika'],
  ['Coupe les pommes de terre en quartiers, mélange avec l’huile et le paprika, enfourne 25 min à 210 °C.',
    'Cuis le steak 3 min par face et pose le fromage dessus en fin de cuisson.',
    'Monte le burger : pain grillé, salade, tomate, oignon, steak.']);
repas('d6', ['din'], 'Filet mignon à la moutarde, pommes de terre et haricots verts', 25, ['famille'],
  [['porc', 175], ['creme', 30], ['pdt', 300, 1], ['haricotsv', 200], ['huile', 5], ['oignon', 50]], ['moutarde'],
  ['Cuis les pommes de terre à l’eau 15 min et les haricots verts 6 min.',
    'Fais dorer le filet mignon en médaillons 3 min par face dans l’huile avec l’oignon.',
    'Ajoute la crème et une cuillère à soupe de moutarde, laisse 2 min.']);
repas('d7', ['din', 'dej'], 'Wok de dinde aux légumes et riz', 15, ['rapide'],
  [['dinde', 150], ['wok', 300], ['riz', 90, 1], ['huile', 10], ['amandes', 12.5]], ['sauce soja', 'ail'],
  ['Lance le riz.', 'Saisis la dinde en lanières 4 min dans l’huile bien chaude.',
    'Ajoute les légumes surgelés, 6 min à feu vif, puis la sauce soja. Parsème d’amandes ou de noix concassées.']);
repas('d8', ['din', 'dej'], 'Dahl de lentilles corail et riz', 25, ['sans viande', 'économique', 'se congèle'],
  [['lentilles', 90], ['coco', 100], ['tomconc', 200], ['oignon', 50], ['epinards', 100], ['riz', 45, 1], ['huile', 10], ['skyr', 150]], ['curry', 'ail'],
  ['Fais revenir l’oignon dans l’huile avec le curry.',
    'Ajoute les lentilles rincées, les tomates, le lait de coco et un verre d’eau. Laisse 15 min.',
    'Ajoute les épinards 3 min avant la fin. Sers avec le riz, skyr en dessert.']);
repas('d9', ['din', 'dej'], 'Gratin de pâtes poulet-brocoli', 25, ['famille'],
  [['pates', 80, 1], ['poulet', 130], ['brocoli', 200], ['creme', 45], ['emmental', 30]], [],
  ['Cuis les pâtes et ajoute le brocoli dans la casserole 4 min avant la fin.', 'Fais dorer le poulet en dés.',
    'Mélange le tout avec la crème dans un plat, fromage au-dessus, 10 min sous le gril.']);
repas('d10', ['din'], 'Pizzas tortilla jambon-champignons', 12, ['rapide', 'famille', 'plaisir'],
  [['wrap', 120], ['coulis', 80], ['mozza', 62.5], ['jambon', 120], ['champignons', 125], ['salade', 60], ['huile', 5]], ['origan'],
  ['Étale le coulis sur les tortillas, ajoute jambon, champignons émincés, mozzarella et origan.', 'Enfourne 8 min à 220 °C.',
    'Sers avec la salade assaisonnée.']);
repas('d11', ['din', 'dej'], 'Poulet rôti, pommes de terre et carottes au four', 40, ['famille', 'une seule plaque'],
  [['poulet', 160], ['pdt', 300, 1], ['carotte', 160], ['oignon', 100], ['huile', 10]], ['herbes de Provence', 'paprika'],
  ['Coupe pommes de terre, carottes et oignon en morceaux, mélange avec l’huile et les herbes sur une plaque.',
    'Pose le poulet assaisonné au milieu.', 'Enfourne 30 min à 200 °C, en retournant à mi-cuisson.'],
  '10 min de préparation, le four fait le reste. Avec un poulet entier pour la famille, garde le blanc pour toi.');
repas('d14', ['din', 'dej'], 'Boulettes de bœuf à la tomate, semoule et courgettes', 25, ['famille'],
  [['boeuf', 150], ['coulis', 150], ['semoule', 85, 1], ['courgette', 200], ['oignon', 50], ['huile', 5], ['parmesan', 7]], ['herbes de Provence'],
  ['Forme des boulettes avec le bœuf, l’oignon haché, du sel et du poivre.',
    'Fais-les dorer dans l’huile, ajoute le coulis et la courgette en dés, couvre 12 min.',
    'Prépare la semoule : même hauteur d’eau bouillante, 5 min à couvert.']);

/* Collations */
repas('s1', ['col'], 'Skyr, fruits rouges et amandes', 2, ['rapide'], [['skyr', 150], ['fruitsrouges', 80], ['amandes', 25]], [],
  ['Mélange le tout dans un bol.']);
repas('s2', ['col'], 'Banane, skyr et miel', 2, ['rapide'], [['skyr', 150], ['banane', 120], ['miel', 7]], [],
  ['Coupe la banane en rondelles sur le skyr et ajoute un filet de miel.']);
repas('s3', ['col'], 'Pomme, beurre de cacahuète et skyr', 2, ['rapide'], [['pomme', 150], ['bcac', 15], ['skyr', 150]], [],
  ['Coupe la pomme en quartiers et trempe-les dans le beurre de cacahuète. Skyr à côté.']);
repas('s4', ['col'], 'Galettes de riz, blanc de dinde et amandes', 3, ['rapide', 'à emporter'], [['galette', 27], ['blancdinde', 90], ['tomate', 120], ['amandes', 12.5]], [],
  ['Pose une tranche de dinde et une rondelle de tomate sur chaque galette. Les amandes à côté.']);
repas('s5', ['col'], 'Œufs durs et clémentines', 2, ['à emporter'], [['oeuf', 110], ['clementine', 140]], [],
  ['Cuis les œufs 9 min (plusieurs à la fois, ils se gardent 4 jours au frigo).']);
repas('s6', ['col'], 'Skyr et chocolat noir', 1, ['rapide', 'plaisir'], [['skyr', 150], ['choco', 20], ['clementine', 70]], [],
  ['Deux carrés de chocolat noir avec le skyr, une clémentine pour finir.']);

/* Poissons : saumon, cabillaud et thon, les plus courants. Elle en mange, les autres plats n'en contiennent pas. */
repas('p1', ['din', 'dej'], 'Saumon au four, riz et brocoli', 20, ['poisson', 'famille'],
  [['saumon', 130], ['riz', 90, 1], ['brocoli', 200], ['huile', 5]], ['citron', 'aneth ou persil'],
  ['Préchauffe le four à 200 °C et lance le riz.', 'Pose le pavé sur une plaque avec un filet d’huile, du sel et du poivre, puis enfourne 12 à 15 min.',
    'Cuis le brocoli 5 min à la vapeur ou au micro-ondes.', 'Sers avec un trait de citron et les herbes.'],
  'Le saumon est cuit quand sa chair se détache à la fourchette.');
repas('p2', ['din', 'dej'], 'Cabillaud à la tomate, pommes de terre et haricots verts', 25, ['poisson', 'famille'],
  [['cabillaud', 140], ['tomconc', 200], ['oignon', 50], ['pdt', 300, 1], ['haricotsv', 200], ['huile', 10]], ['ail', 'herbes de Provence'],
  ['Cuis les pommes de terre à l’eau 15 min et les haricots verts 6 min.',
    'Fais revenir l’oignon émincé dans l’huile, ajoute les tomates concassées, l’ail et les herbes, laisse 5 min.',
    'Pose le cabillaud dans la sauce, couvre et laisse 8 min à feu doux.']);
repas('p3', ['dej'], 'Salade de pâtes au thon', 15, ['poisson', 'à emporter', 'se garde 2 jours'],
  [['pates', 80, 1], ['thon', 100], ['tomate', 120], ['concombre', 150], ['mais', 70], ['huile', 10]], ['vinaigre', 'moutarde'],
  ['Cuis les pâtes, puis passe-les sous l’eau froide.', 'Coupe la tomate et le concombre en dés, égoutte le thon et le maïs.',
    'Mélange le tout et assaisonne : huile d’olive, vinaigre, moutarde.'],
  'Prépare-la la veille : elle est encore meilleure le lendemain.');
repas('p4', ['dej'], 'Wraps thon-crudités', 10, ['poisson', 'rapide', 'à emporter'],
  [['wrap', 120], ['thon', 100], ['skyr', 50], ['salade', 30], ['tomate', 120], ['mais', 70]], ['citron', 'paprika'],
  ['Émiette le thon égoutté et mélange-le avec le skyr, un trait de citron, du sel, du poivre et du paprika.',
    'Tartine les tortillas, ajoute la salade, la tomate et le maïs, puis roule.']);
repas('p5', ['din', 'dej'], 'Pâtes au saumon et épinards', 20, ['poisson', 'famille'],
  [['pates', 80, 1], ['saumon', 130], ['epinards', 200], ['creme', 30], ['oignon', 50], ['huile', 5]], ['citron', 'ail'],
  ['Cuis les pâtes.', 'Fais revenir l’oignon dans l’huile, ajoute le saumon en dés 4 min, puis les épinards décongelés.',
    'Verse la crème et un trait de citron, puis mélange avec les pâtes égouttées.']);
repas('p6', ['din'], 'Papillote de cabillaud, courgettes et semoule', 20, ['poisson', 'rapide'],
  [['cabillaud', 140], ['courgette', 200], ['tomate', 120], ['semoule', 85, 1], ['huile', 10]], ['citron', 'thym'],
  ['Préchauffe le four à 200 °C.',
    'Sur une feuille de papier cuisson, pose la courgette en rondelles, la tomate, puis le cabillaud. Ajoute l’huile, le citron, le thym, du sel et du poivre, et ferme la papillote.',
    'Enfourne 15 min.', 'Prépare la semoule : même hauteur d’eau bouillante, 5 min à couvert.']);

const MEAL = {};
for (const m of MEALS) MEAL[m.id] = m;

/* Semaine type : du poisson deux soirs, et les restes du dîner de la veille certains midis. */
const SEMAINE = {
  lun: { pdj: 'b1', dej: 'l1', col: 's1', din: 'd1' },
  mar: { pdj: 'b2', dej: 'd1', col: 's3', din: 'p1' },
  mer: { pdj: 'b3', dej: 'p3', col: 's4', din: 'd3' },
  jeu: { pdj: 'b5', dej: 'd3', col: 's5', din: 'd2' },
  ven: { pdj: 'b7', dej: 'd2', col: 's2', din: 'p2' },
  sam: { pdj: 'b4', dej: 'l10', col: 's6', din: 'd5' },
  dim: { pdj: 'b6', dej: 'd11', col: 's1', din: 'd8' },
};

/* =====================================================================
   3. Quantités ménagères
   ===================================================================== */
const FRACS = (() => { const s = new Set(); for (let k = 1; k <= 24; k++) { s.add(+(k / 4).toFixed(2)); s.add(+(k / 3).toFixed(2)); } return [...s].sort((a, b) => a - b); })();
const GLYPH = { 25: '¼', 33: '⅓', 50: '½', 67: '⅔', 75: '¾' };

/* Fraction lisible la plus proche de n (¼, ⅓, ½, ⅔, ¾ et entiers), ou null si rien n'est assez proche. */
function fracText(n, tol) {
  let best = null, bd = 9;
  for (const f of FRACS) { const d = Math.abs(f - n); if (d < bd) { bd = d; best = f; } }
  if (best == null || bd > (tol == null ? 0.09 : tol)) return null;
  const w = Math.floor(best + 0.001), rest = Math.round((best - w) * 100);
  const g = GLYPH[rest] || '';
  return { v: best, t: (w ? String(w) : '') + (w && g ? ' ' : '') + g || '0' };
}
function grText(q) { const g = q >= 30 ? r5(q) : Math.round(q); return g >= 1000 ? nf(g / 1000, 1) + ' kg' : nf(g) + ' g'; }
function clText(q) { return q >= 1000 ? nf(q / 1000, 1) + ' L' : nf(Math.round(q / 10)) + ' cl'; }

/* « ½ verre (90 g) », « 2 tranches », « 1 c. à soupe », « 130 g » */
function qtyText(id, q) {
  const f = F[id];
  const poids = f.liq ? clText(q) : grText(q);
  const fr = fracText(q / f.ug);
  if (!fr) return poids;
  const unite = f.u1 ? ' ' + (fr.v >= 2 ? f.uN : f.u1) : '';
  return fr.t + unite + (f.sg || f.liq ? ' (' + poids + ')' : '');
}

/* Crans possibles pour un aliment qui s'ajuste (en grammes). */
function crans(id) {
  const f = F[id];
  if (f.m === 'f') return FRACS.map(x => x * f.ug);
  const pas = f.half ? 0.5 : 1;
  return Array.from({ length: 24 }, (_, i) => (i + 1) * pas * f.ug);
}
/* Portion réduite d'un ingrédient qui ne s'ajuste pas tout seul : au poids à 5 g près, à la mesure ménagère la plus proche, ou en pièces entières. */
const DENSE = 80, PART_MIN = 0.6;
function portion(id, base, part) {
  const f = F[id], q = base * part;
  if (f.sg) return Math.max(5, r5(q));
  if (f.m === 'f') return cranProche(id, q, base * 0.4, base);
  const pas = f.m === 'c' || f.half ? f.ug / 2 : f.ug;
  return Math.min(base, Math.max(pas, Math.round(q / pas) * pas));
}
function cranProche(id, q, lo, hi) {
  let best = null, bd = 1e9;
  for (const c of crans(id)) { if (c < lo - 0.5 || c > hi + 0.5) continue; const d = Math.abs(c - q); if (d < bd) { bd = d; best = c; } }
  return best == null ? q : best;
}

function macros(ings) {
  const t = { k: 0, p: 0, g: 0, l: 0 };
  for (const i of ings) {
    if (i.v) { const x = i.x || 1; t.k += i.v.k * x; t.p += i.v.p * x; t.g += i.v.g * x; t.l += i.v.l * x; continue; }      // aliment à soi : valeurs par portion, x portions
    const f = F[i.f || i[0]], q = (i.q != null ? i.q : i[1]) / 100; t.k += f.k * q; t.p += f.p * q; t.g += f.g * q; t.l += f.l * q;
  }
  return t;
}
function macrosRepas(id) { return macros(MEAL[id].ing); }

/* =====================================================================
   4. Menus du jour, ajustés à la cible
   ===================================================================== */
function idsDuJour(plan, jour, type) {
  const d = Object.assign({}, SEMAINE[jour], plan && plan.sem && plan.sem[jour]);
  return { pdj: d.pdj, dej: d.dej, col: d.col, din: d.din };
}

/* Ingrédients retirés d'un repas.
   plan.sans[repas] = [aliments] : ta version habituelle du plat, chaque fois qu'il revient.
   sansJour[créneau] = { id: repas, f: [aliments] } : pour un jour précis ; elle prime, même vide (« aujourd'hui, la recette complète »),
   tant que le repas prévu à ce créneau n'a pas changé. Un plat garde toujours au moins un ingrédient. */
/* Ingrédients ajoutés à un repas, au plus huit. Un ajout : [aliment, grammes] pour un aliment de la table, ou, pour un aliment à soi,
   une copie de sa fiche { n, k, p, g, l, u, x } (valeurs par portion, x portions) : elle ne dépend plus de « Mes aliments ».
   plan.plus[repas] : ajouts habituels ; sansJour[créneau].plus : ceux d'un jour précis. */
const MAX_PLUS = 8;
function plusPropre(a) {
  const out = [], nb = (v, lo, hi) => (typeof v === 'number' && isFinite(v) && v >= lo && v <= hi ? v : null);
  for (const e of Array.isArray(a) ? a : []) {
    if (out.length >= MAX_PLUS) break;
    if (Array.isArray(e)) { if (typeof e[0] === 'string' && F[e[0]] && nb(e[1], 0.5, 3000) != null) out.push([e[0], e[1]]); }
    else if (e && typeof e === 'object' && typeof e.n === 'string' && e.n.trim() && nb(e.k, 0, 5000) != null)
      out.push({ n: e.n.trim().slice(0, 80), k: e.k, p: nb(e.p, 0, 500) || 0, g: nb(e.g, 0, 1000) || 0, l: nb(e.l, 0, 500) || 0, u: typeof e.u === 'string' ? e.u.slice(0, 30) : '', x: nb(e.x, 0.1, 10) || 1 });
  }
  return out;
}
function sansDe(plan, m, s, sansJour) {
  const j = sansJour && sansJour[s], tous = m.ing.map(x => x[0]);
  const propre = a => (Array.isArray(a) ? tous.filter(f => a.includes(f)) : []);
  const hab = propre(plan && plan.sans && plan.sans[m.id]), parJour = !!(j && j.id === m.id && Array.isArray(j.f));
  let f = parJour ? propre(j.f) : hab;
  if (f.length >= tous.length) f = [];
  const habPlus = plusPropre(plan && plan.plus && plan.plus[m.id]);
  return { f, hab: hab.length >= tous.length ? [] : hab, jour: parJour, plus: parJour ? plusPropre(j.plus) : habPlus, habPlus };
}
/* Valeurs d'un repas noté au journal, d'après ses ingrédients : [aliment, grammes] pour ceux de la recette (moins ceux qui ont été
   retirés), [aliment, grammes, 1] pour un ajout, ou la fiche d'un aliment à soi. */
function macrosItem(ing, sans) {
  const s = sans || [];
  return macros((ing || []).map(i => (Array.isArray(i) ? (F[i[0]] && (i[2] || !s.includes(i[0])) ? i : null) : i && typeof i === 'object' && typeof i.k === 'number' ? { v: i, x: i.x } : null)).filter(Boolean));
}
/* Nom et quantité d'un ingrédient, qu'il vienne de la table ou d'une fiche à soi. */
function nomIng(i) { const v = i.v || (!Array.isArray(i) && !i.f ? i : null); return v ? v.n : F[i.f || i[0]].n; }
function qteIng(i, mult) {
  const v = i.v || (!Array.isArray(i) && !i.f ? i : null), m = mult || 1;
  if (!v) return qtyText(i.f || i[0], (i.q != null ? i.q : i[1]) * m);
  const x = (i.x || v.x || 1) * m, fr = fracText(x, 0.02), n = fr ? fr.t : nf(x, 1);
  return v.u ? (x === 1 ? v.u : n + ' × ' + v.u) : n + (x >= 2 ? ' portions' : ' portion');
}
/* « gouda et mayonnaise » : pour dire ce qui a été ajouté. */
function nomsPlus(liste) {
  const a = (liste || []).filter(i => (Array.isArray(i) ? i[2] && F[i[0]] : i && (i.plus || (!i.f && i.n)))).map(i => { const n = nomIng(i); return i.v || (!Array.isArray(i) && !i.f) ? n : n.charAt(0).toLowerCase() + n.slice(1); });
  return a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a.join('');
}
/* « sans jambon et tomates, avec gouda » */
function versionTexte(sans, plus) { const s = nomsSans(sans), p = nomsPlus(plus); return (s ? 'sans ' + s : '') + (s && p ? ', ' : '') + (p ? 'avec ' + p : ''); }
/* « jambon blanc dégraissé et tomates » : pour dire ce qui a été retiré. */
function nomsSans(sans) {
  const a = (sans || []).filter(f => F[f]).map(f => F[f].n.charAt(0).toLowerCase() + F[f].n.slice(1));
  return a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a.join('');
}

/* Construit les 4 repas d'un jour. Les féculents marqués s'ajustent par crans ménagers
   (¼ de verre, une tranche, une demi-pomme de terre) pour approcher la cible en kcal.
   Ils sont calculés sur la recette complète : retirer un ingrédient ne fait donc pas grossir une autre portion,
   l'énergie du repas baisse, simplement. */
function buildDay(plan, jour, type, cible, sansJour) {
  const ids = idsDuJour(plan, jour, type), slots = {}, leviers = [];
  let leger = 0, dense = 0, lev0 = 0;
  for (const s of SLOTS) {
    const m = MEAL[ids[s]]; if (!m) continue;
    const ing = m.ing.map(x => ({ f: x[0], q: x[1], base: x[1], lv: !!x[2] }));
    slots[s] = { id: m.id, meal: m, ing };
    for (const i of ing) { const k = F[i.f].k * i.q / 100; if (i.lv) { leviers.push(i); lev0 += k; } else if (F[i.f].k >= DENSE) dense += k; else leger += k; }
  }
  /* Portions : les recettes sont écrites pour un gros appétit. Quand la cible du jour est plus basse, tout ce qui pèse en énergie
     (viande, poisson, fromage, matières grasses) se réduit du même pas, jamais sous 60 % ; les légumes, les fruits et les laitages légers ne bougent pas. */
  const part = cible && dense + lev0 > 0 ? clamp((cible - leger) / (dense + lev0), PART_MIN, 1) : 1;
  let fixe = leger;
  for (const s of SLOTS) if (slots[s]) for (const i of slots[s].ing) if (!i.lv && F[i.f].k >= DENSE) { if (part < 0.97) i.q = portion(i.f, i.base, part); fixe += F[i.f].k * i.q / 100; }
  const kcalLev = () => leviers.reduce((a, i) => a + F[i.f].k * i.q / 100, 0);
  if (cible && leviers.length) {
    const base = kcalLev();
    const ech = clamp((cible - fixe) / base, 0.5, 1.8);
    for (const i of leviers) i.q = cranProche(i.f, i.base * ech, i.base * 0.5, i.base * 1.8);
    for (let n = 0; n < 10; n++) {                       // affinage : un cran à la fois tant que l'écart diminue
      const ecart = cible - fixe - kcalLev();
      if (Math.abs(ecart) < 25) break;
      let mieux = null;
      for (const i of leviers) {
        const cs = crans(i.f); let idx = 0, bd = 1e9;
        cs.forEach((c, j) => { const d = Math.abs(c - i.q); if (d < bd) { bd = d; idx = j; } });
        const j = idx + (ecart > 0 ? 1 : -1); if (j < 0 || j >= cs.length) continue;
        const q2 = cs[j]; if (q2 < i.base * 0.5 - 0.5 || q2 > i.base * 1.8 + 0.5) continue;
        const reste = Math.abs(ecart - F[i.f].k * (q2 - i.q) / 100);
        if (reste < Math.abs(ecart) - 5 && (!mieux || reste < mieux.reste)) mieux = { i, q2, reste };
      }
      if (!mieux) break;
      mieux.i.q = mieux.q2;
    }
  }
  const tot = { k: 0, p: 0, g: 0, l: 0 };
  for (const s of SLOTS) {
    const sl = slots[s]; if (!sl) continue;
    const r = sansDe(plan, sl.meal, s, sansJour);
    sl.tous = sl.ing; for (const i of sl.tous) i.off = r.f.includes(i.f);                 // tous : la recette entière, dans l'ordre, puis les ajouts ; ing : ce qui se mange
    for (const e of r.plus) sl.tous.push(Array.isArray(e) ? { f: e[0], q: e[1], base: e[1], lv: false, plus: true } : { f: null, v: e, x: e.x, q: 0, base: 0, lv: false, plus: true });
    sl.ing = sl.tous.filter(i => !i.off); sl.sans = r.f; sl.hab = r.hab; sl.plus = r.plus; sl.habPlus = r.habPlus; sl.sansJour = r.jour;
    const t = macros(sl.ing); sl.tot = t; for (const x in tot) tot[x] += t[x];
  }
  return { jour, type: type || 'repos', slots, tot, cible, part };
}

/* Repas équivalents pour un créneau, du plus proche au plus éloigné (énergie et protéines). */
function alternatives(creneau, idActuel) {
  const ref = idActuel && MEAL[idActuel] ? macrosRepas(idActuel) : null;
  return MEALS.filter(m => m.s.includes(creneau)).map(m => { const t = macrosRepas(m.id); return { m, t, ecart: ref ? Math.abs(t.k - ref.k) + 6 * Math.abs(t.p - ref.p) : 0 }; })
    .sort((a, b) => a.ecart - b.ecart);
}

/* Tire une nouvelle semaine : pas deux fois le même plat, des restes au déjeuner un jour sur deux environ, du poisson deux soirs (jamais de suite). */
function nouvelleSemaine(rnd) {
  rnd = rnd || Math.random;
  const pick = (pool, deja) => { const libres = pool.filter(m => !deja.has(m.id)); const src = libres.length ? libres : pool; return src[Math.floor(rnd() * src.length)]; };
  const par = c => MEALS.filter(m => m.s[0] === c);
  const pdj = par('pdj'), dej = par('dej'), col = par('col'), din = par('din'), mer = din.filter(m => m.tags.includes('poisson')), terre = din.filter(m => !m.tags.includes('poisson'));
  const sem = {}, vu = { pdj: new Set(), dej: new Set(), col: new Set(), din: new Set() };
  const a = Math.floor(rnd() * 3), b = a + 3 + Math.floor(rnd() * 2);
  let hier = null;
  JOURS.forEach((j, n) => {
    const d = {};
    let m = pick(pdj, vu.pdj); vu.pdj.add(m.id); if (vu.pdj.size >= pdj.length) vu.pdj.clear(); d.pdj = m.id;
    if (hier && MEAL[hier].s.includes('dej') && n % 2 === 1) d.dej = hier;
    else { m = pick(dej, vu.dej); vu.dej.add(m.id); d.dej = m.id; }
    m = pick(col, vu.col); vu.col.add(m.id); if (vu.col.size >= col.length) vu.col.clear(); d.col = m.id;
    m = pick((n === a || n === b) && mer.length ? mer : terre, vu.din); vu.din.add(m.id); d.din = m.id; hier = m.id;
    sem[j] = d;
  });
  return sem;
}

/* =====================================================================
   5. Liste de courses
   ===================================================================== */
function achatText(id, q) {
  const f = F[id], arr = v => (f.b && v < 100 ? Math.ceil(v / 5) * 5 : Math.ceil(v / 50) * 50);            // un ajout pèse souvent peu : arrondi à 5 g sous 100 g
  if (f.pl) { const n = Math.max(1, Math.ceil(q / f.ug)); return n + ' ' + (n >= 2 ? f.uN : f.u1); }
  if (f.pk) { const n = Math.max(1, Math.ceil(q / f.pk[0] - 0.05)); return n + ' ' + (n >= 2 ? f.pk[2] : f.pk[1]); }
  if (f.liq) return clText(arr(q));
  if (f.m === 'n') {
    const n = Math.max(1, Math.ceil(q / f.ug - 0.05));
    return n + (f.u1 ? ' ' + (n >= 2 ? f.uN : f.u1) : '') + (f.sg ? ' (environ ' + grText(arr(q)) + ')' : '');
  }
  return 'environ ' + grText(arr(q));
}

function courses(plan, profile, T) {
  const sommes = {}, placard = new Set();
  const fam = Math.max(1, (profile && profile.famille) || 1);
  for (const j of JOURS) {
    const type = (profile && profile.jours && profile.jours[j]) || 'repos';
    const jour = buildDay(plan, j, type, T ? (type === 'repos' ? T.repos : T.sport) : null);
    for (const s of SLOTS) {
      const sl = jour.slots[s]; if (!sl) continue;
      const mult = s === 'din' ? fam : 1;
      for (const i of sl.ing) if (i.f) sommes[i.f] = (sommes[i.f] || 0) + i.q * mult;          // un aliment à soi, ajouté à un plat, n'a ni poids ni rayon : il reste hors de la liste
      for (const x of sl.meal.st) placard.add(x);
    }
  }
  const rayons = RAYONS.map(r => ({ id: r[0], nom: r[1], items: [] }));
  const par = {}; rayons.forEach(r => { par[r.id] = r; });
  for (const id of Object.keys(sommes)) { const f = F[id]; (par[f.pl ? 'pl' : f.r] || par.ep).items.push({ id, n: f.n, q: achatText(id, sommes[id]), g: sommes[id] }); }
  for (const x of [...placard].sort()) par.pl.items.push({ id: 'st:' + x, n: x.charAt(0).toUpperCase() + x.slice(1), q: '' });
  rayons.forEach(r => r.items.sort((a, b) => a.n.localeCompare(b.n, 'fr')));
  return rayons.filter(r => r.items.length);
}

/* =====================================================================
   6. Corps : mesures, bilans, cibles
   ===================================================================== */
function mesures(body) { return Object.keys((body && body.m) || {}).sort().map(d => Object.assign({ d }, body.m[d])); }
function serie(body, champ) { return mesures(body).filter(x => x[champ] != null).map(x => ({ d: x.d, v: x[champ] })); }
function latestWeight(body) { const a = serie(body, 'p'); return a.length ? a[a.length - 1] : null; }

const RYTHMES = { maintien: [0, 'Maintien'], doux: [0.10, 'Doux'], progressif: [0.17, 'Progressif'], date: [null, 'Selon ma date d’objectif'] };
const ACTIVITES = { assis: [1.25, 'Surtout assis'], debout: [1.4, 'Souvent debout ou en déplacement'], physique: [1.55, 'Travail physique'] };

/* Plan daté : une ligne droite du point de départ (date, poids) jusqu'à l'objectif (date, poids).
   Le point de départ est fixé quand l'objectif est enregistré, pour que les cibles ne bougent pas chaque jour. */
function planObjectif(profile, body) {
  const o = (profile && profile.obj) || {};
  if (!o.poids || !/^\d{4}-\d{2}-\d{2}$/.test(o.date || '')) return null;
  const a = serie(body, 'p');
  const de = o.de && o.de.d && o.de.v ? o.de : ((profile.depart && a.find(x => x.d >= profile.depart)) || a[0]);
  if (!de) return null;
  const jours = dayNum(o.date) - dayNum(de.d);
  if (jours < 7) return null;
  const kg = de.v - o.poids;
  return { de: { d: de.d, v: de.v }, fin: o.date, cible: o.poids, jours, kg, parSemaine: kg / (jours / 7) };
}
/* Poids prévu par le plan un jour donné. */
function poidsPlan(plan, iso) { return plan.de.v - plan.kg * clamp((dayNum(iso) - dayNum(plan.de.d)) / plan.jours, 0, 1); }
/* Rythme le plus rapide que l'application accepte : 25 % de déficit et 1 % du poids par semaine, en kcal par jour. */
function deficitMax(tdee, poids) { return Math.min(tdee * 0.25, 0.01 * poids * 7700 / 7); }

/* Cibles du moment. Garde-fous : jamais sous le métabolisme de base (formule de Mifflin-St Jeor),
   jamais plus de 25 % de déficit, pas de déficit si l'IMC est déjà bas.
   profile.but : 'perdre' (un déficit doux, au rythme choisi), 'stable' (maintien) ou 'aucun' (elle ne veut pas parler de poids).
   Sans taille ni pesée, avec le but 'aucun', l'appli se cale sur le repère courant des étiquettes : 2 000 kcal par jour. */
const REPERE = { k: 2000, p: 75, l: 70 };
function computeTargets(profile, body, today) {
  const p = profile || {};
  const lw = latestWeight(body), poids = lw ? lw.v : null;
  if (!poids || !p.taille) {
    if (p.but !== 'aucun') return null;
    const k = REPERE.k, g = Math.round((k - REPERE.p * 4 - REPERE.l * 9) / 4);
    return { repere: true, poids: null, age: null, imc: null, lbm: null, bmrM: null, bmrT: null, bmr: null, src: 'repère des étiquettes', fact: null, seances: 0, tdee: k, rythme: 'maintien', def: 0, plancher: k, adj: 0,
      moyenne: k, repos: k, sport: k, prot: REPERE.p, lip: REPERE.l, glRepos: g, glSport: g, deficit: 0, parSemaine: 0, enPause: false, bas: false, auPlancher: false, eau: p.eau || 2000, plan: null };
  }
  const age = clamp(dateOf(today).getFullYear() - (p.naissance || 1990), 14, 100);
  const bmrM = 10 * poids + 6.25 * p.taille - 5 * age + (p.sexe === 'h' ? 5 : -161);
  const bmr = bmrM, src = 'formule de Mifflin-St Jeor';
  const fact = (ACTIVITES[p.activite] || ACTIVITES.assis)[0];
  const tdee = bmr * fact;
  const imc = poids / Math.pow(p.taille / 100, 2);
  const enPause = !!(p.pause && today <= p.pause);
  const bas = imc < 20;
  const perd = p.but === 'perdre';
  const rythme = !perd ? 'maintien' : RYTHMES[p.rythme] ? p.rythme : 'doux';
  let def = RYTHMES[rythme][0], plan = null;
  if (rythme === 'date') {
    plan = planObjectif(p, body);
    if (!plan) def = RYTHMES.doux[0];                                     // pas de date valable : rythme doux
    else if (plan.kg <= 0 || poids <= plan.cible + 0.2) { def = 0; plan.atteint = true; }
    else if (today >= plan.fin) { def = RYTHMES.doux[0]; plan.passe = true; }
    else {
      const besoin = plan.parSemaine * 7700 / 7, max = deficitMax(tdee, poids);
      def = Math.min(besoin, max) / tdee;
      if (besoin > max + 1) plan.limite = 'rythme';
    }
  }
  if (bas || enPause) def = 0;
  const plancher = r10(Math.max(bmrM, tdee * 0.75));
  const adj = clamp(p.adj || 0, -300, 400);
  let moyenne = r10(tdee * (1 - def)) + (def > 0 ? adj : Math.max(0, adj));
  if (def > 0 && moyenne < plancher) { moyenne = plancher; if (plan && !plan.limite) plan.limite = 'plancher'; }
  const repos = Math.max(moyenne, r10(bmrM)), sport = repos;
  const prot = clamp(r5(1.2 * poids), 60, 110);                            // de quoi tenir sans fonte musculaire, sans viser un programme de musculation
  const lip = clamp(r5(repos * 0.32 / 9), 45, 85);
  const gl = k => Math.max(0, Math.round((k - prot * 4 - lip * 9) / 4));
  const deficit = Math.round(tdee - moyenne);
  if (plan && plan.limite && deficit > 0) plan.arrivee = addDays(plan.de.d, Math.ceil(plan.kg / (deficit * 7 / 7700) * 7));   // date réaliste au rythme plafonné
  return {
    repere: false, poids, age, imc, lbm: null, bmrM: Math.round(bmrM), bmrT: null, bmr: Math.round(bmr), src, fact, seances: 0,
    tdee: r10(tdee), rythme, def, plancher, adj, moyenne, repos, sport, prot, lip, glRepos: gl(repos), glSport: gl(sport),
    deficit, parSemaine: deficit * 7 / 7700, enPause, bas, auPlancher: def > 0 && moyenne <= plancher, eau: p.eau || 2000, plan,
  };
}
function cibleJour(T) { return { k: T.repos, p: T.prot, l: T.lip, g: T.glRepos, eau: T.eau }; }

/* Tendance du poids : droite de régression sur les `fen` derniers jours.
   Il faut au moins 4 pesées étalées sur 10 jours pour conclure. */
function tendance(points, today, fen) {
  fen = fen || 21;
  const t0 = dayNum(today) - fen;
  const pts = points.filter(s => dayNum(s.d) > t0).map(s => ({ x: dayNum(s.d), y: s.v }));
  if (pts.length < 4 || pts[pts.length - 1].x - pts[0].x < 10) return null;
  const n = pts.length, mx = pts.reduce((a, q) => a + q.x, 0) / n, my = pts.reduce((a, q) => a + q.y, 0) / n;
  let num = 0, den = 0;
  for (const q of pts) { num += (q.x - mx) * (q.y - my); den += (q.x - mx) * (q.x - mx); }
  const pente = den ? num / den : 0, dernier = pts[n - 1].y;
  return { semaine: pente * 7, pct: -pente * 7 / dernier * 100, n, jours: pts[n - 1].x - pts[0].x, dernier };
}

/* Moyenne glissante sur 7 jours, pour lisser les variations d'eau. */
function lissage(points) {
  return points.map((s, i) => {
    const x = dayNum(s.d); let a = 0, c = 0;
    for (let j = i; j >= 0 && x - dayNum(points[j].d) < 7; j--) { a += points[j].v; c++; }
    return { d: s.d, v: a / c };
  });
}


/* =====================================================================
   7. Journal
   ===================================================================== */
function totalJour(day) {
  const t = { k: 0, p: 0, g: 0, l: 0, n: 0 };
  if (!day || !day.meals) return t;
  for (const s of Object.keys(day.meals)) for (const it of day.meals[s] || []) {
    const x = it.x || 1; t.k += (it.k || 0) * x; t.p += (it.p || 0) * x; t.g += (it.g || 0) * x; t.l += (it.l || 0) * x; t.n++;
  }
  return t;
}


/* Après un écart : ce qu'il reste pour la journée, et les repas à venir allégés par crans ménagers.
   Règles : on ne touche qu'aux féculents marqués (un féculent peut être laissé de côté pour un repas), jamais aux protéines
   ni aux légumes, aucun repas n'est supprimé, et l'allègement s'arrête dès que la journée revient à la cible : il ne creuse
   jamais le déficit. Si cela ne suffit pas, la journée finit au-dessus de la cible, sans rattrapage le lendemain. */
/* ---------- Horaires des repas ----------
   Des repères, jamais des interdits : chaque repas a son heure habituelle et une heure à ne pas dépasser, un délai sépare deux repas,
   et le dîner se termine avant une heure conseillée, calculée d'après l'heure du coucher. Un repas en retard reste notable.
   Les heures sont en minutes depuis minuit. profile.heures = { on, h: { pdj, dej, col, din }, fin: { pdj, dej, col }, coucher, ecart }. */
const HEURES_DEF = { h: { pdj: 480, dej: 750, col: 990, din: 1170 }, marge: { pdj: 90, dej: 90, col: 60 }, coucher: 0, ecart: 180, avantCoucher: 150 };
const ECARTS = [120, 150, 180, 210, 240];
const minDe = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(typeof t === 'string' ? t.trim() : ''); if (!m) return null; const v = +m[1] * 60 + +m[2]; return +m[1] < 24 && +m[2] < 60 ? v : null; };
const hhmm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
/* « 8 h », « 12 h 30 » ; « 45 min », « 2 h 40 ». Espaces insécables : une heure ne se coupe pas en fin de ligne. */
const hTexte = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return Math.floor(m / 60) + '\u00a0h' + (m % 60 ? '\u00a0' + String(m % 60).padStart(2, '0') : ''); };
const dureeTexte = m => { m = Math.max(1, Math.round(m)); const h = Math.floor(m / 60), r = m % 60; return h ? h + '\u00a0h' + (r ? '\u00a0' + String(r).padStart(2, '0') : '') : r + '\u00a0min'; };
/* Les horaires en vigueur : ceux du profil, complétés et remis d'aplomb. */
function heuresDe(profile) {
  const x = profile && profile.heures && typeof profile.heures === 'object' ? profile.heures : {}, D = HEURES_DEF;
  const min = v => (typeof v === 'number' && isFinite(v) && v >= 0 && v <= 1439 ? Math.round(v) : null);
  let c = min(x.coucher); if (c == null) c = D.coucher;
  const out = { on: x.on !== false, ecart: ECARTS.includes(x.ecart) ? x.ecart : D.ecart, coucher: c < 720 ? c + 1440 : c };          // un coucher après minuit termine la même soirée
  let avant = -60;
  SLOTS.forEach((s, i) => {
    let h = min(x.h && x.h[s]); if (h == null) h = D.h[s];
    if (h < avant + 30) h = Math.min(1380, avant + 60);                                      // les repas se suivent dans l'ordre de la journée
    let fin;
    if (i === SLOTS.length - 1) fin = Math.max(h + 30, Math.min(1410, out.coucher - D.avantCoucher));          // dîner : deux heures et demie avant le coucher
    else { fin = min(x.fin && x.fin[s]); if (fin == null || fin <= h) fin = Math.min(1439, h + D.marge[s]); }
    out[s] = { h, fin }; avant = h;
  });
  return out;
}
/* Ce qui s'enregistre dans le profil, d'après les horaires en vigueur. */
function heuresBrutes(profile) {
  const H = heuresDe(profile), o = { on: H.on, h: {}, fin: {}, coucher: H.coucher % 1440, ecart: H.ecart };
  SLOTS.forEach((s, i) => { o.h[s] = H[s].h; if (i < SLOTS.length - 1) o.fin[s] = H[s].fin; });
  return o;
}
/* Où en est chaque repas du jour, à l'heure qu'il est (minutes depuis minuit).
   note : noté au journal ; saute : sauté ; passe : pas noté alors qu'un repas plus tardif l'est ; attente : le délai depuis le dernier repas court encore ;
   ok : c'est le moment ; retard : l'heure limite est passée ; tard : son heure viendra ; trop : plus de place aujourd'hui (la collation, quand la journée est trop courte).
   Après un repas pris tard, la suite se décale : chaque repas garde son délai après le précédent. Si le dîner devait alors dépasser l'heure conseillée,
   les repas se rapprochent, jusqu'à deux heures d'écart ; si cela ne suffit pas, la collation cède sa place.
   prochain : le repas à mettre en avant. dernier : heure du dernier repas noté. vers : heure prévue de chaque repas à venir. */
const ECART_MIN = 120, COLLATION = 'col';
function etatRepas(day, pj, H, now) {
  if (!H || !H.on || !pj) return null;
  const meals = (day && day.meals) || {}, saute = (day && day.saute) || {}, out = { slots: {}, prochain: null, dernier: null, decale: false, serre: false, hors: null, ecart: H.ecart, limite: H[SLOTS[SLOTS.length - 1]].fin };
  let iNote = -1; SLOTS.forEach((s, i) => { if ((meals[s] || []).length) iNote = i; });
  for (const s of SLOTS) for (const it of meals[s] || []) if (typeof it.h === 'number' && isFinite(it.h) && (out.dernier == null || it.h > out.dernier)) out.dernier = it.h;
  const din = SLOTS[SLOTS.length - 1], Td = H[din].fin - 30;                                    // dîner commencé au plus tard une demi-heure avant l'heure conseillée
  let liste = SLOTS.filter((s, i) => i > iNote && pj.slots[s] && !saute[s]), g = H.ecart;
  const chaine = (l, x) => { let t = out.dernier; const c = {}; for (const s of l) { c[s] = t == null ? H[s].h : Math.max(H[s].h, t + x); t = c[s]; } return c; };
  const tient = (l, c) => !l.includes(din) || c[din] <= Td;
  let plan = chaine(liste, g);
  if (out.dernier != null && !tient(liste, plan)) {
    const essai = l => { for (let x = H.ecart; x >= ECART_MIN; x -= 5) { const c = chaine(l, x); if (tient(l, c)) return { g: x, c }; } return null; };
    let r = essai(liste);
    if (!r && liste.includes(COLLATION) && liste.length > 1) { out.hors = COLLATION; liste = liste.filter(s => s !== COLLATION); plan = chaine(liste, g); r = tient(liste, plan) ? { g, c: plan } : essai(liste); }
    if (r) { g = r.g; plan = r.c; } else { g = Math.min(H.ecart, ECART_MIN); plan = chaine(liste, g); for (const s of liste) plan[s] = Math.max(out.dernier, Math.min(plan[s], Td)); }
    out.serre = g < H.ecart; out.ecart = g;
  }
  let premier = true;
  SLOTS.forEach((s, i) => {
    const R = H[s], e = { s, h: R.h, vers: R.h, fin: R.fin, dispo: null, etat: null, din: s === din };
    if ((meals[s] || []).length) e.etat = 'note';
    else if (!pj.slots[s]) e.etat = null;
    else if (saute[s]) e.etat = 'saute';
    else if (i < iNote) e.etat = 'passe';
    else if (s === out.hors) e.etat = 'trop';
    else {
      e.vers = plan[s]; e.decale = e.vers > R.h + 10;
      if (premier && out.dernier != null) e.dispo = e.din ? Math.max(out.dernier, Math.min(out.dernier + g, Td)) : out.dernier + g;
      if (!e.din && e.decale) e.fin = Math.max(R.fin, e.vers + 45);                              // un repas décalé garde trois quarts d'heure pour être à l'heure
      e.etat = e.dispo != null && now < e.dispo ? 'attente' : now > e.fin ? 'retard' : premier || now >= e.vers - 30 ? 'ok' : 'tard';
      if (e.etat === 'attente') e.reste = e.dispo - now;
      if (e.decale) out.decale = true;
      premier = false;
    }
    out.slots[s] = e;
  });
  const de = (...t) => SLOTS.filter(s => t.includes(out.slots[s].etat)), retard = de('retard');
  out.prochain = de('attente', 'ok')[0] || retard[retard.length - 1] || de('tard')[0] || null;
  return out;
}
/* La ligne d'horaire d'un repas prévu : { ton, t }. */
function quandRepas(e, now) {
  if (!e) return null;
  if (e.etat === 'attente') return { ton: 'attente', t: 'Pas avant ' + hTexte(e.dispo) + ' : encore ' + dureeTexte(e.reste) };
  if (e.etat === 'retard') return { ton: 'retard', t: e.din ? 'Heure conseillée dépassée : ' + hTexte(e.fin) : 'En retard depuis ' + hTexte(e.fin) };
  if (e.etat === 'trop') return { ton: 'retard', t: 'Plus le temps avant le dîner : à sauter' };
  if (e.etat === 'ok') return { ton: 'ok', t: (now > e.vers ? 'C’est l’heure' : 'Vers ' + hTexte(e.vers)) + (e.din ? ', à finir avant ' : ', au plus tard ') + hTexte(e.fin) };
  if (e.etat === 'tard') return { ton: 'tard', t: 'Vers ' + hTexte(e.vers) };
  return null;
}
/* Quand la journée est décalée : la suite, en une phrase. noms : { pdj: 'petit-déjeuner', … } */
function planTexte(er, noms) {
  if (!er || (!er.decale && !er.hors)) return '';
  const a = SLOTS.filter(s => ['attente', 'ok', 'tard'].includes((er.slots[s] || {}).etat)).map(s => noms[s] + ' vers ' + hTexte(er.slots[s].vers));
  return (a.length ? 'Journée décalée : ' + (a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a[0]) + '.' : 'Journée décalée.')
    + (er.serre ? ' Repas rapprochés, ' + dureeTexte(er.ecart) + ' d’écart, pour dîner avant ' + hTexte(er.limite) + '.' : '')
    + (er.hors ? ' Plus le temps pour la collation : saute-la, ou prends-la avec un repas.' : '');
}

function resteDuJour(day, pj, cj) {
  const tot = totalJour(day), meals = (day && day.meals) || {}, saute = (day && day.saute) || {};
  let dernier = -1; SLOTS.forEach((s, i) => { if ((meals[s] || []).length) dernier = i; });
  const aVenir = SLOTS.filter((s, i) => i > dernier && pj.slots[s] && !saute[s]);
  const sautes = SLOTS.filter(s => saute[s] && pj.slots[s] && !(meals[s] || []).length);          // sautés : ils ne sont plus à venir, et leurs protéines manquent
  const reste = cj.k - tot.k, prevu = aVenir.reduce((a, s) => a + pj.slots[s].tot.k, 0), protPrevu = aVenir.reduce((a, s) => a + pj.slots[s].tot.p, 0);
  const out = { tot, reste, protReste: Math.max(0, cj.p - tot.p), protManque: sautes.length ? Math.max(0, cj.p - tot.p - protPrevu) : 0, sautes, aVenir, prevu, fin: tot.k + prevu, cas: 'fini', aj: null, gain: 0, depasse: 0, lignes: [] };
  if (!aVenir.length) { out.depasse = Math.max(0, Math.round(-reste)); return out; }
  if (tot.n === 0 && !sautes.length) { out.cas = 'debut'; return out; }
  const ecart = prevu - reste;                                      // positif : les repas prévus dépassent ce qu'il reste
  if (ecart <= 100) { out.cas = ecart < -150 ? 'marge' : 'ok'; return out; }          // à 100 kcal près, la journée est dans la cible
  const lev = [];
  for (const s of aVenir) for (const i of pj.slots[s].ing) if (i.lv) lev.push({ s, i, q: i.q });
  let gagne = 0;
  for (let n = 0; n < 40; n++) {
    const besoin = ecart - gagne; if (besoin <= 40) break;
    let mieux = null;
    for (const l of lev) {
      if (l.q <= 0) continue;
      const plusBas = crans(l.i.f).filter(c => c < l.q - 0.5);
      const q2 = plusBas.length ? plusBas[plusBas.length - 1] : 0, g = F[l.i.f].k * (l.q - q2) / 100, apres = Math.abs(besoin - g);
      if (apres < besoin - 1 && (!mieux || apres < mieux.apres)) mieux = { l, q2, g, apres };
    }
    if (!mieux) break;
    mieux.l.q = mieux.q2; gagne += mieux.g;
  }
  if (gagne >= 60) {                                                  // en dessous, l'allègement ne vaut pas le dérangement
    out.aj = {}; out.gain = gagne;
    for (const l of lev) if (l.q < l.i.q - 0.5) {
      (out.aj[l.s] = out.aj[l.s] || { id: pj.slots[l.s].id, q: {} }).q[l.i.f] = l.q;
      out.lignes.push({ s: l.s, f: l.i.f, avant: l.i.q, apres: l.q });
    }
  }
  out.fin = tot.k + prevu - out.gain;
  out.depasse = Math.max(0, Math.round(out.fin - cj.k));
  out.cas = out.fin - cj.k <= 100 ? 'ajuste' : 'depasse';
  return out;
}
/* Applique au plan du jour les portions adaptées enregistrées (day.aj), si le repas prévu n'a pas changé depuis. */
function appliquerAj(pj, aj) {
  if (!aj) return pj;
  let touche = false;
  for (const s of Object.keys(aj)) {
    const sl = pj.slots[s], a = aj[s]; if (!sl || !a || a.id !== sl.id || !a.q) continue;
    for (const i of sl.ing) if (i.lv && typeof a.q[i.f] === 'number' && a.q[i.f] >= 0 && a.q[i.f] <= i.q) { i.q = a.q[i.f]; touche = true; }
    sl.aj = true; sl.tot = macros(sl.ing);
  }
  if (touche) { pj.tot = { k: 0, p: 0, g: 0, l: 0 }; for (const s of SLOTS) if (pj.slots[s]) for (const x in pj.tot) pj.tot[x] += pj.slots[s].tot[x]; pj.aj = true; }
  return pj;
}

/* =====================================================================
   Série d'eau : jours à la suite où la cible est atteinte
   ===================================================================== */
const PALIERS_EAU = [3, 7, 14, 30, 60, 100, 200, 365];
/* Hauteur de la flamme : 0 éteinte, puis un cran à chaque palier franchi (5 au plus). */
function cranSerie(n, paliers) { if (n < 1) return 0; let c = 1; for (const p of paliers) if (n >= p) c++; return Math.min(5, c); }
function ecartJours(a, b) { return Math.round((dateOf(b) - dateOf(a)) / 864e5); }
/* Série de jours où la cible d'eau est atteinte. Un jour manqué la remet à zéro ; la journée en cours reste « en jeu » jusqu'à minuit.
   cible(d) : cible du jour en ml. reg : registre gardé d'une fois à l'autre ({ d : dernier jour réussi, n : longueur ce jour-là, m : record }),
   qui prolonge la série quand les jours plus anciens ne sont plus chargés (complet = false). */
function serieEau(days, today, cible, reg, complet) {
  days = days || {};
  const ok = d => { const j = days[d]; return !!j && (j.eau || 0) > 0 && (j.eau || 0) >= (j.ec || cible(d)); };
  const hier = addDays(today, -1), auj = ok(today), fin = auj ? today : ok(hier) ? hier : null;
  let n = 0, deb = null;
  if (fin) {
    deb = fin; n = 1;
    while (ok(addDays(deb, -1))) { deb = addDays(deb, -1); n++; }
    if (!complet && reg && reg.d && reg.n > 0) {
      const premier = Object.keys(days).sort()[0], deb0 = addDays(reg.d, 1 - reg.n);
      if (premier && deb <= premier && reg.d >= addDays(deb, -1) && deb0 < deb) { n += ecartJours(deb0, deb); deb = deb0; }
    }
  }
  // record : la plus longue suite connue
  let record = Math.max(n, (reg && reg.m) || 0), suite = 0, prec = null;
  for (const d of Object.keys(days).sort()) {
    if (!ok(d)) continue;
    suite = prec && addDays(prec, 1) === d ? suite + 1 : 1; prec = d; if (suite > record) record = suite;
  }
  const cj = (days[today] && days[today].ec) || cible(today), bu = (days[today] && days[today].eau) || 0;
  const dern = !n && reg && reg.n > 0 && reg.d ? { n: reg.n, d: reg.d } : null;          // dernière série, quand il n'y en a plus en cours
  return { n, deb, fin, auj, enJeu: !auj && n > 0, record, cible: cj, bu, verres: Math.max(0, Math.ceil((cj - bu) / 250)), cran: cranSerie(n, PALIERS_EAU), palier: PALIERS_EAU.find(p => p > n) || null, dern };
}
/* Registre à garder après un calcul : le dernier jour réussi, la longueur ce jour-là, le record. Rien ne change tant qu'aucune série ne court. */
function registreEau(se, reg) {
  const r = { d: (reg && reg.d) || null, n: (reg && reg.n) || 0, m: Math.max(se.record, (reg && reg.m) || 0) };
  if (se.fin) { r.d = se.fin; r.n = se.n; }
  return r;
}
