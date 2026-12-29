// Essais du moteur (aliments, menus, cibles, tournée, tâches, disques). Profils inventés pour l'essai : rien de personnel ici.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const lire = f => fs.readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const code = lire('aliments.js').replace(/\nif \(typeof module[^\n]*\n?$/, '\n') + lire('core.js') + lire('scene.js')
  + '\n;({ F, MEALS, MEAL, SEMAINE, JOURS, SLOTS, RAYONS, buildDay, nouvelleSemaine, courses, computeTargets, cibleJour, macrosRepas, qtyText, addDays, mondayOf, isoOf,'
  + ' SALLES, ptsSemaine, semaineTour, tourEtat, serieCrea, GARDE, depenses, tenue, aMoi, rangerTaches, tacheFaite, quandTache, disques, ETAPES, chansonFinie, serieEau, RYTHMES, resteDuJour, etatRepas, heuresDe })';
const ctx = vm.createContext({ console, nb: (x, lo, hi) => (typeof x === 'number' && x >= lo && x <= hi ? x : null) });
const M = vm.runInContext(code, ctx);
let n = 0; const ok = (nom, f) => { f(); n++; console.log('ok', nom); };

ok('aliments et recettes cohérents', () => {
  assert.ok(!M.F.whey, 'la whey a disparu');
  for (const id of ['saumon', 'cabillaud', 'thon']) assert.ok(M.F[id], id);
  for (const m of M.MEALS) {
    assert.ok(!/whey|séance/i.test(JSON.stringify(m)), 'ni whey ni séance dans ' + m.id);
    for (const i of m.ing) { assert.ok(M.F[i[0]], m.id + ' : aliment inconnu ' + i[0]); assert.ok(M.qtyText(i[0], i[1]), m.id + ' ' + i[0]); }
    assert.ok(m.s.every(s => M.SLOTS.includes(s)), m.id + ' : créneau inconnu');
  }
  for (const j of M.JOURS) for (const s of M.SLOTS) { const id = M.SEMAINE[j][s]; assert.ok(M.MEAL[id] && M.MEAL[id].s.includes(s), j + ' ' + s + ' ' + id); }
  assert.equal(M.MEALS.filter(m => m.tags.includes('poisson')).length, 6);
  assert.equal(M.JOURS.filter(j => M.MEAL[M.SEMAINE[j].din].tags.includes('poisson')).length, 2);
});

ok('nouvelle semaine : deux soirs de poisson, jamais de suite', () => {
  let g = 7; const rnd = () => { g = (g * 16807) % 2147483647; return g / 2147483647; };
  for (let k = 0; k < 300; k++) {
    const sem = M.nouvelleSemaine(rnd), soirs = M.JOURS.map(j => M.MEAL[sem[j].din].tags.includes('poisson'));
    assert.equal(soirs.filter(Boolean).length, 2);
    assert.ok(!soirs.some((x, i) => x && soirs[i + 1]));
    for (const j of M.JOURS) for (const s of M.SLOTS) assert.ok(M.MEAL[sem[j][s]], j + s);
  }
});

const auj = '2026-12-29';
const corps = kg => ({ v: 1, m: { '2026-12-01': { p: kg } }, b: {} });
ok('cibles : trois choix', () => {
  const base = { sexe: 'f', naissance: 1985, taille: 165, activite: 'debout', eau: 2000 };
  const perd = M.computeTargets({ ...base, but: 'perdre', rythme: 'doux' }, corps(80), auj);
  const stab = M.computeTargets({ ...base, but: 'stable', rythme: 'progressif' }, corps(80), auj);
  const rien = M.computeTargets({ but: 'aucun' }, { v: 1, m: {}, b: {} }, auj);
  assert.ok(perd.repos < stab.repos && perd.def > 0 && stab.def === 0);
  assert.ok(perd.repos >= perd.bmrM, 'jamais sous le métabolisme de base');
  assert.ok(perd.deficit <= perd.tdee * 0.25 + 10, 'jamais plus de 25 % de déficit');
  assert.equal(rien.repos, 2000); assert.ok(rien.repere);
  assert.equal(M.computeTargets({ but: 'perdre' }, { v: 1, m: {}, b: {} }, auj), null);
  // IMC bas : pas de déficit, quel que soit le choix
  assert.equal(M.computeTargets({ ...base, but: 'perdre', rythme: 'progressif' }, corps(52), auj).def, 0);
  // une date trop proche est plafonnée
  const vite = M.computeTargets({ ...base, but: 'perdre', rythme: 'date', obj: { poids: 60, date: '2027-02-01', de: { d: '2026-12-01', v: 80 } } }, corps(80), auj);
  assert.ok(vite.plan.limite && vite.deficit <= vite.tdee * 0.25 + 10 && vite.repos >= vite.bmrM);
  for (const T of [perd, stab, rien]) { const c = M.cibleJour(T); assert.ok(Math.abs(c.p * 4 + c.g * 4 + c.l * 9 - c.k) < 30, 'macros = énergie'); }
  console.log('   exemple 80 kg, 165 cm : stable', stab.repos, 'kcal ; perte douce', perd.repos, 'kcal, protéines', perd.prot, 'g, lipides', perd.lip, 'g');
});

