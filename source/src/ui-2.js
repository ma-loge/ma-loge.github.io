/* =====================================================================
   INTERFACE (2/4) : repas (journal, menus, courses). Repris de Rang S.
   ===================================================================== */
VIEWS.repas = () => seg('repas', [['journal', 'Journal'], ['menus', 'Menus'], ['courses', 'Courses']]) + ({ journal: vJournal, menus: vMenus, courses: vCourses }[UI.repas] || vJournal)();

function facts(t) {
  return '<div class="facts"><div class="kv"><b>Énergie</b><b class="num">' + nf(Math.round(t.k)) + ' kcal</b></div><div class="kv"><span>Protéines</span><span class="num">' + nf(Math.round(t.p)) + ' g</span></div>'
    + '<div class="kv"><span>Glucides</span><span class="num">' + nf(Math.round(t.g)) + ' g</span></div><div class="kv"><span>Lipides</span><span class="num">' + nf(Math.round(t.l)) + ' g</span></div></div>';
}

/* ---------- Journal ---------- */
function slotBloc(d, s, items, sl, e) {
  const k = items.reduce((a, it) => a + (it.k || 0) * (it.x || 1), 0), hs = items.map(it => it.h).filter(v => typeof v === 'number'), saute = !!(e && e.etat === 'saute');
  let h = '<article class="slot"><header><h3>' + SLOTS_L[s] + '</h3>' + (items.length ? '<span class="sub num">' + (hs.length ? 'à ' + esc(hTexte(Math.min(...hs))) + (items[0].tard ? ' (en retard)' : '') + ', ' : '') + nf(Math.round(k)) + ' kcal</span>' : '') + '</header>';
  for (const it of items) {
    const x = it.x || 1, fr = fracText(x, 0.02);
    h += '<button class="item" data-a="item" data-d="' + d + '" data-s="' + s + '" data-i="' + esc(it.id) + '">' + ic('check', 's') + '<span>' + esc(it.n) + (it.ing && versionTexte(it.sans, it.ing) ? ' <small class="sub">' + esc(versionTexte(it.sans, it.ing)) + '</small>' : '') + (x !== 1 ? ' <small class="sub">× ' + (fr ? fr.t : fv(x)) + '</small>' : '') + '</span><span class="num sub">' + nf(Math.round((it.p || 0) * x)) + ' g prot.</span><span class="num">' + nf(Math.round((it.k || 0) * x)) + ' kcal</span></button>';
  }
  if (!items.length && sl && saute) h += '<div class="plan"><div class="row-m"><span class="row-t barre">' + esc(sl.meal.n) + '</span><span class="sub">Repas sauté</span></div><button class="btn sm line" data-a="sauter-non" data-d="' + d + '" data-s="' + s + '">Annuler</button></div>';
  else if (!items.length && sl) h += '<div class="plan"><button class="plan-n" data-a="recette" data-j="' + jourKey(d) + '" data-s="' + s + '" data-d="' + d + '"><span class="row-t">' + esc(sl.meal.n) + '</span><span class="sub num">' + (sl.aj ? 'Portions adaptées : ' : 'Prévu : ') + nf(Math.round(sl.tot.k)) + ' kcal, ' + nf(Math.round(sl.tot.p)) + ' g de protéines' + (versionTexte(sl.sans, sl.tous) ? ', ' + esc(versionTexte(sl.sans, sl.tous)) : '') + '</span>' + quandLigne(e) + '</button><button class="btn sm" data-a="mange" data-d="' + d + '" data-s="' + s + '">Mangé</button></div>';
  h += '<div class="liens"><button class="link" data-a="ajout" data-d="' + d + '" data-s="' + s + '">' + (s === 'extra' ? 'Ajouter un extra' : items.length ? 'Ajouter autre chose' : 'J’ai mangé autre chose') + '</button>'
    + (!items.length && sl && e && ((e.etat === 'retard' && !e.din) || e.etat === 'trop') ? '<button class="link" data-a="sauter" data-d="' + d + '" data-s="' + s + '">Sauter ce repas</button>' : '') + '</div></article>';
  return h;
}
function vJournal() {
  const d = UI.jour || TODAY, cj = cibleJour(TG), day = S.days[d], tot = totalJour(day), pj = planJour(d), meals = (day && day.meals) || {};
  const titre = d === TODAY ? 'Aujourd’hui' : d === addDays(TODAY, -1) ? 'Hier' : d === addDays(TODAY, 1) ? 'Demain' : cap(fmtJ(d, { weekday: 'long' }));
  let h = '<div class="dnav"><button class="ibtn" data-a="jour" data-n="-1" aria-label="Jour précédent">' + ic('chevron-left') + '</button><button class="dnav-c" data-a="jour-auj" aria-label="Revenir à aujourd’hui"><b>' + titre + '</b><span class="sub">' + fmtJ(d, { day: 'numeric', month: 'long' }) + '</span></button><button class="ibtn" data-a="jour" data-n="1" aria-label="Jour suivant"' + (d >= addDays(TODAY, 7) ? ' disabled' : '') + '>' + ic('chevron-right') + '</button></div>';
  const rb = resteBloc(d);
  h += '<section class="sec" style="margin-top:8px"><div class="sec-h"><h2>Apports</h2></div>' + apports(tot, cj) + (rb ? '<div class="reste">' + rb + '</div>' : '') + '</section>';
  const er = etatDuJour(d);
  h += '<section class="sec"><div class="sec-h"><h2>Repas</h2><button class="link" data-a="aliments">Mes aliments</button></div>' + decaleNote(er) + '<div class="rows">';
  for (const s of SLOTS) h += slotBloc(d, s, meals[s] || [], pj.slots[s], er ? er.slots[s] : null);
  h += slotBloc(d, 'extra', meals.extra || [], null) + '</div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Eau</h2></div>' + eauBloc(d, day, cj) + '</section>';
  return h;
}
ACTIONS.jour = el => { const d = addDays(UI.jour || TODAY, +el.dataset.n); if (d > addDays(TODAY, 7)) return; UI.jour = d === TODAY ? null : d; render(); };
ACTIONS['jour-auj'] = () => { UI.jour = null; render(); };
ACTIONS.ci = el => mutate('days/' + el.dataset.d, day => { day.ci = day.ci || {}; const n = +el.dataset.n; if (day.ci[el.dataset.k] === n) delete day.ci[el.dataset.k]; else day.ci[el.dataset.k] = n; });

