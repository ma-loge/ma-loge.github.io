// Vérifie la page d'essai (dist/) dans les conditions de Claude : objet « claude » présent, pas de fichier de fond, export par le presse-papiers ou le texte.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const racine = path.resolve('dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp' };
const serveur = http.createServer((q, r) => { let f = path.join(racine, decodeURIComponent(q.url.split('?')[0].split('#')[0])); if (f.endsWith(path.sep) || !path.extname(f)) f = path.join(f, 'index.html'); if (!f.startsWith(racine) || !fs.existsSync(f)) { r.writeHead(404); return r.end('absent'); } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(ok => serveur.listen(0, '127.0.0.1', ok));
const nav = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, locale: 'fr-BE', serviceWorkers: 'block' });
await ctx.addInitScript(() => { const sauves = []; window.__sauves = sauves; window.claude = { use: async n => (n === 'downloads' ? { save: async o => { sauves.push(o.filename + ' ' + o.data.length); } } : null) }; });
const page = await ctx.newPage(); const erreurs = [], absents = [];
page.on('pageerror', e => erreurs.push(e.message)); page.on('console', m => { if (m.type() === 'error') erreurs.push(m.text()); });
page.on('response', r => { if (r.status() >= 400) absents.push(r.url()); });
await page.goto('http://127.0.0.1:' + serveur.address().port + '/');
await page.locator('.but input[value="aucun"]').check(); await page.getByRole('button', { name: 'C’est parti' }).click(); await page.waitForTimeout(400);
for (const t of ['repas', 'taches', 'chansons', 'moi', 'accueil']) { await page.click('#tabs button[data-tab="' + t + '"]'); await page.waitForTimeout(250); if (!(await page.evaluate(x => location.hash === '#' + x && document.querySelector('#tabs button[aria-current]').dataset.tab === x, t))) erreurs.push('onglet ' + t + ' non affiché'); }
await page.click('#gear'); await page.waitForTimeout(200);
const r = await page.evaluate(() => document.querySelector('.sheet').innerText);
if (r.includes('Rappels') || r.includes('Installer') || r.includes('clé API')) erreurs.push('les réglages montrent des options réservées au téléphone');
await page.getByRole('button', { name: 'Exporter mes données' }).click(); await page.waitForTimeout(400);
const sauves = await page.evaluate(() => window.__sauves);
if (sauves.length !== 1 || !/^tizi-ana-\d{4}-\d{2}-\d{2}\.json /.test(sauves[0])) erreurs.push('export inattendu : ' + JSON.stringify(sauves));
const images = await page.evaluate(() => [...document.querySelectorAll('.scene img')].every(i => i.complete && i.naturalWidth > 0));
console.log(erreurs.length || absents.length || !images ? 'PROBLÈME ' + JSON.stringify({ erreurs, absents, images }) : 'page d’essai : tout fonctionne dans les conditions de Claude (' + sauves[0].split(' ')[0] + ')');
await nav.close(); serveur.close(); process.exit(erreurs.length || absents.length || !images ? 1 : 0);