ok('menus du jour proches de la cible', () => {
  const lignes = [];
  for (const cible of [1400, 1600, 1800, 2000, 2200]) {
    const ecarts = M.JOURS.map(j => Math.round(M.buildDay(null, j, 'repos', cible).tot.k - cible));
    lignes.push(cible + ' : ' + ecarts.join(' '));
    assert.ok(Math.max(...ecarts.map(Math.abs)) <= (cible >= 1600 ? 60 : 170), 'écart trop grand à ' + cible + ' : ' + ecarts);
  }
  console.log('   écart en kcal par jour (lun à dim)\n   ' + lignes.join('\n   '));
});

ok('courses : rayon poissonnerie', () => {
  const r = M.courses(null, { famille: 1 }, { repos: 1800, sport: 1800 });
  assert.ok(r.find(x => x.id === 'po' && x.items.length === 2), 'saumon et cabillaud en poissonnerie');
  assert.ok(!r.find(x => x.id === 'co'));
});

const jour = (repas, o) => Object.assign({ meals: Object.fromEntries(Array.from({ length: repas }, (_, i) => [M.SLOTS[i], [{ id: 'x', k: 300 }]])) }, o || {});
ok('applaudissements : 100 au plus par semaine, sans la balance', () => {
  assert.equal(M.ptsSemaine([7, 7, 7, 2, 1]), 100);
  assert.equal(M.ptsSemaine([9, 9, 9, 5, 1]), 100);
  const lundi = M.mondayOf(auj), S = { profile: { but: 'perdre', eau: 2000 }, days: {}, body: { m: {} }, rang: null, scene: null };
  for (let i = 0; i < 7; i++) S.days[M.addDays(lundi, i)] = jour(3, { tf: 1, eau: 2000, sc: i < 2 ? 1 : 0 });
  S.body.m[lundi] = { p: 80 };
  assert.deepEqual(Array.from(M.semaineTour(lundi, S, 2000)), [7, 7, 7, 2, 1]);
  // le poids noté ne change rien : seule compte la pesée faite
  S.body.m[lundi] = { p: 95 }; assert.equal(M.ptsSemaine(M.semaineTour(lundi, S, 2000)), 100);
  delete S.body.m[lundi]; assert.equal(M.ptsSemaine(M.semaineTour(lundi, S, 2000)), 90);
  // sans suivi du poids : les 10 derniers viennent de cinq jours notés
  S.profile.but = 'aucun'; assert.equal(M.ptsSemaine(M.semaineTour(lundi, S, 2000)), 100);
  // un seul repas noté ne compte pas, un écart noté compte comme un repas
  S.days[lundi] = jour(1); assert.equal(M.semaineTour(lundi, S, 2000)[0], 6);
});

