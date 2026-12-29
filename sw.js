/* Tizi Ana : fonctionnement hors ligne. Repris de Rang S.
   Le socle de l'appli est gardé en cache à l'installation ; le reste des fichiers du site l'est à la première utilisation.
   Les appels à l'API de Claude ne passent jamais par ici : ils vont directement du téléphone à Anthropic. */
const CACHE = 'tizi-ana-7133b92c', CACHE_IMG = 'tizi-ana-img-863e9fcb';
const SOCLE = ["./","index.html","app.js","manifest.webmanifest","icons/icone-192.png","icons/badge-96.png","fonts/outfit.woff2","fonts/fredoka.woff2","fonts/fraunces.woff2","fonts/poppins.woff2"], IMAGES = ["img/avatar.webp","img/decor-clair-arene-fond.webp","img/decor-clair-arene-public.webp","img/decor-clair-cafe-fond.webp","img/decor-clair-cafe-public.webp","img/decor-clair-cave-fond.webp","img/decor-clair-festival-fond.webp","img/decor-clair-festival-public.webp","img/decor-clair-salle-fond.webp","img/decor-clair-salle-public.webp","img/decor-clair-theatre-fond.webp","img/decor-clair-theatre-public.webp","img/decor-clair-vegas-fond.webp","img/decor-clair-vegas-public.webp","img/decor-lagon-arene-fond.webp","img/decor-lagon-arene-public.webp","img/decor-lagon-cafe-fond.webp","img/decor-lagon-cafe-public.webp","img/decor-lagon-cave-fond.webp","img/decor-lagon-festival-fond.webp","img/decor-lagon-festival-public.webp","img/decor-lagon-salle-fond.webp","img/decor-lagon-salle-public.webp","img/decor-lagon-theatre-fond.webp","img/decor-lagon-theatre-public.webp","img/decor-lagon-vegas-fond.webp","img/decor-lagon-vegas-public.webp","img/decor-nuit-arene-fond.webp","img/decor-nuit-arene-public.webp","img/decor-nuit-cafe-fond.webp","img/decor-nuit-cafe-public.webp","img/decor-nuit-cave-fond.webp","img/decor-nuit-festival-fond.webp","img/decor-nuit-festival-public.webp","img/decor-nuit-salle-fond.webp","img/decor-nuit-salle-public.webp","img/decor-nuit-theatre-fond.webp","img/decor-nuit-theatre-public.webp","img/decor-nuit-vegas-fond.webp","img/decor-nuit-vegas-public.webp","img/decor-rose-arene-fond.webp","img/decor-rose-arene-public.webp","img/decor-rose-cafe-fond.webp","img/decor-rose-cafe-public.webp","img/decor-rose-cave-fond.webp","img/decor-rose-festival-fond.webp","img/decor-rose-festival-public.webp","img/decor-rose-salle-fond.webp","img/decor-rose-salle-public.webp","img/decor-rose-theatre-fond.webp","img/decor-rose-theatre-public.webp","img/decor-rose-vegas-fond.webp","img/decor-rose-vegas-public.webp","img/decor-soleil-arene-fond.webp","img/decor-soleil-arene-public.webp","img/decor-soleil-cafe-fond.webp","img/decor-soleil-cafe-public.webp","img/decor-soleil-cave-fond.webp","img/decor-soleil-festival-fond.webp","img/decor-soleil-festival-public.webp","img/decor-soleil-salle-fond.webp","img/decor-soleil-salle-public.webp","img/decor-soleil-theatre-fond.webp","img/decor-soleil-theatre-public.webp","img/decor-soleil-vegas-fond.webp","img/decor-soleil-vegas-public.webp","img/tenue-bas-blanc.webp","img/tenue-bas-brut.webp","img/tenue-bas-emeraude.webp","img/tenue-bas-gris.webp","img/tenue-bas-mauve.webp","img/tenue-bas-noir.webp","img/tenue-bas-or.webp","img/tenue-bas-rose.webp","img/tenue-bas-rouge.webp","img/tenue-haut-argent.webp","img/tenue-haut-blanc.webp","img/tenue-haut-bleu.webp","img/tenue-haut-corail.webp","img/tenue-haut-emeraude.webp","img/tenue-haut-mauve.webp","img/tenue-haut-or.webp","img/tenue-haut-rose.webp","img/tenue-haut-rouge.webp","img/tenue-haut-soleil.webp","img/tenue-haut-turquoise.webp","img/tenue-pieds-argent.webp","img/tenue-pieds-blanches.webp","img/tenue-pieds-mauves.webp","img/tenue-pieds-or.webp","img/tenue-pieds-roses.webp","img/tenue-pieds-rouges.webp","img/tenue-pieds-turquoise.webp"];

