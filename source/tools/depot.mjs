// Prépare le contenu exact du dépôt GitHub dans un dossier à part, et la liste des lots à déposer (un lot par dossier du dépôt).
// Usage : node tools/depot.mjs [dossier de sortie]      (par défaut /home/claude/depot-tizi)
// Rien n'est envoyé d'ici : le dépôt se fait ensuite à la main ou depuis le navigateur, dossier par dossier.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const D = path.resolve(process.argv[2] || '/home/claude/depot-tizi') + '/';
fs.rmSync(D, { recursive: true, force: true });
fs.mkdirSync(D, { recursive: true });
const env = { ...process.env, SITE: D };
execFileSync('node', ['build.mjs'], { env, stdio: 'inherit' });          // le site, à la racine du dépôt
execFileSync('python3', ['tools/icones.py'], { env, stdio: 'inherit' });
fs.rmSync(D + '.nojekyll', { force: true });                              // inutile ici (aucun dossier ne commence par un tiret bas) et les fichiers cachés ne se déposent pas par le navigateur
fs.copyFileSync('deploiement/README.md', D + 'README.md');
fs.mkdirSync(D + 'envoi-programme', { recursive: true });                 // ira dans .github/workflows
fs.copyFileSync('deploiement/.github/workflows/rappels.yml', D + 'envoi-programme/rappels.yml');

// les sources lisibles, sans les dossiers fabriqués (node_modules, dist, site, verif) ni les images, déjà à la racine du dépôt (img/)
const copier = (de, vers, garde) => { fs.mkdirSync(vers, { recursive: true }); for (const f of fs.readdirSync(de).sort()) { if (fs.statSync(de + f).isFile() && (!garde || garde(f))) fs.copyFileSync(de + f, vers + f); } };
for (const f of ['build.mjs', 'package.json', 'package-lock.json']) { fs.mkdirSync(D + 'source', { recursive: true }); fs.copyFileSync(f, D + 'source/' + f); }
copier('src/', D + 'source/src/');
copier('tools/', D + 'source/tools/');
copier('tests/', D + 'source/tests/');

// les lots : dossier du dépôt -> fichiers locaux
const LOTS = [['', D], ['fonts', D + 'fonts/'], ['icons', D + 'icons/'], ['img', D + 'img/'], ['.github/workflows', D + 'envoi-programme/'],
  ['source', D + 'source/'], ['source/src', D + 'source/src/'], ['source/tools', D + 'source/tools/'], ['source/tests', D + 'source/tests/']];
const lots = LOTS.map(([cible, dossier]) => {
  const fichiers = fs.readdirSync(dossier).filter(f => fs.statSync(dossier + f).isFile() && f !== 'lots.json').sort().map(f => dossier + f);
  const octets = fichiers.reduce((a, f) => a + fs.statSync(f).size, 0);
  return { cible, fichiers, octets };
});

// contrôles avant dépôt
const problemes = [];
for (const l of lots) {
  if (l.fichiers.length > 100) problemes.push('lot « ' + l.cible + ' » : ' + l.fichiers.length + ' fichiers (100 au plus par dépôt)');
  if (l.octets > 3.8e6) problemes.push('lot « ' + l.cible + ' » : ' + (l.octets / 1e6).toFixed(2) + ' Mo (3,8 Mo au plus par envoi)');
  for (const f of l.fichiers) {
    if (path.basename(f).startsWith('.')) problemes.push('fichier caché : ' + f);
    if (/\.(js|mjs|html|css|yml|json|md|py|txt|webmanifest)$/.test(f)) {
      const t = fs.readFileSync(f, 'utf8');
      if (/sk-ant-[A-Za-z0-9_-]{20,}|fcm\.googleapis\.com\/fcm\/send\/[A-Za-z0-9_:-]{30,}|ghp_[A-Za-z0-9]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY/.test(t)) problemes.push('secret possible dans ' + f);
      if (!f.endsWith('/tools/depot.mjs') && /le-rang-s\.github\.io|sushi-waterloo/i.test(t)) problemes.push('adresse d’un autre site dans ' + f);          // ce contrôle ne se relit pas lui-même
    }
  }
}
fs.writeFileSync(D + 'lots.json', JSON.stringify(lots, null, 1));
for (const l of lots) console.log(('/' + l.cible).padEnd(20), String(l.fichiers.length).padStart(3), 'fichiers', (l.octets / 1024).toFixed(0).padStart(6), 'Ko');
console.log(problemes.length ? 'PROBLÈMES :\n' + problemes.join('\n') : 'contrôles passés : ni secret, ni fichier caché, ni lot trop gros');
process.exit(problemes.length ? 1 : 0);