function itemDuCreneau(sl) {
  const it = { id: newId(), n: sl.meal.n, k: Math.round(sl.tot.k), p: +sl.tot.p.toFixed(2), g: +sl.tot.g.toFixed(2), l: +sl.tot.l.toFixed(2), x: 1, mid: sl.meal.id };     // deux décimales : le journal affiche les mêmes arrondis que la recette
  it.ing = ingDuCreneau(sl);                                                         // la recette telle qu'elle était prévue ce jour-là, ajouts compris
  if (sl.sans.length) it.sans = sl.sans.filter(f => it.ing.some(v => !estAjout(v) && v[0] === f));
  return it;
}
ACTIONS.mange = el => {
  const d = el.dataset.d, s = el.dataset.s, sl = planJour(d).slots[s]; if (!sl) return;
  if (SHEET) closeSheet(true);
  if (mutate('days/' + d, day => { day.meals = day.meals || {}; (day.meals[s] = day.meals[s] || []).push(Object.assign(itemDuCreneau(sl), heureDeSaisie(d, s))); plusSaute(day, s); })) toast((s === 'col' ? 'Collation notée' : SLOTS_L[s] + ' noté') + suiteRepas(d));
};
/* Un repas noté aujourd'hui garde son heure : le délai avant le suivant part de là. S'il est pris après son heure limite, il est marqué « en retard ». */
const enRetardA = (d, s, h) => {                                         // d'après les repas d'avant seulement : le repas se juge sur sa propre heure limite
  const day = S.days[d] || {}, m = {}; SLOTS.slice(0, SLOTS.indexOf(s)).forEach(x => { if (day.meals && day.meals[x]) m[x] = day.meals[x]; });
  const er = etatRepas({ meals: m }, planJour(d), heuresDe(S.profile), h);
  return !!(er && er.slots[s] && er.slots[s].etat === 'retard');
};
const heureDeSaisie = (d, s) => {
  if (d !== TODAY || s === 'extra') return {};
  const meals = (S.days[d] || {}).meals || {}, h = nowMin();
  if (SLOTS.slice(SLOTS.indexOf(s) + 1).some(x => (meals[x] || []).length)) return {};          // noté après un repas plus tardif : son heure n'est pas connue, elle se complète à la main
  return !(meals[s] || []).length && enRetardA(d, s, h) ? { h, tard: true } : { h };
};
const plusSaute = (day, s) => { if (!day.saute || !day.saute[s]) return; day.saute = Object.assign({}, day.saute); delete day.saute[s]; if (!Object.keys(day.saute).length) delete day.saute; };
function suiteRepas(d) {
  const er = etatDuJour(d), e = er && er.prochain ? er.slots[er.prochain] : null; if (!e) return '';
  const quand = e.etat === 'attente' ? ' pas avant ' + hTexte(e.dispo) : ' vers ' + hTexte(e.vers);
  if (er.decale || er.hors) return '. Journée décalée : ' + NOMS_REPAS[e.s] + quand + '.';          // la suite complète reste affichée dans la page
  return e.etat === 'attente' ? '. ' + SLOTS_L[e.s] + ' :' + quand + '.' : '';
}
ACTIONS.sauter = el => { const d = el.dataset.d, s = el.dataset.s; if (mutate('days/' + d, day => { day.saute = Object.assign({}, day.saute); day.saute[s] = true; })) toast(SLOTS_L[s] + ' sauté'); };
ACTIONS['sauter-non'] = el => { const d = el.dataset.d, s = el.dataset.s; mutate('days/' + d, day => plusSaute(day, s)); };

/* Élément du journal : portion, retrait */
ACTIONS.item = el => openSheet('item', { d: el.dataset.d, s: el.dataset.s, i: el.dataset.i });
function itemCourant() { const day = SHEET && S.days[SHEET.d]; return day && day.meals && (day.meals[SHEET.s] || []).find(x => x.id === SHEET.i); }
/* Ingrédients d'un plat du carnet noté au journal : ceux gardés à la saisie ; pour une saisie plus ancienne, ceux du plan du jour,
   à condition que les valeurs notées soient bien celles de ce plan.
   Un ingrédient noté : [aliment, grammes] s'il vient de la recette, [aliment, grammes, 1] s'il a été ajouté, ou la fiche d'un aliment à soi. */
const ingDuCreneau = sl => sl.tous.filter(i => i.v || i.q > 0).map(i => (i.v ? Object.assign({}, i.v, { x: i.x }) : i.plus ? [i.f, +i.q.toFixed(1), 1] : [i.f, +i.q.toFixed(1)]));
const estAjout = i => !Array.isArray(i) || !!i[2];
function ingDeItem(it, d, s) {
  if (Array.isArray(it.ing) && it.ing.length) return { ing: it.ing, sans: it.sans || [] };
  if (!it.mid) return null;
  const sl = planJour(d).slots[s]; if (!sl || sl.id !== it.mid) return null;
  const ing = ingDuCreneau(sl), sans = sl.sans.filter(f => ing.some(v => !estAjout(v) && v[0] === f)), t = macrosItem(ing, sans);
  return Math.abs(t.k - it.k) <= 1.5 && Math.abs(t.p - it.p) <= 0.3 ? { ing, sans } : null;
}
/* Une ligne d'ingrédient à cocher. cle : l'aliment pour un ingrédient de la recette, « p » et son rang pour un ajout. */
const ligneIng = (c, cle, nom, coche, qte, note) => '<label class="check ing"><input type="checkbox" id="ing-' + cle + '" data-c="' + c + '" data-f="' + cle + '"' + (coche ? ' checked' : '') + '><span>' + esc(nom) + (note ? ' <small class="sub">' + note + '</small>' : '') + '</span><em class="num">' + (coche ? esc(qte) : 'retiré') + '</em></label>';
const boutonPlus = a => '<p style="margin-top:10px"><button class="link" data-a="' + a + '">Ajouter un ingrédient</button></p>';
SHEETS.item = () => {
  const it = itemCourant(); if (!it) return { t: 'Journal', h: '<p class="empty">Cet élément n’est plus dans le journal.</p>' };
  const x = it.x || 1, src = ingDeItem(it, SHEET.d, SHEET.s);
  let h = facts({ k: it.k * x, p: it.p * x, g: it.g * x, l: it.l * x }) + '<div class="f"><span class="flabel">Portion mangée</span><div class="chips">'
    + [0.5, 0.75, 1, 1.25, 1.5, 2].map(v => '<button class="chip" data-a="item-x" data-x="' + v + '" aria-pressed="' + (x === v) + '">' + fracText(v, 0.02).t + '</button>').join('') + '</div></div>';
  if (src) {
    let n = 0;
    h += '<h3 style="margin-top:16px">Dans ton assiette</h3><div class="rows">' + src.ing.map(i => (estAjout(i) ? ligneIng('item-plus', 'p' + (n++), nomIng(i), true, qteIng(i, x), 'ajouté') : ligneIng('item-ing', i[0], F[i[0]].n, !src.sans.includes(i[0]), qtyText(i[0], i[1] * x)))).join('') + '</div>'
      + boutonPlus('item-ajout') + '<p class="hint" style="margin-top:8px">Décoche ce que tu n’as pas mangé, ajoute ce que tu as mis en plus : les calories et les protéines se recalculent.</p>';
  }
  if (SHEET.s !== 'extra' && (typeof it.h === 'number' || SHEET.d === TODAY)) h += fld('item-h', 'Heure du repas', typeof it.h === 'number' ? hhmm(it.h) : '', { type: 'time', c: 'item-h' })
    + '<p class="hint">Le délai avant le repas suivant part de cette heure. Corrige-la si tu notes ton repas après coup.</p>';
  return { t: it.n, h, f: '<button class="btn line" data-a="item-del">Retirer du journal</button><button class="btn" data-a="close">Terminé</button>' };
};
CHANGES['item-h'] = el => {
  const { d, s, i } = SHEET, m = minDe(el.value), tard = m != null && d === TODAY && enRetardA(d, s, m);
  mutate('days/' + d, day => { const l = (day.meals || {})[s] || [], q = l.find(v => v.id === i); if (!q) return; if (m == null) delete q.h; else q.h = m; if (l[0] === q) { if (tard) q.tard = true; else delete q.tard; } });
};
/* Réécrit un repas noté d'après ses ingrédients. */
function majItem(d, s, i, ing, sans) {
  return mutate('days/' + d, day => {
    const q = ((day.meals || {})[s] || []).find(v => v.id === i); if (!q) return;
    const t = macrosItem(ing, sans);
    q.ing = JSON.parse(JSON.stringify(ing)); if (sans.length) q.sans = sans; else delete q.sans;
    q.k = Math.round(t.k); q.p = +t.p.toFixed(2); q.g = +t.g.toFixed(2); q.l = +t.l.toFixed(2);
  });
}
const VIDE = 'Garde au moins un ingrédient de la recette, ou retire le repas du journal.';
CHANGES['item-ing'] = el => {
  const { d, s, i } = SHEET, it = itemCourant(), src = it && ingDeItem(it, d, s), f = el.dataset.f; if (!src) return;
  const recette = src.ing.filter(v => !estAjout(v)).map(v => v[0]), garde = src.sans.filter(v => v !== f).concat(el.checked ? [] : [f]), sans = recette.filter(v => garde.includes(v));
  if (sans.length >= recette.length) { el.checked = true; return toast(VIDE); }
  majItem(d, s, i, src.ing, sans); renderSheet();
};
CHANGES['item-plus'] = el => {                               // décocher un ajout le retire de l'assiette
  const { d, s, i } = SHEET, it = itemCourant(), src = it && ingDeItem(it, d, s), n = +String(el.dataset.f).slice(1); if (!src) return;
  let k = -1; const ing = src.ing.filter(v => !estAjout(v) || ++k !== n);
  majItem(d, s, i, ing, src.sans); renderSheet();
};
ACTIONS['item-ajout'] = () => {
  const { d, s, i } = SHEET, it = itemCourant(), src = it && ingDeItem(it, d, s); if (!src) return;
  if (src.ing.filter(estAjout).length >= MAX_PLUS) return toast('Huit ajouts au plus par plat.');
  openSheet('ajout', { d, s, etape: 'liste', q: '', dest: { vue: 'item', d, s, i } });
};
ACTIONS['item-x'] = el => { const { d, s, i } = SHEET, x = +el.dataset.x; mutate('days/' + d, day => { const it = (day.meals[s] || []).find(q => q.id === i); if (it) it.x = x; }); renderSheet(); };
ACTIONS['item-del'] = () => { const { d, s, i } = SHEET; closeSheet(true); mutate('days/' + d, day => { day.meals[s] = (day.meals[s] || []).filter(q => q.id !== i); }); toast('Retiré du journal'); };