ok('tournée : salles, étoiles, dépenses', () => {
  const S = { profile: { but: 'aucun', eau: 2000 }, days: {}, body: { m: {} }, rang: { w: {} }, scene: { a: { 'haut:mauve': 60 }, p: { haut: 'mauve', bas: 'or' } } };
  let l = M.addDays(M.mondayOf(auj), -7 * 30);
  for (let k = 0; k < 20; k++) { S.rang.w[l] = [7, 7, 7, 2, 1]; l = M.addDays(l, 7); }          // 20 semaines pleines, dans le registre
  const t = M.tourEtat(S, auj);
  assert.equal(t.total, 2000); assert.equal(t.salle, 'arene'); assert.equal(t.suivant.manque, 600);
  assert.equal(t.etoiles, 1940); assert.equal(t.depense, 60);
  assert.deepEqual({ ...M.tenue(S.scene) }, { haut: 'mauve', bas: 'bleu', pieds: 'noires' });          // le bas doré n'est pas à elle : tenue d'origine
  const vide = M.tourEtat({ profile: {}, days: {}, body: null, rang: null, scene: null }, auj);
  assert.equal(vide.total, 0); assert.equal(vide.salle, 'cave'); assert.equal(vide.suivant.id, 'cafe');
  l = M.addDays(M.mondayOf(auj), -7 * 45); for (let k = 0; k < 10; k++) { S.rang.w[l] = [7, 7, 7, 2, 1]; l = M.addDays(l, 7); }          // dix semaines plus anciennes
  const v = M.tourEtat(S, auj); assert.equal(v.salle, 'vegas'); assert.equal(v.suivant, null); assert.equal(v.bis, 1);
  const prix = Object.values(M.GARDE).flat().reduce((a, x) => a + x[3], 0), pieces = Object.values(M.GARDE).flat().length;
  console.log('   garde-robe :', pieces, 'pièces,', prix, 'étoiles en tout, soit', Math.ceil(prix / 100), 'semaines au mieux');
  assert.ok(pieces === 30 && prix > 5200);
  assert.equal(M.serieCrea(S.rang.w, auj).record, 20);
});

ok('tâches : rangement et répétitions', () => {
  const lundi = M.mondayOf(auj), hier = M.addDays(auj, -1), demain = M.addDays(auj, 1);
  const L = [
    { id: 'a', t: 'Répétition', q: 'jour', d: auj }, { id: 'b', t: 'En retard', q: 'jour', d: hier }, { id: 'c', t: 'Demain', q: 'jour', d: demain },
    { id: 'd', t: 'Semaine', q: 'sem', d: lundi }, { id: 'e', t: 'Un jour', q: 'libre' }, { id: 'f', t: 'Vocalises', rep: 'j', f: hier },
    { id: 'g', t: 'Faite hier', q: 'jour', d: hier, f: hier }, { id: 'h', t: 'Faite auj', q: 'jour', d: auj, f: auj }, { id: 'i', t: 'Hebdo', rep: 's', f: lundi },
    { id: 'j', t: 'Dans un mois', q: 'jour', d: M.addDays(auj, 30) },
  ];
  const r = M.rangerTaches(L, auj), ids = a => a.map(x => x.id).join('');
  assert.equal(ids(r.auj), 'bafh'); assert.equal(ids(r.sem), 'dc' + 'i'); assert.equal(ids(r.tard), 'je'); assert.equal(ids(r.faites), 'g');
  assert.equal(M.tacheFaite(L[5], auj), false); assert.equal(M.tacheFaite(L[8], auj), lundi <= auj);
  assert.equal(M.quandTache(L[2], auj), 'demain');
});

ok('disques : gagnés une fois pour toutes, le poids en parts du chemin', () => {
  const S = { profile: { but: 'perdre', obj: { poids: 70 }, depart: '2026-10-01' }, body: { m: { '2026-10-01': { p: 80 }, '2026-11-01': { p: 77 }, '2026-12-20': { p: 76 } } }, days: {}, chansons: { l: [{ e: [1, 1, 1, 1, 1] }, { e: [1, 0, 0, 0, 0] }] }, scene: { d: {} }, rang: { w: {} } };
  const d = M.disques(S, auj, M.tourEtat(S, auj)), par = Object.fromEntries(d.map(x => [x.id, x]));
  assert.ok(par.p25.ok && !par.p50.ok && par.titre.ok && !par.album.ok && !par.premiere.ok);
  assert.ok(par.p25.nouveau);
  S.scene.d.p25 = auj; S.profile.but = 'stable';
  assert.ok(M.disques(S, auj, M.tourEtat(S, auj)).find(x => x.id === 'p25').gagne, 'un disque gagné reste');
  assert.ok(!M.disques({ profile: { but: 'aucun' }, days: {}, rang: null, scene: null }, auj, null).some(x => /^p\d/.test(x.id)), 'pas de disque de poids sans objectif');
});
console.log(n + ' essais réussis');