self.addEventListener('install', e => {
  // « reload » : les fichiers du socle sont repris sur le réseau, pas dans le cache HTTP du navigateur.
  // Sans cela, une mise à jour publiée quelques minutes après une visite pourrait garder d'anciens fichiers.
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SOCLE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('tizi-ana-') && k !== CACHE && k !== CACHE_IMG).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(caches.open(u.pathname.includes('/img/') ? CACHE_IMG : CACHE).then(async c => {
    const vu = await c.match(e.request, { ignoreSearch: true });
    if (vu) return vu;
    try {
      const r = await fetch(e.request);
      if (r && r.ok && r.type === 'basic') c.put(e.request, r.clone());
      return r;
    } catch (err) {
      if (e.request.mode === 'navigate') { const p = await c.match('index.html'); if (p) return p; }
      throw err;
    }
  }));
});

/* Les images (décors, avatar, tenues) sont gardées à part : elles ne changent presque jamais, inutile de les retélécharger à chaque mise à jour.
   L'appli demande de les garder une fois ouverte, pour que toutes les salles et toutes les tenues s'affichent aussi sans réseau. */
async function garderImages() {
  const c = await caches.open(CACHE_IMG);
  for (const u of IMAGES) { try { if (!(await c.match(u))) { const r = await fetch(u); if (r && r.ok) await c.put(u, r); } } catch (e) { /* hors ligne : ce sera pour la prochaine fois */ } }
}

/* ---------- Rappels ----------
   Un envoi programmé (GitHub) réveille ce fichier aux heures prévues, sans rien lui dire. Le message est choisi ici, sur le téléphone,
   d'après le dernier état noté par l'appli : eau qu'il reste à boire, série du jour en jeu le soir, rendez-vous création le vendredi.
   Rien n'est envoyé nulle part : tout se lit et s'écrit dans un petit cache local, à part de celui des fichiers de l'appli. */
const ETAT = 'etat-tizi-ana', adr = n => 'https://tizi-ana.invalid/' + n + '.json';
const lire = async n => { try { const r = await (await caches.open(ETAT)).match(adr(n)); return r ? await r.json() : null; } catch (e) { return null; } };
const ecrire = async (n, v) => { try { await (await caches.open(ETAT)).put(adr(n), new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } })); } catch (e) { /* stockage indisponible */ } };
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const jourDe = s => { const a = s.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2], 12); };
const plus = (s, n) => { const d = jourDe(s); d.setDate(d.getDate() + n); return iso(d); };
const lundiDe = s => plus(s, -((jourDe(s).getDay() + 6) % 7));
const pl = (n, un, des) => n + ' ' + (n > 1 ? des : un);

/* Où en est-on à cet instant ? L'état noté par l'appli peut dater d'hier ou de la semaine dernière : on en déduit ce qui tient encore. */
async function situation(now) {
  const e = await lire('etat'); if (!e || !e.jour) return null;
  const v = (await lire('verres')) || {}, auj = iso(now), hier = plus(auj, -1), lun = lundiDe(auj);
  const cible = (e.cibles && e.cibles[auj]) || e.base || 2500, bu = (e.jour === auj ? e.bu || 0 : 0) + (v[auj] || 0) * 250;
  const ea = e.eau || {}, n0 = e.jour === auj ? (ea.auj ? Math.max(0, (ea.n || 0) - 1) : ea.n || 0) : e.jour === hier && ea.auj ? ea.n || 0 : 0;      // jours acquis avant aujourd'hui
  const valide = bu > 0 && bu >= cible;
  const sp = e.crea || {}, m0 = e.sem === lun ? (sp.auj ? Math.max(0, (sp.n || 0) - 1) : sp.n || 0) : e.sem === plus(lun, -7) && sp.auj ? sp.n || 0 : 0;      // semaines acquises avant celle-ci
  const prevues = Math.max(1, e.prevues || 2), faites = e.sem === lun ? Math.min(e.faites || 0, prevues) : 0;
  return { auj, lun, cible, bu, valide, n0, n: valide ? n0 + 1 : n0, verres: Math.max(0, Math.ceil((cible - bu) / 250)), m0, semOk: faites >= prevues, reste: prevues - faites };
}
function montrer(tag, titre, texte, o) {
  o = o || {};
  return self.registration.showNotification(titre, {
    body: texte, tag, renotify: !o.discret, silent: !!o.discret, icon: 'icons/icone-192.png', badge: 'icons/badge-96.png', lang: 'fr', data: { tag },
    actions: o.verre ? [{ action: 'verre', title: 'J’ai bu un verre' }] : [], ...(o.discret ? {} : { vibrate: [80, 60, 80] }),
  });
}
const lEau = s => (s.valide ? ['Cible d’eau atteinte', 'Série : ' + pl(s.n, 'jour', 'jours') + ' de suite.'] : ['Pense à boire', 'Encore ' + pl(s.verres, 'verre', 'verres') + ' aujourd’hui' + (s.n0 ? ' pour garder ta série de ' + pl(s.n0, 'jour', 'jours') + '.' : ' pour lancer ta série.')]);