/* ---------- Ajouter un aliment, noter un écart ---------- */
const plat = platTexte;
ACTIONS.ajout = el => openSheet('ajout', { d: el.dataset.d, s: el.dataset.s, etape: 'liste', q: '' });
/* Sans rien taper : quelques aliments courants, pour montrer ce que la liste contient. */
const IDEES_PLAT = ['Gouda', 'Emmental', 'Fromage râpé', 'Mayonnaise', 'Ketchup', 'Beurre', 'Avocat', 'Jambon blanc', 'Œuf au plat', 'Huile d’olive'];
const IDEES = ['Œuf dur', 'Pain blanc', 'Banane', 'Yaourt nature', 'Pâtes cuites', 'Riz blanc cuit', 'Blanc de poulet cuit', 'Frites', 'Pizza', 'Sandwich garni', 'Hamburger', 'Cola'];
const kcalProt = (k, p) => nf(Math.round(k)) + ' kcal, ' + nf(Math.round(p)) + ' g de protéines';
const ligneAliment = f => ['f:' + f.id, f.n, (f.u1 ? qtyText(f.id, f.ug) : 'la pièce (' + grText(f.ug) + ')') + ' : ' + kcalProt(f.k * f.ug / 100, f.p * f.ug / 100) + (f.est ? ', estimation' : '')];
function resultats(q) {
  const mots = motsCles(q), k = mots.length > 0, out = [], plat1 = !!(SHEET && SHEET.dest);          // plat1 : on complète un plat, on ne note pas un repas
  const tri = (liste, nom, max) => (k ? liste.map(x => [noteRecherche(mots, nom(x)), x]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).map(x => x[1]) : liste).slice(0, max);
  const mes = tri((S.foods && S.foods.list) || [], f => f.n, k ? 12 : 6);
  if (mes.length) out.push(['Mes aliments', mes.map(f => ['c:' + f.id, f.n, (f.u ? f.u + ' : ' : '') + kcalProt(f.k, f.p)])]);
  let quotidien = false;
  const creer = '<p style="margin-top:14px"><button class="link" data-a="aliment" data-nom="' + esc(q.trim().slice(0, 80)) + '">' + (k ? 'Créer « ' + esc(q.trim().slice(0, 40)) + ' » dans mes aliments' : 'Créer un aliment à moi') + '</button></p>';
  if (k) {
    const pl = plat1 ? [] : tri(MEALS, m => m.n, 5), fo = chercherAliments(q, pl.length ? 14 : 30);
    if (fo.length) { out.push(['Aliments et plats', fo.map(ligneAliment)]); quotidien = fo.some(f => f.b); }
    if (pl.length) out.push(['Plats du carnet', pl.map(m => { const t = macrosRepas(m.id); return ['m:' + m.id, m.n, kcalProt(t.k, t.p)]; })]);
  } else {
    const idees = (plat1 ? IDEES_PLAT : IDEES).map(n => Object.values(F).find(f => f.b && f.n === n)).filter(Boolean);
    if (idees.length) { out.push(['Quelques idées', idees.map(ligneAliment)]); quotidien = true; }
  }
  if (plat1 && !out.length) return '<p class="empty">Rien ne correspond. Essaie un mot plus simple. Un aliment absent de la liste se crée dans « Mes aliments », depuis le journal.</p>';
  if (!out.length) return '<p class="empty">Rien ne correspond. Essaie un mot plus simple, ou note les calories toi-même' + (aiOk() ? ', ou fais estimer ton repas' : '') + '.</p>' + creer;
  return out.map(g => '<h3 style="margin-top:14px">' + g[0] + '</h3>' + g[1].map(r => '<button class="opt" data-a="ajout-sel" data-k="' + esc(r[0]) + '"><span class="row-m"><span class="row-t">' + esc(r[1]) + '</span><span class="sub num">' + esc(r[2]) + '</span></span>' + ic('plus') + '</button>').join('')).join('')
    + (plat1 ? '' : creer) + (quotidien ? '<p class="hint" style="margin-top:12px">' + (k ? '' : 'Tape quelques lettres : la liste compte ' + nf(Object.values(F).filter(f => !f.dbl).length) + ' aliments et plats. ') + 'Valeurs pour 100 g : table Ciqual 2025 de l’Anses. Les portions sont des repères : indique les grammes si tu connais le poids.</p>' : '');
}
function selection(k) {
  const t = k.slice(0, 1), id = k.slice(2);
  if (t === 'f') { const f = F[id]; return { type: 'f', id, n: f.n, pas: f.m === 'f' ? 0.25 : f.half ? 0.5 : 1 }; }
  if (t === 'm') { const m = MEAL[id], x = macrosRepas(id); return { type: 'x', n: m.n, k: x.k, p: x.p, g: x.g, l: x.l, mid: id }; }
  const c = ((S.foods && S.foods.list) || []).find(f => f.id === id); return c ? { type: 'x', n: c.n, k: c.k, p: c.p, g: c.g, l: c.l, cid: c.id, u: c.u || '' } : null;
}
const totalEst = res => res.filter(x => x.on).reduce((a, x) => { a.k += x.k; a.p += x.p * x.f; return a; }, { k: 0, p: 0 });
const totalEstTxt = res => { const t = totalEst(res); return nf(Math.round(t.k)) + ' kcal, ' + nf(Math.round(t.p)) + ' g de protéines'; };
SHEETS.ajout = s => {
  if (s.etape === 'portion') {
    const c = s.sel; let t, corps;
    if (c.type === 'f') {
      const f = F[c.id], q = s.g != null ? s.g : s.n * f.ug; t = { k: f.k * q / 100, p: f.p * q / 100, g: f.g * q / 100, l: f.l * q / 100 };
      corps = '<div class="kv"><span>Quantité</span><span class="step"><button class="ibtn" data-a="ajout-n" data-n="-1" aria-label="Moins">' + ic('minus') + '</button><b class="num" id="ajout-qte" style="min-width:150px">' + esc(s.g != null ? (f.liq ? clText(q) : grText(q)) : qtyText(c.id, q)) + '</b><button class="ibtn" data-a="ajout-n" data-n="1" aria-label="Plus">' + ic('plus') + '</button></span></div>'
        + fld('ajout-g', f.liq ? 'Ou une quantité précise (ml)' : 'Ou une quantité précise (g)', s.g != null ? fv(s.g) : '', { mode: 'decimal', i: 'ajout-g' });
    } else {
      const x = s.n; t = { k: c.k * x, p: c.p * x, g: c.g * x, l: c.l * x };
      corps = '<div class="f"><span class="flabel">Portion' + (c.u ? ' <small class="sub">1 = ' + esc(c.u) + '</small>' : '') + '</span><div class="chips">' + [0.5, 0.75, 1, 1.25, 1.5, 2].map(v => '<button class="chip" data-a="ajout-x" data-x="' + v + '" aria-pressed="' + (x === v) + '">' + fracText(v, 0.02).t + '</button>').join('') + '</div></div>';
    }
    return { t: c.n, back: 'ajout-retour', h: '<div id="ajout-facts">' + facts(t) + '</div>' + corps, f: '<button class="btn" data-a="ajout-ok">' + (s.dest ? 'Ajouter à ce plat' : 'Ajouter au journal') + '</button>' };
  }
  if (s.etape === 'libre') {
    const v = s.val || {};
    return { t: 'Noter les calories', back: 'ajout-retour', h: '<form data-f="ajout-libre" id="f-libre">' + fld('k', 'Énergie (kcal)', fv(v.k), { mode: 'decimal', ph: '650' }) + fld('n', 'Nom (facultatif)', v.n || '', { ph: 'Sandwich du midi' })
      + '<div class="grid3">' + fld('p', 'Protéines (g)', fv(v.p), { mode: 'decimal' }) + fld('g', 'Glucides (g)', fv(v.g), { mode: 'decimal' }) + fld('l', 'Lipides (g)', fv(v.l), { mode: 'decimal' }) + '</div>'
      + '<p class="hint">Seules les calories sont nécessaires. Les protéines, glucides et lipides se lisent sur l’emballage quand il y en a un.</p>'
      + '<label class="check"><input type="checkbox" id="garder" name="garder"><span>Garder dans mes aliments pour la prochaine fois</span></label></form>',
      f: '<button class="btn" form="f-libre">Ajouter au journal</button>' };
  }
  if (s.etape === 'ia') {
    const photo = s.url ? '<img class="photo" src="' + esc(s.url) + '" alt="Photo du repas à estimer">' : '';
    return { t: s.img ? 'Photo du repas' : 'Décrire le repas', back: 'ajout-retour', h: photo + '<form data-f="ajout-ia" id="f-ia"><div class="f"><label for="desc">' + (s.img ? 'Précision (facultatif)' : 'Qu’as-tu mangé ?') + '</label><textarea class="in" id="desc" name="desc" data-i="ajout-desc" placeholder="' + (s.img ? 'J’ai mangé la moitié de l’assiette, sans le pain' : 'Une assiette de spaghetti bolognaise au restaurant et une eau pétillante') + '">' + esc(s.desc || '') + '</textarea>'
      + '<span class="hint">Claude estime les calories, tu vérifies avant d’ajouter.' + (AUTONOME ? ' La photo part directement chez Anthropic avec ta clé API.' : '') + '</span></div></form>' + (s.msg ? '<p class="empty">' + esc(s.msg) + '</p>' : ''),
      f: (aiImg() ? '<label class="btn line filebtn">' + ic('camera', 's') + (s.img ? 'Changer' : 'Photo') + '<input type="file" accept="image/*" id="ajout-photo2" data-c="ajout-photo"' + (s.busy ? ' disabled' : '') + '></label>' : '') + '<button class="btn" form="f-ia"' + (s.busy ? ' disabled' : '') + '>' + (s.busy ? 'Estimation en cours…' : 'Estimer') + '</button>' };
  }
  if (s.etape === 'est') {
    const conf = { haute: 'Estimation assez sûre', moyenne: 'Estimation moyenne, à vérifier', faible: 'Estimation incertaine, à vérifier de près' }[s.conf] || 'Estimation à vérifier';
    return { t: 'Vérifie l’estimation', back: 'ajout-est-retour', h: (s.url ? '<img class="photo" src="' + esc(s.url) + '" alt="Photo du repas estimé" style="max-height:22vh">' : '')
      + '<p style="padding:8px 0 2px">' + pill(s.conf === 'haute' ? 'ok' : 'info', conf) + '</p>' + (s.rem ? '<p class="hint">' + esc(s.rem) + '</p>' : '')
      + '<div class="rows" style="margin-top:6px">' + s.res.map((x, i) => '<div class="est"><input type="checkbox" class="okc" id="est-on-' + i + '" data-c="est-on" data-n="' + i + '"' + (x.on ? ' checked' : '') + ' aria-label="Compter ' + esc(x.n) + '"><label for="est-on-' + i + '" class="row-m"><span class="row-t">' + esc(x.n) + '</span><span class="sub">' + esc(x.portion) + '</span></label><input class="nin" id="est-k-' + i + '" inputmode="numeric" value="' + Math.round(x.k) + '" data-i="est-k" data-n="' + i + '" aria-label="Calories de ' + esc(x.n) + '"></div>').join('') + '</div>'
      + '<div class="kv" style="border-top:3px solid var(--line);margin-top:4px"><b>Total</b><b class="num" id="est-total">' + totalEstTxt(s.res) + '</b></div><p class="hint">Corrige les calories d’une ligne ou décoche ce que tu n’as pas mangé. Une estimation sur photo peut s’écarter d’un quart de la réalité.</p>',
      f: '<button class="btn" data-a="est-ok">Ajouter au journal</button>' };
  }
  if (s.dest) return { t: 'Ajouter à ce plat', back: 'ajout-dest-retour', h: '<div class="f" style="margin-top:10px"><label for="ajout-q">Cherche l’aliment à ajouter</label><input class="in" id="ajout-q" data-i="ajout-q" value="' + esc(s.q) + '" placeholder="gouda, mayonnaise, avocat" autocomplete="off" autocapitalize="off" enterkeyhint="search"></div><div id="ajout-res">' + resultats(s.q) + '</div>' };
  const titre = { pdj: 'Ajouter au petit-déjeuner', dej: 'Ajouter au déjeuner', col: 'Ajouter à la collation', din: 'Ajouter au dîner', extra: 'Ajouter un extra' }[s.s];
  let rapide = '<div class="quick">';
  if (aiImg()) rapide += '<label class="btn filebtn">' + ic('camera') + 'Photo du repas<input type="file" accept="image/*" id="ajout-photo" data-c="ajout-photo"></label>';
  if (aiOk()) rapide += '<button class="btn line" data-a="ajout-etape" data-e="ia">' + ic('message-circle') + 'Décrire</button>';
  rapide += '<button class="btn line" data-a="ajout-etape" data-e="libre">' + ic('pencil') + 'Noter les calories</button></div>';
  if (aiImg()) rapide += '<p class="hint" style="margin-top:8px">En photo : ton plat, ou l’étiquette de l’emballage.</p>';
  return { t: titre, h: rapide + '<div class="f" style="margin-top:16px"><label for="ajout-q">Ou cherche un aliment, un plat</label><input class="in" id="ajout-q" data-i="ajout-q" value="' + esc(s.q) + '" placeholder="œuf, pain, frites, pizza" autocomplete="off" autocapitalize="off" enterkeyhint="search"></div><div id="ajout-res">' + resultats(s.q) + '</div>' };
};
INPUTS['ajout-q'] = el => { SHEET.q = el.value; $('#ajout-res').innerHTML = resultats(el.value); };
INPUTS['ajout-desc'] = el => { SHEET.desc = el.value; };
ACTIONS['ajout-sel'] = el => { const c = selection(el.dataset.k); if (!c) return; SHEET.sel = c; SHEET.n = 1; SHEET.g = null; SHEET.etape = 'portion'; renderSheet(); };
ACTIONS['ajout-retour'] = () => { if (SHEET.ctl) { try { SHEET.ctl.abort(); } catch (e) { /* rien */ } } if (SHEET.url) { try { URL.revokeObjectURL(SHEET.url); } catch (e) { /* rien */ } } Object.assign(SHEET, { etape: 'liste', msg: '', busy: false, img: null, url: null, res: null }); renderSheet(); };
ACTIONS['ajout-est-retour'] = () => { SHEET.etape = 'ia'; SHEET.msg = ''; renderSheet(); };
ACTIONS['ajout-etape'] = el => { SHEET.etape = el.dataset.e; SHEET.val = null; SHEET.msg = ''; renderSheet(); };
ACTIONS['ajout-n'] = el => { const c = SHEET.sel; SHEET.g = null; SHEET.n = Math.max(c.pas, +(SHEET.n + c.pas * +el.dataset.n).toFixed(2)); renderSheet(); };
ACTIONS['ajout-x'] = el => { SHEET.n = +el.dataset.x; renderSheet(); };
INPUTS['ajout-g'] = el => {
  const g = num(el.value), f = F[SHEET.sel.id]; SHEET.g = g && g > 0 ? Math.min(g, 3000) : null;
  const q = SHEET.g != null ? SHEET.g : SHEET.n * f.ug;
  $('#ajout-facts').innerHTML = facts({ k: f.k * q / 100, p: f.p * q / 100, g: f.g * q / 100, l: f.l * q / 100 });
  $('#ajout-qte').textContent = SHEET.g != null ? (f.liq ? clText(q) : grText(q)) : qtyText(f.id, q);
};
function ajouterAuJournal(items, message) {
  const { d, s } = SHEET, a = Array.isArray(items) ? items : [items]; closeSheet(true);
  if (mutate('days/' + d, day => { day.meals = day.meals || {}; const l = (day.meals[s] = day.meals[s] || []); for (const it of a) l.push(Object.assign({ id: newId(), x: 1 }, heureDeSaisie(d, s), it)); plusSaute(day, s); })) toast((message || 'Ajouté au journal') + suiteRepas(d));
}
/* Compléter un plat : l'aliment choisi rejoint la recette du jour, celle des menus ou le repas déjà noté, puis on y revient. */
function retourAuPlat(dest) { if (dest.vue === 'item') openSheet('item', { d: dest.d, s: dest.s, i: dest.i }); else openSheet('recette', { j: dest.j, s: dest.s, d: dest.d || null }); }
ACTIONS['ajout-dest-retour'] = () => retourAuPlat(SHEET.dest);
function ajouterAuPlat() {
  const sh = SHEET, c = sh.sel, dest = sh.dest; let e, fait;
  if (c.type === 'f') { const f = F[c.id], q = sh.g != null ? sh.g : sh.n * f.ug; e = [c.id, +q.toFixed(1)]; }
  else e = { n: c.n, k: Math.round(c.k), p: +c.p.toFixed(1), g: +c.g.toFixed(1), l: +c.l.toFixed(1), u: c.u || '', x: sh.n };
  if (dest.vue === 'item') {
    const day = S.days[dest.d], it = day && day.meals && (day.meals[dest.s] || []).find(v => v.id === dest.i), src = it && ingDeItem(it, dest.d, dest.s);
    fait = src && majItem(dest.d, dest.s, dest.i, src.ing.concat([Array.isArray(e) ? [e[0], e[1], 1] : e]), src.sans);
  } else { const s = { j: dest.j, s: dest.s, d: dest.d || null }, sl = creneauFeuille(s); fait = ecrireVersion(s, sl, sl.sans, sl.plus.concat([e])); }
  if (fait) toast('Ajouté à ce plat');
  retourAuPlat(dest);
}
ACTIONS['ajout-ok'] = () => {
  if (SHEET.dest) return ajouterAuPlat();
  const c = SHEET.sel;
  if (c.type === 'f') { const f = F[c.id], q = SHEET.g != null ? SHEET.g : SHEET.n * f.ug; const it = { n: f.n + ', ' + (SHEET.g != null ? (f.liq ? clText(q) : grText(q)) : qtyText(c.id, q)), k: Math.round(f.k * q / 100), p: +(f.p * q / 100).toFixed(1), g: +(f.g * q / 100).toFixed(1), l: +(f.l * q / 100).toFixed(1) }; return ajouterAuJournal(it); }
  const it = { n: c.n, k: Math.round(c.k), p: +c.p.toFixed(1), g: +c.g.toFixed(1), l: +c.l.toFixed(1), x: SHEET.n }; if (c.mid) it.mid = c.mid;
  ajouterAuJournal(it);
};
FORMS['ajout-libre'] = f => {
  const nom = f.n.value.trim().slice(0, 80), it = { n: nom || 'Repas hors plan', k: num(f.k.value), p: num(f.p.value) || 0, g: num(f.g.value) || 0, l: num(f.l.value) || 0 };
  if (it.k == null || it.k <= 0 || it.k > 5000) return toast('Indique les calories, en kcal.');
  it.k = Math.round(it.k);
  if (f.garder.checked && !nom) return toast('Donne un nom à cet aliment pour le garder.');
  if (f.garder.checked) mutate('foods', fo => { fo.list = (fo.list || []).filter(x => plat(x.n) !== plat(it.n)); fo.list.unshift(Object.assign({ id: newId() }, it)); fo.list = fo.list.slice(0, MAX_MES); }, { quiet: true });
  ajouterAuJournal(it);
};

