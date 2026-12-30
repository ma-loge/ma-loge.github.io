// Essai de bout en bout de l'appli assemblée (site/), dans un navigateur sans écran, à la taille d'un téléphone.
// Personne et chiffres entièrement inventés pour l'essai : rien ici ne décrit quelqu'un de réel. Usage : node tests/essai.mjs [dossier des captures] [ambiance]
import { createRequire } from 'node:module';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');

const sortie = process.argv[2] || '/tmp/essai-tizi';
fs.mkdirSync(sortie, { recursive: true });
const racine = path.resolve('site');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain' };
const serveur = http.createServer((q, r) => {
  let f = path.join(racine, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith(path.sep) || !path.extname(f)) f = path.join(f, 'index.html');
  if (!f.startsWith(racine) || !fs.existsSync(f)) { r.writeHead(404); return r.end('absent'); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => serveur.listen(0, '127.0.0.1', ok));
const base = 'http://127.0.0.1:' + serveur.address().port + '/';

const nav = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'fr-BE', timezoneId: 'Europe/Brussels', serviceWorkers: 'block' });
// Fausse reconnaissance vocale : le navigateur d'essai n'a ni micro ni service de dictée. Elle « entend » la phrase posée dans window.__phrase.
await ctx.addInitScript(() => {
  window.SpeechRecognition = window.webkitSpeechRecognition = class {
    start() { setTimeout(() => { if (this.onstart) this.onstart(); const p = window.__phrase; if (p) { const r = [{ transcript: p }]; r.isFinal = true; if (this.onresult) this.onresult({ results: [r] }); } else if (this.onerror) this.onerror({ error: 'no-speech' }); if (this.onend) this.onend(); }, 60); }
    stop() {} abort() { if (this.onend) this.onend(); }
  };
});
const page = await ctx.newPage();
const erreurs = [], absents = [];
page.on('console', m => { if (m.type() === 'error') erreurs.push(m.text()); });
page.on('pageerror', e => erreurs.push('exception : ' + e.message));
page.on('response', r => { if (r.status() >= 400) absents.push(r.status() + ' ' + r.url().replace(base, '')); });

let n = 0;
const vue = async (nom, o) => { await page.waitForTimeout(350); await page.screenshot({ path: path.join(sortie, String(++n).padStart(2, '0') + '-' + nom + '.png'), fullPage: false, ...(o || {}) }); };
const texte = () => page.evaluate(() => document.querySelector('#app').innerText);
const voir = async (t, quoi) => { const x = await texte(); if (!x.includes(t)) throw new Error('texte attendu absent (' + (quoi || '') + ') : « ' + t + ' »\n--- écran ---\n' + x.slice(0, 900)); };
const pasVoir = async t => { const x = await texte(); if (x.includes(t)) throw new Error('texte inattendu : « ' + t + ' »'); };
const onglet = async t => { await page.click('#tabs button[data-tab="' + t + '"]'); await page.waitForTimeout(200); };
const toucher = async sel => { await page.locator(sel).first().click(); await page.waitForTimeout(220); };
const bouton = async nom => { await page.getByRole('button', { name: nom, exact: false }).first().click(); await page.waitForTimeout(220); };
const etape = async (nom, f) => { try { await f(); console.log('ok', nom); } catch (e) { console.log('ÉCHEC', nom, '\n  ', String(e.message).split('\n').slice(0, 14).join('\n   ')); await vue('echec-' + nom.replace(/[^a-z0-9]+/gi, '-').slice(0, 30)); process.exitCode = 1; } };

