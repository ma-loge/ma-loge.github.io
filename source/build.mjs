// Assemble l'appli à partir des sources, sans rien minifier :
//   dist/        page pour l'essai dans Claude (index.html avec polices incluses, et le dossier img/ à côté)
//   site/        appli installable pour GitHub Pages (index.html, app.js, sw.js, manifeste, polices, icônes, images)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const lire = f => fs.readFileSync(f, 'utf8');
const dir = 'node_modules/lucide-static/icons/';
const noms = ('house utensils list-checks music user settings plus minus check x chevron-left chevron-right arrow-left-right pencil info circle-check circle-alert triangle-alert'
  + ' camera message-circle droplet bell clock mic play square lock timer lightbulb').split(' ');
const icons = {};
for (const n of noms) {
  const svg = lire(dir + n + '.svg');
  icons[n] = svg.replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/\s*\n\s*/g, '').trim();
}
const ic = '/* Icônes Lucide (licence ISC), tracés repris tels quels. */\nconst ICONS = ' + JSON.stringify(icons, null, 1) + ';\n';
const sansExport = t => t.replace(/\nif \(typeof module !== 'undefined'\)[^\n]*\n?$/, '\n');
const core = sansExport(lire('src/aliments.js')) + lire('src/core.js') + lire('src/scene.js');      // les aliments du quotidien d'abord : le cœur les range dans sa table
const ui = ['src/ui-1.js', 'src/ui-2.js', 'src/ui-elle-1.js', 'src/ui-elle-2.js', 'src/ui-3.js'].map(lire).join('\n');
const brut = ic + core + ui;
const styles = lire('src/tons.css') + lire('src/peau.css');

/* Images : décors des sept salles dans cinq teintes, avatar, pièces de la garde-robe. Fabriquées par tools/images.py, toutes à plat dans un seul dossier. */
const S = process.env.SITE || 'site/';          // dans le dépôt GitHub, le site est à la racine : SITE=../ node build.mjs
const IMAGES = fs.existsSync('images') ? 'images/' : S + 'img/';          // dans le dépôt, les images sont déjà à côté du site
const images = fs.existsSync(IMAGES) ? fs.readdirSync(IMAGES).filter(f => /\.(webp|png|jpg)$/.test(f)).sort() : [];
const hImages = crypto.createHash('sha256'); for (const f of images) hImages.update(f).update(fs.readFileSync(IMAGES + f));
const empImages = hImages.digest('hex').slice(0, 8);

// l'empreinte couvre aussi les styles, le fichier de fond (hors ligne, rappels) et les images : une retouche qui ne touche qu'eux change donc la version affichée
const empreinte = crypto.createHash('sha256').update(brut + styles + lire('src/index.src.html') + lire('src/sw.src.js') + empImages).digest('hex').slice(0, 8);
const jour = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Brussels' });
const js = brut.split('@@VERSION@@').join(jour + ' (' + empreinte + ')');

/* Polices (licence OFL) : Outfit pour le texte ; Fredoka, Fraunces et Poppins pour les titres, selon l'ambiance. */
const POLICES = [
  ['Outfit', 'normal', '100 900', 'node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2', 'outfit.woff2'],
  ['Fredoka', 'normal', '300 700', 'node_modules/@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2', 'fredoka.woff2'],
  ['Fraunces', 'normal', '100 900', 'node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2', 'fraunces.woff2'],
  ['Poppins', 'normal', '600', 'node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2', 'poppins.woff2'],
];
const faces = url => POLICES.map(p => '@font-face{font-family:"' + p[0] + '";font-style:' + p[1] + ';font-weight:' + p[2] + ';font-display:swap;src:url(' + url(p) + ') format("woff2")}').join('\n');

const gabarit = lire('src/index.src.html');
function page(tete, polices, script) {
  let h = gabarit;
  for (const [k, v] of [['<!--@@HEAD@@-->', tete], ['/*@@FONTS@@*/', polices], ['/*@@TONS@@*/', lire('src/tons.css')], ['/*@@PEAU@@*/', lire('src/peau.css')], ['<!--@@SCRIPT@@-->', script]]) { if (!h.includes(k)) throw new Error('repère absent ' + k); h = h.split(k).join(v); }
  return h;
}
const copierImages = vers => { if (path.resolve(vers) === path.resolve(IMAGES)) return; fs.rmSync(vers, { recursive: true, force: true }); fs.mkdirSync(vers, { recursive: true }); for (const f of images) fs.copyFileSync(IMAGES + f, vers + f); };