/* ---------- Mes aliments : ceux qu'on crée soi-même, pour les retrouver dans la recherche. Les créer ne note rien au journal. ---------- */
const MAX_MES = 200;
const mesAliments = () => (S.foods && S.foods.list) || [];
ACTIONS.aliments = () => openSheet('aliments', {});
SHEETS.aliments = () => {
  const l = mesAliments();
  return { t: 'Mes aliments', h: '<p class="sub" style="padding:8px 0">Tes aliments à toi, avec leurs valeurs. Ils sortent en premier quand tu cherches. En ajouter un ici ne note rien au journal.</p>'
    + (l.length ? '<div class="rows">' + l.map(f => '<button class="opt" data-a="aliment" data-id="' + esc(f.id) + '" aria-label="Modifier ' + esc(f.n) + '"><span class="row-m"><span class="row-t">' + esc(f.n) + '</span><span class="sub num">' + esc((f.u ? f.u + ' : ' : '') + kcalProt(f.k, f.p)) + '</span></span>' + ic('pencil') + '</button>').join('') + '</div>'
      : '<p class="empty">Aucun pour l’instant. Ajoute par exemple ta barre, ton pain du boulanger ou un plat que tu fais souvent.</p>'),
    f: '<button class="btn" data-a="aliment">Ajouter un aliment</button>' };
};
/* Fiche d'un aliment à soi : nouveau ou à modifier. Ouverte depuis la recherche, elle y ramène ensuite. */
ACTIONS.aliment = el => openSheet('aliment', { id: el.dataset.id || null, nom: el.dataset.nom || '', vers: SHEET && SHEET.name === 'ajout' ? { d: SHEET.d, s: SHEET.s } : null });
function apresAliment(s, nom) { if (s.vers) openSheet('ajout', { d: s.vers.d, s: s.vers.s, etape: 'liste', q: nom || '' }); else openSheet('aliments', {}); }
SHEETS.aliment = s => {
  const f = s.id ? mesAliments().find(x => x.id === s.id) : null, v = f || { n: s.nom || '' };
  if (s.id && !f) return { t: 'Mes aliments', back: 'aliment-retour', h: '<p class="empty">Cet aliment n’est plus dans ta liste.</p>' };
  return { t: f ? 'Modifier l’aliment' : 'Nouvel aliment', back: 'aliment-retour', h: '<form data-f="aliment" id="f-aliment">' + fld('n', 'Nom', v.n || '', { ph: 'Barre protéinée au chocolat' })
    + fld('u', 'Pour quelle quantité (facultatif)', v.u || '', { ph: '1 barre, 1 pot, 100 g' }) + fld('k', 'Énergie (kcal)', fv(v.k), { mode: 'decimal', ph: '200' })
    + '<div class="grid3">' + fld('p', 'Protéines (g)', fv(v.p), { mode: 'decimal' }) + fld('g', 'Glucides (g)', fv(v.g), { mode: 'decimal' }) + fld('l', 'Lipides (g)', fv(v.l), { mode: 'decimal' }) + '</div>'
    + '<p class="hint">Recopie les valeurs de l’emballage, pour la quantité que tu manges d’habitude. Le nom et les calories suffisent.</p></form>',
    f: (f ? '<button class="btn line" data-a="aliment-del">Supprimer</button>' : '') + '<button class="btn" form="f-aliment">Enregistrer</button>' };
};
ACTIONS['aliment-retour'] = () => apresAliment(SHEET, SHEET.nom);
FORMS.aliment = f => {
  const s = SHEET, n = f.n.value.trim().slice(0, 80), k = num(f.k.value), u = f.u.value.trim().slice(0, 30);
  if (!n) return toast('Donne un nom à cet aliment.');
  if (k == null || k < 0 || k > 5000) return toast('Indique les calories, en kcal.');
  if (!s.id && mesAliments().length >= MAX_MES && !mesAliments().some(x => plat(x.n) === plat(n))) return toast('Ta liste est pleine (' + MAX_MES + ' aliments) : supprimes-en un d’abord.');
  const it = { n, k: Math.round(k), p: clamp(num(f.p.value) || 0, 0, 500), g: clamp(num(f.g.value) || 0, 0, 1000), l: clamp(num(f.l.value) || 0, 0, 500) }; if (u) it.u = u;
  if (!mutate('foods', fo => {
    const l = fo.list || [], i = s.id ? l.findIndex(x => x.id === s.id) : -1;
    if (i >= 0) { l[i] = Object.assign({ id: s.id }, it); fo.list = l; }
    else fo.list = [Object.assign({ id: newId() }, it)].concat(l.filter(x => plat(x.n) !== plat(n)));            // même nom : la nouvelle fiche remplace l'ancienne
  })) return;
  toast(s.id ? 'Aliment modifié' : 'Ajouté à tes aliments'); apresAliment(s, n);
};
ACTIONS['aliment-del'] = () => { const s = SHEET; if (!s.id || !mutate('foods', fo => { fo.list = (fo.list || []).filter(x => x.id !== s.id); })) return; toast('Aliment supprimé'); apresAliment(s, ''); };