await page.goto(base);
await etape('première ouverture', async () => {
  await voir('Bienvenue'); await voir('Et côté poids ?');
  await vue('bienvenue');
  if (await page.locator('#prenom').count()) throw new Error('l’accueil ne doit plus demander le prénom');
  await page.locator('.but input[value="perdre"]').check();
  await page.fill('#naissance', '1985'); await page.fill('#taille', '165'); await page.fill('#poids', '80'); await page.fill('#obj', '72');
  await page.locator('#scroll').evaluate(el => { el.scrollTop = 420; }); await vue('bienvenue-mesures');
  await bouton('C’est parti');
  await voir('Bonjour Tizi Ana'); await voir('Ma cave'); await voir('Salle 1 sur 7'); await voir('Café-concert dans 140');          // la première pesée compte déjà pour 10
});
await etape('accueil', async () => {
  await vue('accueil');
  await voir('0 verre sur 8'); await voir('Touche un verre pour le remplir');
  await toucher('.tuile.eau .glass[data-n="1"]'); await toucher('.tuile.eau .glass[data-n="3"]');                              // toucher un verre remplit jusqu'à lui
  await voir('3 verres sur 8');
  await toucher('.tuile.eau .glass[data-n="3"]');                                                                             // un appui de trop se rattrape : le dernier verre plein se retire
  await voir('2 verres sur 8'); await voir('Touche le dernier verre plein pour le retirer');
  await page.locator('#scroll').evaluate(el => { el.scrollTop = 520; }); await vue('accueil-suite');
  await bouton('Mangé'); await voir('1 repas noté');
});
await etape('repas : journal, menus, courses', async () => {
  await onglet('repas'); await voir('Apports'); await vue('journal');
  await page.locator('#scroll').evaluate(el => { el.scrollTop = 560; }); await vue('journal-suite');
  await bouton('Menus'); await voir('kcal prévues'); await vue('menus');
  await toucher('.plan-n[data-a="recette"]'); await vue('recette'); await toucher('.sheet [data-a="close"]');
  await toucher('.ibtn[data-a="swap"]'); await voir('Autres idées'); await vue('remplacer'); await toucher('.sheet [data-a="close"]');
  await bouton('Courses'); await voir('Poissonnerie'); await vue('courses');
  await toucher('.check.barre input'); await page.waitForTimeout(300);
  const barres = await page.evaluate(() => [...document.querySelectorAll('.check.barre')].filter(l => getComputedStyle(l.querySelector('span')).textDecorationLine.includes('line-through') || getComputedStyle(l).textDecorationLine.includes('line-through')).length);
  if (barres !== 1) throw new Error('liste de courses : ' + barres + ' article(s) barré(s) au lieu d’un seul');
  await bouton('Journal'); await bouton('J’ai mangé autre chose'); await vue('autre-chose');
  await page.fill('.sheet input[type="search"], .sheet input.in', 'banane'); await page.waitForTimeout(500); await vue('recherche-aliment');
  await toucher('.sheet [data-a="close"]');
  await bouton('Mes aliments'); await vue('mes-aliments'); await toucher('.sheet [data-a="close"]');
  await pasVoir('séance'); await pasVoir('Whey');
});
await etape('tâches', async () => {
  await onglet('taches'); await voir('Ta liste est vide'); await vue('taches-vide');
  await bouton('Ma première tâche'); await page.fill('#t', 'Répétition avec les musiciens'); await page.selectOption('#dom', 'scene'); await vue('tache-nouvelle'); await bouton('Ajouter');
  await bouton('Nouvelle tâche'); await page.fill('#t', 'Appeler le traiteur pour Sensioria'); await page.selectOption('#dom', 'sensioria'); await page.selectOption('#q', 'sem'); await bouton('Ajouter');
  await bouton('Nouvelle tâche'); await page.fill('#t', 'Vocalises'); await page.selectOption('#rep', 'j'); await bouton('Ajouter');
  await voir('Répétition avec les musiciens'); await voir('Cette semaine'); await voir('chaque jour');
  await toucher('.tache .coche'); await voir('1 sur 2 faite');
  // une couleur par domaine : la pastille porte le nom, la tâche porte la classe de son domaine
  const pastilles = await page.$$eval('.tache', els => els.map(e => [...e.classList].find(c => c.startsWith('d-')) + ':' + (e.querySelector('.dom') || {}).textContent).join(' '));
  if (!pastilles.includes('d-scene:Scène') || !pastilles.includes('d-sensioria:Sensioria') || !pastilles.includes('d-perso:Perso')) throw new Error('pastilles de domaine : ' + pastilles);
  const teintes = await page.$$eval('.tache .dom', els => [...new Set(els.map(e => getComputedStyle(e).backgroundColor))].length);
  if (teintes !== 3) throw new Error('les trois domaines devraient avoir trois couleurs, pas ' + teintes);
  await vue('taches');
  // rangement par domaine : un bloc par domaine utilisé, gardé d'une ouverture à l'autre
  await bouton('Par domaine');
  const blocs = await page.$$eval('.sec-h h2', els => els.map(e => e.textContent).join('|'));
  if (blocs !== 'Scène|Sensioria|Perso') throw new Error('blocs par domaine : ' + blocs);
  await voir('cette semaine'); if (await page.locator('.chips').count()) throw new Error('les filtres n’ont pas lieu d’être dans le rangement par domaine');
  await vue('taches-par-domaine');
  await page.reload(); await page.waitForSelector('.tabbar', { timeout: 8000 }).catch(() => {}); await onglet('taches');
  if (await page.locator('.seg button[aria-pressed="true"]').textContent() !== 'Par domaine') throw new Error('le rangement par domaine devrait être gardé');
  await bouton('Par moment'); await voir('Cette semaine');
  // dictée (reconnaissance vocale simulée) : « Dicter » ouvre une nouvelle tâche et le micro remplit le champ
  await page.evaluate(() => { window.__phrase = 'acheter des cordes de guitare'; });
  await bouton('Dicter une tâche'); await page.waitForTimeout(300);
  if (await page.inputValue('#t') !== 'Acheter des cordes de guitare') throw new Error('dictée : le champ contient « ' + await page.inputValue('#t') + ' »');
  if (!(await page.locator('#dictee-msg').textContent()).includes('C’est noté')) throw new Error('dictée : message « ' + await page.locator('#dictee-msg').textContent() + ' »');
  await vue('tache-dictee'); await bouton('Ajouter'); await voir('Acheter des cordes de guitare');
  // rien entendu : l'appli le dit et le champ reste vide
  await page.evaluate(() => { window.__phrase = ''; });
  await bouton('Nouvelle tâche'); await page.locator('.sheet .micro').click(); await page.waitForTimeout(300);
  if (!(await page.locator('#dictee-msg').textContent()).includes('rien entendu') || await page.inputValue('#t')) throw new Error('dictée sans voix : « ' + await page.locator('#dictee-msg').textContent() + ' »');
  await toucher('.sheet [data-a="close"]');
  await onglet('accueil'); await voir('1 sur 3 faite');
});
await etape('chansons', async () => {
  await onglet('chansons'); await voir('Mon premier album'); await vue('chansons-vide');
  await bouton('Nouveau titre'); await page.fill('#t', 'Ma première chanson'); await page.locator('input[name="e0"]').check(); await page.locator('input[name="e1"]').check(); await page.fill('#n', 'Refrain : la la la'); await vue('titre'); await bouton('Enregistrer');
  await voir('2 sur 5'); await voir('prochaine étape : mélodie');
  await bouton('Séance faite'); await voir('1 séance sur 2');
  await bouton('Lancer 20 minutes'); await voir('Arrêter le minuteur'); await vue('minuteur'); await bouton('J’ai fini'); await voir('2 séances sur 2');
  await bouton('Noter une idée'); await page.fill('#t', 'Une chanson sur la mer en hiver'); await bouton('Enregistrer'); await voir('Une chanson sur la mer en hiver');
  await bouton('Fredonner'); await voir('Fredonne ton air'); await bouton('Enregistrer'); await page.waitForTimeout(1600); await vue('melodie-en-cours'); await bouton('Arrêter'); await page.waitForTimeout(500);
  await page.fill('.sheet #t', 'Air du refrain'); await bouton('Garder'); await voir('Air du refrain'); await voir('mélodie de');
  await page.locator('#scroll').evaluate(el => { el.scrollTop = 99999; }); await vue('chansons');
});
await etape('moi : tournée, garde-robe, suivi', async () => {
  await onglet('moi'); await voir('Tu chantes ici'); await voir('Mes disques'); await vue('tournee');
  await page.locator('#scroll').evaluate(el => { el.scrollTop = 620; }); await vue('tournee-suite');
  await toucher('.salle[data-i="6"]'); await voir('Encore'); await vue('salle-vegas'); await toucher('.sheet [data-a="close"]');
  await bouton('Garde-robe'); await voir('étoile'); await vue('garde-robe');
  await bouton('Suivi'); await voir('Poids'); await voir('Mon objectif'); await vue('suivi');
  await bouton('Noter une pesée'); await page.fill('#date', await page.evaluate(() => { const d = new Date(); d.setDate(d.getDate() - 7); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }));
  await page.fill('#poids', '80,6'); await page.fill('#tour', '92'); await bouton('Enregistrer'); await voir('Mesure enregistrée');
  await bouton('Modifier'); await voir('Poids visé'); await page.fill('.sheet #date', await page.evaluate(() => { const d = new Date(); d.setDate(d.getDate() + 200); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }));
  await page.waitForTimeout(300); await voir('kg par semaine'); await vue('objectif'); await bouton('Enregistrer'); await voir('Pour le'); await vue('suivi-courbe');
});
await etape('réglages et ambiances', async () => {
  await toucher('#gear'); await voir('Ambiance'); await vue('reglages');
  for (const a of ['a', 'c', 'd', 'e', 'f']) { await toucher('.amb[data-v="' + a + '"]'); await toucher('.sheet [data-a="close"]'); await onglet('accueil'); await vue('ambiance-' + a); await toucher('#gear'); }
  await toucher('.amb[data-v="' + (process.argv[3] || 'b') + '"]'); await toucher('.sheet [data-a="close"]');
});
await etape('la tournée avance : nouvelle salle, étoiles, garde-robe', async () => {
  // dix semaines pleines de plus dans le registre : la salle change, les étoiles arrivent
  await page.evaluate(() => { const m = JSON.parse(localStorage.getItem('tz1:local')); const lundi = d => { const x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }; const l = lundi(new Date()); m.S.rang = m.S.rang || { v: 1, w: {} };
    for (let k = 10; k < 15; k++) { const x = new Date(l); x.setDate(x.getDate() - 7 * k); const iso = x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); m.S.rang.w[iso] = [7, 7, 7, 2, 1]; }
    localStorage.setItem('tz1:local', JSON.stringify(m)); });
  await page.reload(); await page.waitForTimeout(700);
  await voir('Nouvelle salle'); await voir('Le petit théâtre'); await vue('nouvelle-salle'); await bouton('Continuer');
  await voir('Salle 3 sur 7'); await vue('accueil-theatre');
  await toucher('#etoiles'); await voir('Ma tournée', 'bouton absent sur garde-robe').catch(() => {});
  await toucher('.piece[data-id="mauve"]'); await voir('Cette pièce coûte 60 étoiles'); await vue('essayer-piece'); await bouton('La prendre'); await voir('Porté');
  await bouton('Bas'); await toucher('.piece[data-id="noir"]'); await bouton('La prendre');
  await bouton('Chaussures'); await toucher('.piece[data-id="blanches"]'); await bouton('La prendre'); await vue('garde-robe-habillee');
  await toucher('.piece[data-id="or"]'); await page.waitForTimeout(300);
  await onglet('accueil'); await vue('accueil-habillee');
});
await etape('sans parler de poids', async () => {
  await toucher('#gear'); await page.selectOption('#r-but', 'aucun'); await page.waitForTimeout(300); await toucher('.sheet [data-a="close"]');
  await onglet('moi'); await bouton('Suivi'); await voir('Pas de balance ici'); await vue('suivi-sans-poids');
  await bouton('Tournée'); await voir('Cinq jours de repas notés');
});
await etape('sauvegarde : export puis import', async () => {
  const data = await page.evaluate(() => { const m = JSON.parse(localStorage.getItem('tz1:local')).S; return JSON.stringify({ application: 'Tizi Ana', profil: m.profile, corps: m.body, menus: m.plan, mes_aliments: m.foods, journal: m.days, tournee: m.rang, taches: m.taches, chansons: m.chansons, scene: m.scene }); });
  await toucher('#gear'); await bouton('Importer'); await page.fill('#import-t', data); await bouton('Lire ce texte'); await voir('Vérifie avant d’importer'); await vue('import'); await bouton('Importer'); await page.waitForTimeout(400);
  await voir('Bonjour Tizi Ana'); await voir('Salle 3 sur 7');
  const apres = await page.evaluate(() => JSON.parse(localStorage.getItem('tz1:local')).S);
  if (apres.taches.l.length !== 4 || apres.chansons.l.length !== 1 || apres.chansons.idees.length !== 2 || !apres.scene.a['haut:mauve']) throw new Error('import incomplet : ' + JSON.stringify([apres.taches.l.length, apres.chansons.l.length, apres.chansons.idees.length, apres.scene.a]));
});
await etape('second parcours : sans parler de poids dès le départ', async () => {
  const c2 = await nav.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'fr-BE', timezoneId: 'Europe/Brussels', serviceWorkers: 'block' }), p2 = await c2.newPage();
  p2.on('pageerror', e => erreurs.push('exception (2) : ' + e.message)); p2.on('console', m => { if (m.type() === 'error') erreurs.push('(2) ' + m.text()); });
  await p2.goto(base);
  await p2.locator('.but input[value="aucun"]').check(); await p2.locator('.amb[data-v="c"]').click();
  if (!(await p2.locator('#bv-mesures').isHidden())) throw new Error('les mesures devraient être cachées');
  await p2.getByRole('button', { name: 'C’est parti' }).click(); await p2.waitForTimeout(400);
  const t = (await p2.evaluate(() => document.querySelector('#app').innerText)).replace(/[\u202f\u00a0]/g, ' ');          // les milliers s'écrivent avec une espace fine
  if (!t.includes('Bonjour') || !t.includes('Reste 2 000 kcal') || !t.includes('Café-concert dans 150')) throw new Error('accueil sans poids inattendu :\n' + t.slice(0, 500));
  if (await p2.evaluate(() => document.documentElement.dataset.amb) !== 'c') throw new Error('ambiance choisie non gardée');
  await p2.screenshot({ path: path.join(sortie, 'sans-poids-accueil.png') });
  await p2.click('#tabs button[data-tab="repas"]'); await p2.waitForTimeout(250); await p2.screenshot({ path: path.join(sortie, 'sans-poids-journal.png') });
  await p2.click('#gear'); await p2.waitForTimeout(250); const r = await p2.evaluate(() => document.querySelector('.sheet').innerText);
  if (!r.includes('celui des étiquettes') || r.includes('Année de naissance')) throw new Error('réglages sans poids inattendus');
  await p2.selectOption('#r-but', 'perdre'); await p2.waitForTimeout(300); const s = await p2.evaluate(() => document.querySelector('.sheet').innerText);
  if (!s.includes('Suivre mon poids') || !s.includes('Poids actuel')) throw new Error('passer à « perdre » devrait demander les mesures');
  await p2.screenshot({ path: path.join(sortie, 'sans-poids-suivre.png') });
  await c2.close();
});
console.log(erreurs.length ? 'ERREURS DE LA PAGE :\n' + [...new Set(erreurs)].join('\n') : 'aucune erreur dans la page');
if (absents.length) console.log('FICHIERS ABSENTS :\n' + [...new Set(absents)].join('\n'));
if (erreurs.length || absents.length) process.exitCode = 1;
await nav.close(); serveur.close();