/* Un réveil : au plus un message sur l'eau et, le vendredi, un sur les séances de création. essai : aperçu demandé depuis les réglages, qui ne compte pas comme un envoi. */
async function rappel(essai) {
  const now = new Date(), s = await situation(now), h = now.getHours() + now.getMinutes() / 60, env = (await lire('envois')) || {};
  if (!essai) await ecrire('recu', { t: Date.now() });
  if (!s) return secours();
  const suite = [];
  // le vendredi, une fois : le rendez-vous création, s'il manque une séance
  if ((essai === 'crea' || (now.getDay() === 5 && h >= 9 && env.sem !== s.lun)) && !s.semOk) {
    suite.push(montrer('crea', s.m0 ? 'Série de ' + pl(s.m0, 'semaine', 'semaines') + ' de création en jeu' : 'Rendez-vous création', 'Encore ' + pl(s.reste, 'séance', 'séances') + ' de 20 minutes avant dimanche soir pour ' + (s.m0 ? 'ne pas la casser.' : 'tenir tes rendez-vous de la semaine.')));
    if (!essai) env.sem = s.lun;
  }
  if (essai === 'crea') return Promise.all(suite);
  if (s.valide) {
    // cible atteinte : le message passe en discret (ni son ni vibration) et reste affiché jusqu'à ce qu'on le balaie ou qu'on ouvre l'appli.
    // Il ne faut pas le retirer ici : Chrome vérifie après chaque réveil qu'une notification est visible, sinon il affiche la sienne
    // (« Ce site a été mis à jour en arrière-plan »).
    suite.push(montrer('eau', ...lEau(s), { discret: true }));
  } else if ((essai === 'serie' || (h >= 18.5 && env.jour !== s.auj)) && s.n0 > 0) {
    // le soir, une fois : la série du jour est en jeu
    suite.push(montrer('eau', 'Série de ' + pl(s.n0, 'jour', 'jours') + ' en jeu', 'Encore ' + pl(s.verres, 'verre', 'verres') + ' avant minuit pour ne pas la casser.', { verre: true }));
    if (!essai) env.jour = s.auj;
  } else suite.push(montrer('eau', ...lEau(s), { verre: true }));
  if (!essai) await ecrire('envois', env);
  return Promise.all(suite);
}
// Quoi qu'il arrive (état illisible, stockage en panne), un réveil se termine par une notification visible.
const secours = () => montrer('eau', 'Pense à boire', 'Ouvre Tizi Ana pour suivre ta journée.');
self.addEventListener('push', e => e.waitUntil(rappel(false).catch(secours)));
self.addEventListener('message', e => { const d = e.data || {}; if (d.rappels === 'essai') e.waitUntil(rappel(d.quoi || true)); else if (d.images) e.waitUntil(garderImages()); });
self.addEventListener('notificationclick', e => {
  const n = e.notification, tag = (n.data && n.data.tag) || n.tag; n.close();
  e.waitUntil((async () => {
    const fenetres = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (e.action === 'verre') {
      // un verre déclaré depuis la notification : gardé ici, l'appli l'ajoute au journal dès qu'elle s'ouvre
      const now = new Date(), v = (await lire('verres')) || {}, auj = iso(now); v[auj] = Math.min(40, (v[auj] || 0) + 1); await ecrire('verres', v);
      for (const c of fenetres) c.postMessage({ rappels: 'verres' });
      const s = await situation(now);
      if (s) await (s.valide ? montrer('eau', 'Cible d’eau atteinte', 'Série : ' + pl(s.n, 'jour', 'jours') + ' de suite. Bien joué.', { discret: true }) : montrer('eau', 'Verre noté', 'Encore ' + pl(s.verres, 'verre', 'verres') + ' aujourd’hui.', { discret: true, verre: true }));
      return;
    }
    for (const c of fenetres) if ('focus' in c) { c.postMessage({ rappels: 'ouvrir', tag }); return c.focus(); }
    return self.clients.openWindow('./#' + (tag === 'crea' ? 'chansons' : 'accueil'));
  })());
});