/* Estimation par photo ou par description : Claude propose, la personne valide ligne par ligne. */
CHANGES['ajout-photo'] = async el => {
  const file = el.files && el.files[0]; el.value = ''; if (!file || !SHEET || SHEET.name !== 'ajout') return;
  const sh = SHEET; let img;
  try { img = await reduire(file, 1280); } catch (e) { if (SHEET === sh) { sh.etape = 'ia'; sh.msg = 'Cette image n’est pas lisible. Essaie une autre photo.'; renderSheet(); } return; }
  if (SHEET !== sh) return;
  if (sh.url) { try { URL.revokeObjectURL(sh.url); } catch (e) { /* rien */ } }
  sh.img = img; sh.url = URL.createObjectURL(img); sh.etape = 'ia'; sh.msg = ''; renderSheet();
};
const PROMPT_REPAS = 'Tu estimes les valeurs nutritionnelles d’un repas pour un journal alimentaire. '
  + 'S’il y a une photo, identifie chaque aliment ou plat visible et estime la quantité servie d’après la taille de l’assiette, des couverts et des contenants. Si la photo montre une étiquette nutritionnelle ou un emballage, relève les valeurs imprimées et applique-les à la quantité indiquée. '
  + 'Si la personne ajoute une description, elle prime sur ce que tu crois voir. Donne une estimation réaliste, ni basse ni haute, en comptant l’huile, le beurre, les sauces et les boissons sucrées visibles ou probables. Pour une quantité non précisée, prends une portion courante. '
  + 'Réponds avec un seul objet JSON, sans texte autour : {"plats":[{"nom":"libellé court en français","portion":"quantité estimée, par exemple 1 assiette (300 g)","kcal":nombre,"p":protéines en g,"g":glucides en g,"l":lipides en g}],"confiance":"haute, moyenne ou faible","remarque":"ce qui rend l’estimation incertaine, en une courte phrase, ou une chaîne vide"}. Huit plats au plus. Si rien ne correspond à de la nourriture, renvoie une liste "plats" vide et explique-le dans "remarque".';