/* ---------- 1. Page pour l'essai dans Claude ---------- */
const recherche = 'Tizi Ana est une application personnelle en français pour une chanteuse : journal des repas avec menus de la semaine et liste de courses, liste de tâches à barrer, carnet de chansons avec rendez-vous création, et une tournée de sept salles qui avance avec la régularité. Un avatar sur scène, une garde-robe à débloquer avec des étoiles, six ambiances de couleurs. Interface pour téléphone ; les données restent sur l’appareil.';
const pastille = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#5a31c4"/><path fill="#ffd76e" d="M14 5l2.6 6.4L23 14l-6.4 2.6L14 23l-2.6-6.4L5 14l6.4-2.6z"/><path fill="#fff" d="M24 18l1.2 2.8L28 22l-2.8 1.2L24 26l-1.2-2.8L20 22l2.8-1.2z"/></svg>');
const claude = page('<meta name="claude:search" content="' + recherche + '">\n<meta name="theme-color" content="#5a31c4">\n<link rel="icon" href="' + pastille + '">',
  faces(p => 'data:font/woff2;base64,' + fs.readFileSync(p[3]).toString('base64')),
  '<script>\n' + js.replace(/<\/script/gi, '<\\/script') + '</script>');
fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', claude.replace('<title>Tizi Ana</title>', '<title>Tizi Ana, version d’essai</title>'));
copierImages('dist/img/');
fs.mkdirSync('verif', { recursive: true });
fs.writeFileSync('verif/app.check.js', js);

/* ---------- 2. Appli installable ---------- */
for (const d of ['', 'fonts', 'icons']) fs.mkdirSync(S + d, { recursive: true });
const csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self'; connect-src 'self' https://api.anthropic.com; worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'";
const description = 'Repas, tâches, chansons et tournée. Les données restent sur le téléphone.';
const tete = [
  '<meta http-equiv="Content-Security-Policy" content="' + csp + '">',
  '<meta name="description" content="' + description + '">',
  '<meta name="robots" content="noindex, nofollow, noarchive">',
  '<meta name="theme-color" content="#5a31c4">',
  '<meta name="referrer" content="no-referrer">',
  '<link rel="manifest" href="manifest.webmanifest">',
  '<link rel="icon" type="image/png" sizes="192x192" href="icons/icone-192.png">',
  '<link rel="apple-touch-icon" href="icons/icone-180.png">',
].join('\n');
fs.writeFileSync(S + 'index.html', page(tete, faces(p => 'fonts/' + p[4]), '<script src="app.js"></script>'));
fs.writeFileSync(S + 'app.js', js);
for (const p of POLICES) fs.copyFileSync(p[3], S + 'fonts/' + p[4]);
copierImages(S + 'img/');
fs.writeFileSync(S + 'manifest.webmanifest', JSON.stringify({
  name: 'Tizi Ana', short_name: 'Tizi Ana', lang: 'fr', dir: 'ltr', start_url: './', scope: './', display: 'standalone', orientation: 'portrait',
  background_color: '#5a31c4', theme_color: '#5a31c4', description,
  icons: [{ src: 'icons/icone-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icons/icone-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icons/icone-masque-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }],
}, null, 1) + '\n');
/* Hors ligne : le socle est gardé dès l'installation ; les images le sont juste après, sans bloquer (sinon à leur premier affichage). */
const socle = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'icons/icone-192.png', 'icons/badge-96.png'].concat(POLICES.map(p => 'fonts/' + p[4]));
fs.writeFileSync(S + 'sw.js', lire('src/sw.src.js').split('@@EMPREINTE@@').join(empreinte).split('@@EMPIMG@@').join(empImages).split('"@@SOCLE@@"').join(JSON.stringify(socle)).split('"@@IMAGES@@"').join(JSON.stringify(images.map(f => 'img/' + f))));
fs.writeFileSync(S + 'robots.txt', 'User-agent: *\nDisallow: /\n');          // appli personnelle : pas de référencement
fs.writeFileSync(S + '.nojekyll', '');

const poids = images.reduce((a, f) => a + fs.statSync(IMAGES + f).size, 0);
console.log('dist/index.html', (claude.length / 1024).toFixed(0) + ' Ko,', claude.split('\n').length, 'lignes ; site/app.js', (js.length / 1024).toFixed(0) + ' Ko ;', images.length, 'images,', (poids / 1048576).toFixed(2), 'Mo ; version', jour, empreinte);