FORMS['ajout-ia'] = async f => {
  const desc = f.desc.value.trim().slice(0, 600), sh = SHEET;
  if (!aiOk() || sh.busy) return;
  if (!desc && !sh.img) return toast('Ajoute une photo ou décris ton repas.');
  sh.desc = desc; sh.busy = true; sh.msg = ''; sh.ctl = new AbortController(); renderSheet();
  try {
    const r = await aiJson(PROMPT_REPAS + (desc ? '\n\nDescription de la personne : « ' + desc + ' »' : ''), { images: sh.img ? [sh.img] : null, signal: sh.ctl.signal });
    if (SHEET !== sh) return;
    const res = (r && Array.isArray(r.plats) ? r.plats : []).slice(0, 8).map(x => { const k = num(x && x.kcal); return k != null && k > 0 && k <= 5000 ? { n: String((x && x.nom) || 'Plat').slice(0, 60), portion: String((x && x.portion) || '').slice(0, 60), k: Math.round(k), k0: Math.round(k), p: clamp(num(x.p) || 0, 0, 400), g: clamp(num(x.g) || 0, 0, 800), l: clamp(num(x.l) || 0, 0, 400), f: 1, on: true } : null; }).filter(Boolean);
    sh.busy = false;
    if (!res.length) sh.msg = (r && r.remarque ? String(r.remarque).slice(0, 200) + ' ' : '') + 'Aucun aliment reconnu. Reprends la photo de plus près, ou note les calories toi-même.';
    else { sh.res = res; sh.conf = ['haute', 'moyenne', 'faible'].includes(r.confiance) ? r.confiance : 'moyenne'; sh.rem = String(r.remarque || '').slice(0, 200); sh.etape = 'est'; }
  } catch (e) { if (SHEET !== sh) return; sh.busy = false; sh.msg = aiErr(e) || 'Estimation interrompue.'; }
  renderSheet();
};
/* Corriger les calories d'une ligne garde ses proportions de protéines, glucides et lipides. */
INPUTS['est-k'] = el => { const x = SHEET.res[+el.dataset.n], k = num(el.value); if (!x) return; x.k = k != null && k >= 0 ? Math.min(Math.round(k), 5000) : 0; x.f = x.k0 ? x.k / x.k0 : 1; $('#est-total').textContent = totalEstTxt(SHEET.res); };
CHANGES['est-on'] = el => { const x = SHEET.res[+el.dataset.n]; if (!x) return; x.on = el.checked; $('#est-total').textContent = totalEstTxt(SHEET.res); };
ACTIONS['est-ok'] = () => {
  const a = SHEET.res.filter(x => x.on && x.k > 0).map(x => ({ n: x.n + (x.portion ? ', ' + x.portion : ''), k: x.k, p: +(x.p * x.f).toFixed(1), g: +(x.g * x.f).toFixed(1), l: +(x.l * x.f).toFixed(1), est: 1 }));
  if (!a.length) return toast('Garde au moins une ligne, avec ses calories.');
  ajouterAuJournal(a, a.length > 1 ? a.length + ' éléments ajoutés au journal' : 'Ajouté au journal');
};

/* ---------- Menus de la semaine ---------- */
function vMenus() {
  const j = UI.menuJour || jourKey(TODAY), day = buildDay(S.plan, j, 'repos', TG.repos), auj = jourKey(TODAY);
  const veille = idsDuJour(S.plan, JOURS[(JOURS.indexOf(j) + 6) % 7], 'repos').din;
  let h = '<div class="week" role="group" aria-label="Jour de la semaine">' + JOURS.map(x => '<button data-a="menu-jour" data-j="' + x + '" aria-pressed="' + (x === j) + '"' + (x === auj ? ' class="auj"' : '') + ' aria-label="' + JOURS_L[x] + (x === auj ? ', aujourd’hui' : '') + '">' + JOURS_L[x].slice(0, 3) + '</button>').join('') + '</div>';
  h += '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>' + JOURS_L[j] + '</h2></div>';
  h += '<p class="sub num">' + nf(Math.round(day.tot.k)) + ' kcal prévues pour une cible de ' + nf(day.cible) + '. Protéines ' + nf(Math.round(day.tot.p)) + ' g, glucides ' + nf(Math.round(day.tot.g)) + ' g, lipides ' + nf(Math.round(day.tot.l)) + ' g.</p><div class="rows" style="margin-top:6px">';
  for (const s of SLOTS) {
    const sl = day.slots[s];
    h += '<div class="row"><button class="plan-n" data-a="recette" data-j="' + j + '" data-s="' + s + '"><span class="sub">' + SLOTS_L[s] + (s === 'dej' && sl.id === veille ? ', reste de la veille' : '') + '</span><span class="row-t">' + esc(sl.meal.n) + '</span><span class="sub num">' + nf(Math.round(sl.tot.k)) + ' kcal, ' + nf(Math.round(sl.tot.p)) + ' g de protéines, ' + sl.meal.t + ' min' + (versionTexte(sl.sans, sl.tous) ? ', ' + esc(versionTexte(sl.sans, sl.tous)) : '') + '</span></button><button class="ibtn" data-a="swap" data-j="' + j + '" data-s="' + s + '" aria-label="Remplacer ce repas">' + ic('arrow-left-right') + '</button></div>';
  }
  h += '</div></section><div class="acts"><button class="btn line" data-a="sem-nouvelle">Tirer une nouvelle semaine</button>' + (S.plan && S.plan.sem ? '<button class="btn quiet" data-a="sem-type">Revenir à la semaine type</button>' : '') + '</div>';
  return h + '<p class="hint" style="margin-top:14px;max-width:62ch">Les féculents s’ajustent tout seuls à ta cible du jour, par crans simples : un quart de verre, une tranche, une demi-pomme de terre. Un verre, c’est un verre de cuisine de 20 cl.</p>';
}
ACTIONS['menu-jour'] = el => { UI.menuJour = el.dataset.j; render(); };
ACTIONS['sem-nouvelle'] = () => { if (mutate('plan', p => { p.sem = nouvelleSemaine(); })) toast('Nouvelle semaine de menus'); };
ACTIONS['sem-type'] = () => { if (mutate('plan', p => { delete p.sem; })) toast('Semaine type rétablie'); };

ACTIONS.recette = el => openSheet('recette', { j: el.dataset.j, s: el.dataset.s, d: el.dataset.d || null });
function creneauFeuille(s) { const day = s.d ? planJour(s.d) : buildDay(S.plan, s.j, 'repos', TG.repos); return day.slots[s.s]; }
const memesAliments = (a, b) => a.length === b.length && a.every(f => b.includes(f));
SHEETS.recette = s => {
  const sl = creneauFeuille(s), m = sl.meal, pareil = memesAliments(sl.sans, sl.hab) && JSON.stringify(sl.plus) === JSON.stringify(sl.habPlus); let np = 0;
  let h = '<p class="sub" style="padding-top:8px">' + SLOTS_L[s.s] + ' du ' + JOURS_L[s.j].toLowerCase() + ', ' + m.t + ' min</p><div class="tags">' + m.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join('') + '</div>' + facts(sl.tot);
  h += '<h3 style="margin-top:16px">Pour une personne</h3><div class="rows">' + sl.tous.map(i => (i.plus ? ligneIng('ing-plus', 'p' + (np++), nomIng(i), true, qteIng(i), 'ajouté')
    : ligneIng('ing', i.f, F[i.f].n, !i.off, i.q > 0 ? qtyText(i.f, i.q) : 'laissé de côté', i.lv && !i.off && Math.abs(i.q - i.base) > 1 ? (sl.aj ? 'adapté à ta journée' : 'ajusté à ta cible') : ''))).join('') + '</div>' + boutonPlus('ing-ajout');
  h += '<p class="hint" style="margin-top:8px">Décoche ce que tu ne manges pas, ajoute ce que tu mets en plus : les calories et les protéines se recalculent.</p>';
  if (s.d && !pareil) h += '<p class="hint">Vaut pour ce repas seulement. <button class="link" data-a="ing-tjs" style="padding:0">' + (sl.sans.length || sl.plus.length ? 'Toujours préparer ce plat comme ça' : 'Revenir pour de bon à la recette d’origine') + '</button></p>';
  else if (sl.hab.length || sl.habPlus.length) h += '<p class="hint">C’est ta version de ce plat : elle vaut chaque fois qu’il revient dans tes menus, et la liste de courses suit.</p>';
  if (m.st.length) h += '<p class="hint" style="margin-top:8px">Du placard : ' + esc(m.st.join(', ')) + '.</p>';
  h += '<h3 style="margin-top:18px">Préparation</h3><ol class="steps">' + m.steps.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>';
  if (m.tip) h += '<p class="hint" style="margin-top:12px;max-width:62ch">' + esc(m.tip) + '</p>';
  return { t: m.n, h, f: '<button class="btn line" data-a="swap" data-j="' + s.j + '" data-s="' + s.s + '">Remplacer</button>' + (s.d ? '<button class="btn" data-a="mange" data-d="' + s.d + '" data-s="' + s.s + '">Mangé</button>' : '<button class="btn" data-a="close">Fermer</button>') };
};
/* Retirer, remettre ou ajouter un ingrédient. Depuis le journal ou l'accueil : pour ce repas de ce jour. Depuis les menus : pour ce plat, chaque fois qu'il revient. */
const sansPlan = (p, id, set) => { p.sans = Object.assign({}, p.sans); if (set.length) p.sans[id] = set; else delete p.sans[id]; if (!Object.keys(p.sans).length) delete p.sans; };
const plusPlan = (p, id, plus) => { p.plus = Object.assign({}, p.plus); if (plus.length) p.plus[id] = plus; else delete p.plus[id]; if (!Object.keys(p.plus).length) delete p.plus; };
function ecrireVersion(s, sl, sans, plus) {
  const pareil = memesAliments(sans, sl.hab) && JSON.stringify(plus) === JSON.stringify(sl.habPlus);
  if (s.d) return mutate('days/' + s.d, day => { if (pareil) sansJourOte(day, s.s); else { day.sans = Object.assign({}, day.sans); day.sans[s.s] = Object.assign({ id: sl.id, f: sans }, plus.length ? { plus } : {}); } });
  return mutate('plan', p => { sansPlan(p, sl.id, sans); plusPlan(p, sl.id, plus); });
}
const sansJourOte = (day, s) => { if (!day.sans) return; day.sans = Object.assign({}, day.sans); delete day.sans[s]; if (!Object.keys(day.sans).length) delete day.sans; };
CHANGES.ing = el => {
  const s = SHEET; if (!s || s.name !== 'recette') return;
  const sl = creneauFeuille(s), f = el.dataset.f, garde = sl.sans.filter(v => v !== f).concat(el.checked ? [] : [f]), set = sl.tous.filter(i => !i.plus).map(i => i.f).filter(v => garde.includes(v));
  if (set.length >= sl.tous.filter(i => !i.plus).length) { el.checked = true; return toast('Garde au moins un ingrédient de la recette. Pour un autre repas, touche « Remplacer ».'); }
  ecrireVersion(s, sl, set, sl.plus); renderSheet();
};
CHANGES['ing-plus'] = el => {                                // décocher un ajout le retire du plat
  const s = SHEET; if (!s || s.name !== 'recette') return;
  const sl = creneauFeuille(s), n = +String(el.dataset.f).slice(1);
  ecrireVersion(s, sl, sl.sans, sl.plus.filter((_, k) => k !== n)); renderSheet();
};
ACTIONS['ing-ajout'] = () => {
  const s = SHEET, sl = creneauFeuille(s);
  if (sl.plus.length >= MAX_PLUS) return toast('Huit ajouts au plus par plat.');
  openSheet('ajout', { d: s.d, s: s.s, etape: 'liste', q: '', dest: { vue: 'recette', j: s.j, s: s.s, d: s.d || null } });
};
ACTIONS['ing-tjs'] = () => {
  const s = SHEET; if (!s || !s.d) return;
  const sl = creneauFeuille(s), set = sl.sans.slice(), plus = sl.plus.slice(), texte = versionTexte(set, sl.tous);
  if (!mutate('plan', p => { sansPlan(p, sl.id, set); plusPlan(p, sl.id, plus); })) return;
  mutate('days/' + s.d, day => sansJourOte(day, s.s));
  toast(texte ? 'Ce plat sera toujours préparé ' + texte : 'Recette d’origine rétablie');
  renderSheet();
};
ACTIONS.swap = el => openSheet('swap', { j: el.dataset.j, s: el.dataset.s, d: (SHEET && SHEET.d) || null });
SHEETS.swap = s => {
  const cur = idsDuJour(S.plan, s.j)[s.s];
  /* Ce que chaque plat pèserait ce jour-là, portions ajustées à sa cible : le chiffre affiché est celui qu'elle aura dans son menu. */
  const totSi = id => { const p = Object.assign({}, S.plan, { sem: Object.assign({}, S.plan && S.plan.sem) }); p.sem[s.j] = Object.assign({}, p.sem[s.j], { [s.s]: id }); return buildDay(p, s.j, 'repos', TG.repos).slots[s.s].tot; };
  return { t: 'Autres idées de ' + SLOTS_L[s.s].toLowerCase(), h: '<p class="sub" style="padding:8px 0">Pour le ' + JOURS_L[s.j].toLowerCase() + ', chaque semaine. Du plus proche au plus éloigné en énergie et en protéines.</p>'
    + alternatives(s.s, cur).map(a => { const t = totSi(a.m.id); return '<button class="opt" data-a="swap-set" data-id="' + a.m.id + '" aria-pressed="' + (a.m.id === cur) + '"><span class="row-m"><span class="row-t">' + esc(a.m.n) + '</span><span class="sub num">' + nf(Math.round(t.k)) + ' kcal, ' + nf(Math.round(t.p)) + ' g de protéines, ' + a.m.t + ' min</span></span></button>'; }).join('') };
};
ACTIONS['swap-set'] = el => {
  const j = SHEET.j, cle = SHEET.s, id = el.dataset.id;
  closeSheet(true);
  if (mutate('plan', p => { p.sem = p.sem || {}; p.sem[j] = Object.assign({}, p.sem[j]); p.sem[j][cle] = id; })) toast('Menu du ' + JOURS_L[j].toLowerCase() + ' mis à jour');
};

/* ---------- Liste de courses ---------- */
function vCourses() {
  const shop = (S.plan && S.plan.shop) || {}, ck = shop.ck || {}, extra = shop.extra || [], fam = Math.max(1, S.profile.famille || 1);
  const ray = courses(S.plan, S.profile, TG);
  const total = ray.reduce((a, r) => a + r.items.length, 0) + extra.length, fait = ray.reduce((a, r) => a + r.items.filter(i => ck[i.id]).length, 0) + extra.filter(e => e.ck).length;
  let h = '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Courses de la semaine</h2><span class="sub num">' + fait + ' sur ' + total + '</span></div>';
  h += '<div class="kv" style="align-items:center"><span>Dîners cuisinés pour</span><span class="step"><button class="ibtn" data-a="fam" data-n="-1" aria-label="Une personne de moins">' + ic('minus') + '</button><b class="num">' + fam + '</b><button class="ibtn" data-a="fam" data-n="1" aria-label="Une personne de plus">' + ic('plus') + '</button></span></div>';
  h += '<p class="hint" style="max-width:62ch">Calculée d’après tes menus : tes portions pour sept jours, et les dîners multipliés par le nombre de personnes à table.</p></section>';
  for (const r of ray) h += '<section class="sec"><div class="sec-h"><h2>' + r.nom + '</h2></div><div class="rows">' + r.items.map(i => '<label class="check barre"><input type="checkbox" id="ck-' + esc(i.id.replace(/[^a-z0-9]/gi, '-')) + '" data-c="course" data-id="' + esc(i.id) + '"' + (ck[i.id] ? ' checked' : '') + '><span>' + esc(i.n) + '</span><em class="num">' + esc(i.q) + '</em></label>').join('') + '</div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Autres articles</h2></div><div class="rows">' + extra.map(e => '<label class="check barre"><input type="checkbox" id="cx-' + esc(e.id) + '" data-c="course-x" data-id="' + esc(e.id) + '"' + (e.ck ? ' checked' : '') + '><span>' + esc(e.n) + '</span><button class="ibtn" data-a="course-del" data-id="' + esc(e.id) + '" aria-label="Retirer ' + esc(e.n) + '">' + ic('x') + '</button></label>').join('')
    + '</div><form data-f="course-add" class="ask"><input class="in" name="n" id="course-n" placeholder="Ajouter un article" aria-label="Ajouter un article" autocomplete="off"><button class="btn">Ajouter</button></form></section>';
  return h + '<div class="acts"><button class="btn line" data-a="course-copie">Copier la liste</button><button class="btn quiet" data-a="course-raz">Tout décocher</button></div>';
}
ACTIONS.fam = el => mutate('profile', p => { p.famille = clamp((p.famille || 1) + +el.dataset.n, 1, 10); });
CHANGES.course = el => mutate('plan', p => { p.shop = p.shop || {}; p.shop.ck = Object.assign({}, p.shop.ck); if (el.checked) p.shop.ck[el.dataset.id] = true; else delete p.shop.ck[el.dataset.id]; }, { wait: true });
CHANGES['course-x'] = el => mutate('plan', p => { const e = ((p.shop || {}).extra || []).find(x => x.id === el.dataset.id); if (e) e.ck = el.checked; }, { wait: true });
ACTIONS['course-del'] = (el, ev) => { ev.preventDefault(); mutate('plan', p => { p.shop.extra = (p.shop.extra || []).filter(x => x.id !== el.dataset.id); }); };
FORMS['course-add'] = f => { const n = f.n.value.trim().slice(0, 60); if (!n) return; f.n.value = ''; f.n.blur(); mutate('plan', p => { p.shop = p.shop || {}; (p.shop.extra = p.shop.extra || []).push({ id: newId(), n, ck: false }); }); };
ACTIONS['course-raz'] = () => { if (mutate('plan', p => { p.shop = p.shop || {}; p.shop.ck = {}; (p.shop.extra || []).forEach(e => { e.ck = false; }); })) toast('Liste remise à zéro'); };
ACTIONS['course-copie'] = async () => {
  const shop = (S.plan && S.plan.shop) || {}, ck = shop.ck || {}, lignes = ['Courses, semaine du ' + fmtJ(mondayOf(TODAY))];
  for (const r of courses(S.plan, S.profile, TG)) { const it = r.items.filter(i => !ck[i.id]); if (!it.length) continue; lignes.push('', r.nom); for (const i of it) lignes.push('- ' + i.n + (i.q ? ' : ' + i.q : '')); }
  const ex = (shop.extra || []).filter(e => !e.ck); if (ex.length) { lignes.push('', 'Autres articles'); for (const e of ex) lignes.push('- ' + e.n); }
  const txt = lignes.join('\n');
  try { await navigator.clipboard.writeText(txt); toast('Liste copiée'); } catch (e) { openSheet('texte', { t: 'Liste de courses', txt }); }
};
SHEETS.texte = s => ({ t: s.t, h: '<p class="hint" style="padding:8px 0">La copie automatique n’est pas permise ici. Sélectionne le texte et copie-le.</p><textarea class="in" style="min-height:50vh" readonly>' + esc(s.txt) + '</textarea>' });
