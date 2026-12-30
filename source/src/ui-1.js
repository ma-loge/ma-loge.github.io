/* =====================================================================
   INTERFACE (1/4) : état, sauvegarde sur le téléphone, rendu, graphiques. Repris de Rang S.
   ===================================================================== */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => (o == null ? o : JSON.parse(JSON.stringify(o)));
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const num = v => { const x = parseFloat(String(v == null ? '' : v).replace(',', '.').replace(/[^\d.\-]/g, '')); return isFinite(x) ? x : null; };
const fv = v => (v == null ? '' : String(v).replace('.', ','));
const ic = (n, c) => '<svg class="ic' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>';
const fmtJ = (iso, o) => dateOf(iso).toLocaleDateString('fr-FR', o || { day: 'numeric', month: 'short' });
const fmtLong = iso => dateOf(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const pl = (n, un, des) => n + ' ' + (n > 1 ? des : un);
const VIEWS = {}, ACTIONS = {}, CHANGES = {}, INPUTS = {}, FORMS = {}, SHEETS = {};
const VERSION = '@@VERSION@@';

/* ---------- État ---------- */
const S = { profile: null, plan: null, body: null, foods: null, rang: null, taches: null, chansons: null, scene: null, days: {} };
const TOP = ['profile', 'plan', 'body', 'foods', 'rang', 'taches', 'chansons', 'scene'];
const UI = { tab: 'accueil', repas: 'journal', moi: 'tournee', domaine: '', garde: 'haut', jour: null, menuJour: null, plage: '3m', top: false };
let SHEET = null, TODAY = isoOf(new Date()), TG = null, TOUR = null, SERIES = null;
/* Hors de Claude, la page tourne comme une appli installée : rappels, installation, assistant par clé API personnelle. Dans les deux cas, les données restent sur l'appareil. */
const AUTONOME = !(window.claude && typeof window.claude.use === 'function');
const Sync = { mode: 'boot', key: 'local', synced: false, saveErr: null, hasMirror: false };
const DEFAUT = {
  plan: () => ({ v: 1 }), body: () => ({ v: 1, m: {}, b: {} }), foods: () => ({ v: 1, list: [] }), profile: () => ({ v: 1 }), rang: () => ({ v: 1, w: {} }),
  taches: () => ({ v: 1, l: [] }), chansons: () => ({ v: 1, l: [], idees: [] }), scene: () => ({ v: 1, a: {}, p: {}, d: {} }),
};

/* ---------- Copie locale (affichage immédiat, saisies hors connexion) ---------- */
const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; /* stockage indisponible ou plein */ } },
};
function loadMirror(key) {
  const m = LS.get('tz1:' + key); if (!m || !m.S) return false;
  for (const k of TOP) S[k] = m.S[k] || null;
  S.days = m.S.days || {};
  return true;
}
let mirrorT = 0;
function saveMirror() {
  clearTimeout(mirrorT);
  mirrorT = setTimeout(() => {
    const m = { days: S.days };
    for (const k of TOP) m[k] = S[k];
    const ok = LS.set('tz1:' + Sync.key, { S: m, t: Date.now() });
    if (!ok !== (Sync.saveErr === 'plein')) { Sync.saveErr = ok ? null : 'plein'; banner(); }
  }, 250);
}


/* ---------- Sauvegarde : tout reste sur cet appareil ---------- */
function getDoc(key) { return key.startsWith('days/') ? S.days[key.slice(5)] : S[key]; }
function putDoc(key, v) {
  if (key.startsWith('days/')) { if (v == null) delete S.days[key.slice(5)]; else S.days[key.slice(5)] = v; }
  else S[key] = v;
}
function initSync() { Sync.mode = 'local'; Sync.key = 'local'; Sync.hasMirror = loadMirror('local'); Sync.synced = true; afterSync(); }

function afterSync() { banner(); saveMirror(); render(); }


function canWrite() { return Sync.mode === 'local'; }
/* Toute modification passe par ici : mise à jour immédiate à l'écran, puis sauvegarde. */
function mutate(key, fn, o) {
  if (!canWrite()) { toast('Tes données se chargent. Réessaie dans un instant.'); return false; }
  let cur = getDoc(key);
  cur = cur ? clone(cur) : key.startsWith('days/') ? { date: key.slice(5), meals: {} } : DEFAUT[key]();
  const r = fn(cur);
  putDoc(key, r === null ? null : cur);
  saveMirror();
  if (key !== 'rang' && (key === 'body' || key === 'profile' || key === 'scene' || key.startsWith('days/'))) majRang();
  if (!o || !o.quiet) scheduleRender(o && o.wait ? 90 : 0);
  return true;
}
/* Registre de la tournée (semaines d'applaudissements, série d'eau) : mis à jour après une saisie, jamais au simple chargement. */
let rangT = 0;
function majRang() {
  clearTimeout(rangT);
  rangT = setTimeout(() => {
    if (!S.profile || !TG || !canWrite()) return;
    const w = tourEtat(S, TODAY, TG.eau).w, e0 = (S.rang && S.rang.e) || null, e = registreEau(serieEau(S.days, TODAY, cibleEau, e0, true), e0);
    if (JSON.stringify(w) !== JSON.stringify((S.rang && S.rang.w) || {}) || JSON.stringify(e) !== JSON.stringify(e0)) mutate('rang', r => { r.v = 1; r.w = w; if (e) r.e = e; }, { quiet: true });
  }, 1200);
}


function banner() {
  const t = Sync.saveErr === 'plein' ? 'Le stockage de cet appareil est plein ou bloqué : tes dernières saisies risquent de ne pas être gardées. Exporte tes données depuis les réglages.' : '';
  const b = $('#banner'); b.textContent = t; b.hidden = !t;
}


/* ---------- Claude dans la page (lecture de la photo d'un repas) ---------- */
const AI = { fn: null, lim: null, off: false };
async function initAI() {
  if (AUTONOME) { AI.fn = Cle.get() ? clientApi() : null; AI.lim = AI.fn ? { images: { maxCount: 4 } } : null; AI.off = false; if (AI.fn) majModeles(false); scheduleRender(); return; }
  try { const s = window.claude && window.claude.use ? await window.claude.use('sample') : null; if (!s) return; AI.fn = s; try { AI.lim = await s.limits(); } catch (e) { AI.lim = null; } scheduleRender(); }
  catch (e) { /* pas d'assistant dans cette vue */ }
}
const aiOk = () => !!AI.fn && !AI.off;
const aiImg = () => aiOk() && !!(AI.lim && AI.lim.images);
/* Lecture d'images et estimations : même appel dans Claude et sur le téléphone. `cote` réduit la photo avant l'envoi. */
async function aiJson(prompt, o) {
  o = o || {}; const p = { signal: o.signal };
  if (o.images && o.images.length) { const c = o.cote || (AUTONOME ? 1568 : 0); p.images = c ? await Promise.all(o.images.map(b => reduire(b, c))) : o.images; }
  return AI.fn.json(prompt, p);
}
async function reduire(blob, cote) {
  let bmp;
  try { bmp = await createImageBitmap(blob, { imageOrientation: 'from-image' }); } catch (e) { try { bmp = await createImageBitmap(blob); } catch (e2) { throw { code: 'image_rejected' }; } }
  const k = Math.min(1, cote / Math.max(bmp.width, bmp.height)), w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); cx.drawImage(bmp, 0, 0, w, h); if (bmp.close) bmp.close();
  return await new Promise((ok, ko) => cv.toBlob(b => (b ? ok(b) : ko({ code: 'image_rejected' })), 'image/jpeg', 0.86));
}

/* ---------- Sur le téléphone : appels directs à l'API de Claude, avec la clé de la personne ----------
   La clé n'est écrite que dans le stockage de cet appareil. Elle n'apparaît ni dans le code ni dans le dépôt. */
const API = { url: 'https://api.anthropic.com/v1/', version: '2026-10-21', secours: { precis: ['claude-sonnet-5-6', 'Claude Sonnet'], eco: ['claude-haiku-5-5', 'Claude Haiku'] } };
const Cle = {
  get() { try { return localStorage.getItem('tz1:cle') || ''; } catch (e) { return ''; } },
  set(v) { try { if (v) localStorage.setItem('tz1:cle', v); else localStorage.removeItem('tz1:cle'); return true; } catch (e) { return false; } },
};
const apiEntetes = cle => ({ 'content-type': 'application/json', 'x-api-key': cle, 'anthropic-version': API.version, 'anthropic-dangerous-direct-browser-access': 'true' });
async function apiErreur(r) {
  let m = ''; try { const j = await r.json(); m = String((j && j.error && j.error.message) || ''); } catch (e) { /* corps illisible */ }
  if (r.status === 401) return { code: /^CORS requests are not allowed/i.test(m) ? 'navigateur_bloque' : 'cle_invalide' };
  if (r.status === 402 || (r.status === 400 && /credit|spend limit|billing/i.test(m))) return { code: 'credit' };
  if (r.status === 403) return { code: 'cle_refusee' };
  if (r.status === 404) return { code: 'modele' };
  if (r.status === 413 || (r.status === 400 && /image/i.test(m))) return { code: 'image_rejected' };
  if (r.status === 429) return { code: 'rate_limited' };
  return { code: 'service' };
}
const reseau = e => (e && e.code ? e : e && e.name === 'AbortError' ? { code: 'cancelled' } : { code: 'hors_ligne' });
/* Les modèles changent avec le temps : on demande la liste à l'API et on garde le plus récent de chaque gamme. */
async function listerModeles(cle) {
  let r; try { r = await fetch(API.url + 'models?limit=100', { headers: apiEntetes(cle) }); } catch (e) { throw reseau(e); }
  if (!r.ok) throw await apiErreur(r);
  const j = await r.json(), out = { t: Date.now() };
  for (const m of (j && j.data) || []) {
    if (!m || (m.lifecycle && m.lifecycle !== 'active')) continue;
    const cap = m.capabilities || {}, niveau = m.line === 'sonnet' ? 'precis' : m.line === 'haiku' ? 'eco' : null;
    if (!niveau || out[niveau] || (cap.image_input && cap.image_input.supported === false)) continue;
    out[niveau] = { id: String(m.id), nom: String(m.display_name || m.id).slice(0, 40), effort: !!(cap.effort && cap.effort.low && cap.effort.low.supported) };
  }
  return out;
}
async function majModeles(force) {
  const vu = LS.get('tz1:modeles');
  if (!force && vu && Date.now() - (vu.t || 0) < 7 * 864e5) return vu;
  try { const m = await listerModeles(Cle.get()); LS.set('tz1:modeles', m); return m; } catch (e) { if (force) throw e; return vu; }
}
function niveauIA() { return (LS.get('tz1:ia') || {}).niveau === 'eco' ? 'eco' : 'precis'; }
function modeleCourant() { const n = niveauIA(), m = (LS.get('tz1:modeles') || {})[n]; return m && m.id ? m : { id: API.secours[n][0], nom: API.secours[n][1], effort: true }; }
async function apiMessage(corps, o, retente) {
  const cle = Cle.get(); if (!cle) throw { code: 'cle_invalide' };
  const m = modeleCourant(), body = Object.assign({ model: m.id, max_tokens: 6000 }, corps);
  delete body.effort;
  if (m.effort && corps.effort) body.output_config = { effort: corps.effort };     // la réflexion compte dans max_tokens et se paie comme la réponse
  let r; try { r = await fetch(API.url + 'messages', { method: 'POST', headers: apiEntetes(cle), body: JSON.stringify(body), signal: o && o.signal }); } catch (e) { throw reseau(e); }
  if (r.ok) return r;
  const err = await apiErreur(r);
  if (err.code === 'modele' && !retente) { try { await majModeles(true); } catch (e) { throw err; } return apiMessage(corps, o, true); }
  throw err;
}
async function lireFlux(r, onText) {
  const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', text = '', stop = null;
  for (;;) {
    const { done, value } = await rd.read(); if (done) break;
    buf = (buf + dec.decode(value, { stream: true })).replace(/\r\n/g, '\n');
    let i;
    while ((i = buf.indexOf('\n\n')) >= 0) {
      const bloc = buf.slice(0, i); buf = buf.slice(i + 2);
      for (const ligne of bloc.split('\n')) {
        if (!ligne.startsWith('data:')) continue;
        let ev; try { ev = JSON.parse(ligne.slice(5).trim()); } catch (e) { continue; }
        if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') { text += ev.delta.text; if (onText) onText({ text }); }
        else if (ev.type === 'message_delta' && ev.delta && ev.delta.stop_reason) stop = ev.delta.stop_reason;
        else if (ev.type === 'error') throw { code: 'service', text };
      }
    }
  }
  return { text, stop };
}
const base64De = blob => new Promise((ok, ko) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(',')[1] || ''); f.onerror = () => ko({ code: 'image_rejected' }); f.readAsDataURL(blob); });
function clientApi() {
  /* Même forme que l'assistant fourni par Claude : fn(tours, {onText, signal}) et fn.json(consigne, {images, signal}). */
  const fn = async (input, o) => {
    o = o || {}; const tours = [];
    for (const t of typeof input === 'string' ? [{ role: 'user', content: input }] : input) {     // deux tours de suite du même côté sont réunis
      const d = tours[tours.length - 1]; if (d && d.role === t.role) d.content += '\n\n' + t.content; else tours.push({ role: t.role, content: String(t.content) });
    }
    const r = await apiMessage({ messages: tours, stream: true, max_tokens: 3000, effort: 'low' }, o);    // conversation courte : effort bas, réponse rapide
    let res; try { res = await lireFlux(r, o.onText); } catch (e) { throw reseau(e); }
    if (res.stop === 'refusal') throw { code: 'refused', text: res.text };
    return { text: res.text, truncated: res.stop === 'max_tokens' };
  };
  fn.json = async (prompt, o) => {
    o = o || {}; const content = [];
    for (const b of o.images || []) content.push({ type: 'image', source: { type: 'base64', media_type: /^image\/(png|gif|webp)$/.test(b.type) ? b.type : 'image/jpeg', data: await base64De(b) } });
    content.push({ type: 'text', text: prompt });
    const r = await apiMessage({ messages: [{ role: 'user', content }] }, o);
    let j; try { j = await r.json(); } catch (e) { throw reseau(e); }
    if (j.stop_reason === 'refusal') throw { code: 'refused' };
    const txt = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join(''), a = txt.indexOf('{'), z = txt.lastIndexOf('}');
    if (a < 0 || z <= a) throw { code: 'invalid_json' };
    try { return JSON.parse(txt.slice(a, z + 1)); } catch (e) { throw { code: 'invalid_json' }; }
  };
  return fn;
}

function aiErr(e) {
  const c = e && e.code;
  if (c === 'cle_invalide') return 'Ta clé API n’est pas acceptée. Vérifie-la dans les réglages.';
  if (c === 'cle_refusee') return 'Cette clé API n’a pas le droit d’utiliser ce modèle. Vérifie-la dans la console Claude.';
  if (c === 'navigateur_bloque') return 'Ton compte API refuse les appels faits depuis un navigateur. Ce réglage se change dans la console Claude.';
  if (c === 'credit') return 'Ton compte API n’a plus de crédit. Recharge-le dans la console Claude.';
  if (c === 'hors_ligne') return 'Pas de connexion. Réessaie quand le réseau revient.';
  if (c === 'modele') return 'Ce modèle n’est plus proposé. Ouvre les réglages pour actualiser la liste.';
  if (c === 'service') return 'Le service ne répond pas. Réessaie dans un instant.';
  if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(c)) { AI.off = true; scheduleRender(); return 'L’assistant n’est pas disponible dans cette vue.'; }
  if (c === 'images_unavailable') { if (AI.lim) AI.lim.images = null; return 'La lecture d’images n’est pas disponible ici. Saisis les valeurs à la main.'; }
  if (c === 'rate_limited') return e.reason === 'usage_limit' ? 'Tu as atteint ta limite d’utilisation de Claude. Réessaie plus tard.' : 'Trop de demandes à la fois. Réessaie dans un instant.';
  if (c === 'session_expired') return 'Ta session a expiré. Reconnecte-toi à Claude puis réessaie.';
  if (c === 'image_rejected') return 'Cette image n’est pas lisible. Essaie une photo plus nette ou une capture d’écran.';
  if (c === 'refused') return 'Claude n’a pas pu traiter cette demande. Reformule-la.';
  if (c === 'invalid_json') return 'La lecture n’a pas abouti. Réessaie, ou saisis les valeurs à la main.';
  if (c === 'cancelled') return '';
  return 'Le service ne répond pas. Réessaie dans un instant.';
}

/* ---------- Rendu ---------- */
const TABS = [['accueil', 'Accueil', 'house', 'Tizi Ana'], ['repas', 'Repas', 'utensils', 'Mes repas'], ['taches', 'Tâches', 'list-checks', 'Mes tâches'], ['chansons', 'Chansons', 'music', 'Mes chansons'], ['moi', 'Moi', 'user', 'Mon espace']];
let rT = 0, rPending = false;
function scheduleRender(ms) { clearTimeout(rT); rT = setTimeout(render, ms || 0); }
function typing() { const a = document.activeElement; return !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'checkbox' && $('#view').contains(a); }
document.addEventListener('focusout', () => { if (rPending) scheduleRender(140); });
/* Règle de la maison : rien ne bouge à l'écran entre l'appui et le relâché d'un doigt. Après une saisie, le rendu attend donc la fin du geste. */

function chrome(on) {
  $('#tabs').hidden = !on; $('#gear').hidden = !on;
  const eb = $('#etoiles');
  $('.bar').classList.toggle('nu', !on);
  if (!on) { $('#title').textContent = 'Tizi Ana'; eb.hidden = true; return; }
  const t = TABS.find(x => x[0] === UI.tab) || TABS[0];
  $('#title').textContent = t[3];
  eb.hidden = !TOUR;
  if (TOUR) { eb.innerHTML = ETOILE + '<b class="num">' + nf(TOUR.etoiles) + '</b>'; eb.setAttribute('aria-label', pl(TOUR.etoiles, 'étoile', 'étoiles') + ' à dépenser. Ouvrir la garde-robe'); }
  for (const b of $$('#tabs button')) { if (b.dataset.tab === UI.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }
}
const cibleEau = () => TG.eau;


function render() {
  if (typing()) { rPending = true; return; }
  rPending = false; TODAY = isoOf(new Date());
  const v = $('#view'), sc = $('#scroll');
  if (!S.profile) {
    chrome(false);
    const attente = Sync.mode === 'boot';
    appliquerAmbiance();
    v.innerHTML = attente ? '<div class="load"><i></i><p>Chargement de tes données…</p></div>' : viewBienvenue();
    return;
  }
  TG = computeTargets(S.profile, S.body, TODAY);
  TOUR = TG ? tourEtat(S, TODAY, TG.eau) : null; suiviTour();
  SERIES = TOUR ? { eau: serieEau(S.days, TODAY, cibleEau, (S.rang || {}).e, true), crea: serieCrea(TOUR.w, TODAY) } : null; suiviSeries();
  appliquerAmbiance();
  chrome(true);
  const y = sc.scrollTop;
  v.innerHTML = TG ? (VIEWS[UI.tab] || VIEWS.accueil)() : '<p class="empty">Il manque une pesée pour calculer tes repères.</p><button class="btn" data-a="mesure">Noter une pesée</button>';
  mount(v);
  heureVu = heureSigne();
  sc.scrollTop = UI.top ? 0 : y; UI.top = false;
  feterSalle();
  if (AUTONOME) RAPPELS.noter();
}
function mount(root) {
  for (const el of $$('[data-tape]', root)) mountTape(el);
  for (const el of $$('[data-chart]', root)) { const f = CHARTS[el.dataset.chart]; if (f) f(el); }
}
let rsT = 0;
window.addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => { if (!typing()) mount($('#view')); }, 200); });

function go(tab) {
  UI.top = true;
  if (AUTONOME) { try { history.replaceState(history.state, '', '#' + tab); } catch (e) { /* adresse non modifiable */ } UI.tab = tab; render(); return; }      // appli installée : les rubriques n'empilent pas d'historique
  if (location.hash.replace('#', '') === tab) { UI.tab = tab; render(); return; }
  try { location.hash = tab; } catch (e) { UI.tab = tab; render(); }
  setTimeout(() => { if (UI.tab !== tab) { UI.tab = tab; render(); } }, 80);      // si la vue ne transmet pas le changement d'ancre
}
window.addEventListener('hashchange', () => { const h = location.hash.replace('#', ''); if (TABS.some(t => t[0] === h) && h !== UI.tab) { UI.tab = h; UI.top = true; if (SHEET) closeSheet(true, true); render(); } });
ACTIONS.go = el => { if (el.dataset.sub) UI[el.dataset.tab] = el.dataset.sub; go(el.dataset.tab); };
ACTIONS.sub = el => { UI[el.dataset.k] = el.dataset.v; render(); };

/* ---------- Feuilles, messages ---------- */
/* Appli installée : le bouton Retour du téléphone ferme la feuille ouverte au lieu de quitter l'appli. */
let retourFeuille = false, retourEnCours = false;      // retourEnCours : l'appli vient de demander un retour d'historique, qui n'est pas encore arrivé
function openSheet(name, p) {
  SHEET = Object.assign({ name }, p || {}); renderSheet();
  if (AUTONOME && !retourFeuille) { try { history.pushState({ feuille: 1 }, ''); retourFeuille = true; } catch (e) { /* historique indisponible */ } }
}
function closeSheet(silent, parRetour) {
  if (!SHEET) return;
  if (SHEET.url) { try { URL.revokeObjectURL(SHEET.url); } catch (e) { /* rien */ } }
  if (SHEET.ctl) { try { SHEET.ctl.abort(); } catch (e) { /* rien */ } }
  if (ENREG) arreterMicro();
  if (DICTEE) { try { DICTEE.abort(); } catch (e) { /* rien */ } }
  SHEET = null; renderSheet(); if (!silent) scheduleRender();
  if (!retourFeuille) return;
  if (parRetour) retourFeuille = false;
  else setTimeout(() => { if (!SHEET && retourFeuille) { retourFeuille = false; retourEnCours = true; setTimeout(() => { retourEnCours = false; }, 600); try { history.back(); } catch (e) { retourEnCours = false; } } }, 0);    // sauf si une autre feuille s'est ouverte entre-temps
}
window.addEventListener('popstate', () => { retourEnCours = false; if (retourFeuille && SHEET) closeSheet(false, true); else if (!SHEET) retourFeuille = false; });
function renderSheet() {
  const root = $('#sheets'), old = $('.sheet-b', root), y = old && root.dataset.n === (SHEET && SHEET.name + (SHEET.etape || '')) ? old.scrollTop : 0;
  if (!SHEET || !SHEETS[SHEET.name]) { root.innerHTML = ''; root.dataset.n = ''; return; }
  const c = SHEETS[SHEET.name](SHEET);
  root.dataset.n = SHEET.name + (SHEET.etape || '');
  root.innerHTML = '<div class="scrim" data-a="close"></div><section class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(c.t) + '"><header class="sheet-h">'
    + (c.back ? '<button class="ibtn" data-a="' + c.back + '" aria-label="Retour">' + ic('chevron-left') + '</button>' : '')
    + '<h2>' + esc(c.t) + '</h2><button class="ibtn" data-a="close" aria-label="Fermer">' + ic('x') + '</button></header><div class="sheet-b">' + c.h + '</div>'
    + (c.f ? '<footer class="sheet-f">' + c.f + '</footer>' : '') + '</section>';
  mount(root);
  const nb = $('.sheet-b', root); if (nb) nb.scrollTop = y;
}
ACTIONS.close = () => closeSheet();
let toastT = 0;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), clamp(1200 + String(t).length * 50, 2600, 6000)); }      // un message plus long reste plus longtemps
/* Horaires des repas : l'heure qu'il est, où en sont les repas d'aujourd'hui, et la ligne à afficher sous un repas prévu. */
const nowMin = () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); };
const etatDuJour = d => (d === TODAY && S.profile ? etatRepas(S.days[d], planJour(d), heuresDe(S.profile), nowMin()) : null);
const quandLigne = e => { const q = e ? quandRepas(e, nowMin()) : null; return q ? '<span class="quand q-' + q.ton + '" data-s="' + e.s + '">' + ic('clock', 's') + '<span>' + esc(q.t) + '</span></span>' : ''; };
/* Journée décalée par un repas tardif : la suite prévue, en une note. */
const NOMS_REPAS = { pdj: 'petit-déjeuner', dej: 'déjeuner', col: 'collation', din: 'dîner' };
const decaleNote = er => { const t = planTexte(er, NOMS_REPAS); return t ? '<p class="decale">' + ic('clock', 's') + '<span>' + esc(t) + '</span></p>' : ''; };
/* L'heure avance : chaque minute, les lignes d'horaire se mettent à jour sur place. L'écran n'est redessiné que si un repas change d'état
   (le délai est écoulé, l'heure limite est passée), et jamais pendant un geste : rien ne bouge sous le doigt. */
const heureSigne = () => { const er = etatDuJour(TODAY); return er ? SLOTS.map(s => (er.slots[s] || {}).etat).join() + '>' + er.prochain + '>' + planTexte(er, NOMS_REPAS) : ''; };
const heureVue = () => !SHEET && !!S.profile && !!TG && (UI.tab === 'accueil' || (UI.tab === 'repas' && UI.repas === 'journal' && !UI.jour));
let heureVu = '', doigt = false, defile = 0, heureT = 0;
function heureTic() {
  clearTimeout(heureT);
  if (document.hidden || !heureVue()) return;
  const er = etatDuJour(TODAY); if (!er) return;
  if (heureSigne() !== heureVu) { if (doigt || typing() || Date.now() - defile < 600) heureT = setTimeout(heureTic, 1500); else scheduleRender(); return; }
  const now = nowMin();
  for (const el of document.querySelectorAll('#view .quand[data-s]')) { const q = quandRepas(er.slots[el.dataset.s], now); if (q && el.lastChild) el.lastChild.textContent = q.t; }
}
/* Demande de confirmation, dans la page. */
function confirmer(t, texte, oui, cb) { openSheet('confirm', { t, texte, oui, cb }); }
SHEETS.confirm = s => ({ t: s.t, h: '<p style="padding:10px 0">' + esc(s.texte) + '</p>', f: '<button class="btn line" data-a="close">Annuler</button><button class="btn" data-a="confirm-oui">' + esc(s.oui) + '</button>' });
ACTIONS['confirm-oui'] = () => { const cb = SHEET && SHEET.cb; closeSheet(true); if (cb) cb(); scheduleRender(); };

/* ---------- Petits composants ---------- */
const fld = (id, label, val, o) => { o = o || {}; return '<div class="f"><label for="' + id + '">' + label + '</label><input class="in" id="' + id + '" name="' + id + '" type="' + (o.type || 'text') + '"' + (o.mode ? ' inputmode="' + o.mode + '"' : '') + ' value="' + esc(val == null ? '' : val) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.max ? ' max="' + o.max + '"' : '') + (o.min ? ' min="' + o.min + '"' : '') + (o.list ? ' list="' + o.list + '"' : '') + (o.c ? ' data-c="' + o.c + '"' : '') + (o.i ? ' data-i="' + o.i + '"' : '') + ' autocomplete="off">' + (o.hint ? '<span class="hint">' + o.hint + '</span>' : '') + '</div>'; };
const sel = (id, label, val, opts, c) => '<div class="f"><label for="' + id + '">' + label + '</label><select class="in" id="' + id + '" name="' + id + '"' + (c ? ' data-c="' + c + '"' : '') + '>' + opts.map(o => '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></div>';
const seg = (k, opts) => '<div class="seg" role="group">' + opts.map(o => '<button data-a="sub" data-k="' + k + '" data-v="' + o[0] + '" aria-pressed="' + (UI[k] === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
const TON = { ok: ['circle-check', 't-ok'], info: ['info', 't-info'], warn: ['triangle-alert', 't-warn'], crit: ['circle-alert', 't-crit'] };
const pill = (ton, txt) => '<span class="pill ' + TON[ton][1] + '">' + ic(TON[ton][0]) + esc(txt) + '</span>';
/* Exemples affichés entre parenthèses sous chaque famille de nutriments, pour savoir de quoi on parle. */
const EX_MACRO = { 'Protéines': 'viande, poisson, œufs, yaourt', 'Glucides': 'pain, riz, pâtes, fruits', 'Lipides': 'huile, beurre, fromage, noix' };
function meterRow(label, val, cible, unit, color) {
  const pct = cible ? clamp(val / cible * 100, 0, 100) : 0;
  return '<div class="mrow"><div class="mrow-h"><span><i class="sw" style="background:' + color + '"></i>' + label + (EX_MACRO[label] ? '<small class="ex">(' + EX_MACRO[label] + ')</small>' : '') + '</span><span class="num"><b>' + nf(Math.round(val)) + '</b> sur ' + nf(cible) + ' ' + unit + '</span></div>'
    + '<span class="meter" style="--c:' + color + ';--v:' + pct.toFixed(1) + '" role="img" aria-label="' + label + ' : ' + nf(Math.round(val)) + ' sur ' + nf(cible) + ' ' + unit + '"><i></i></span></div>';
}
function typeOf() { return 'repos'; }          // pas de jours de séance ici : la même cible tous les jours
function planJour(d) { const day = S.days[d] || {}; return appliquerAj(buildDay(S.plan, jourKey(d), 'repos', TG.repos, day.sans), day.aj); }

/* Résumé des apports : énergie restante, répartition, puis une jauge par macronutriment. */
function apports(tot, cj) {
  const reste = Math.round(cj.k - tot.k), pct = clamp(tot.k / cj.k * 100, 0, 100), haut = tot.k > cj.k * 1.1;
  let h = '<div class="energy"><p class="energy-n">';
  h += reste >= 0 ? '<b class="big num">' + nf(reste) + '</b><span>kcal restantes</span>' : '<b class="big num">' + nf(-reste) + '</b><span>kcal au-dessus de la cible</span>';
  h += '</p><p class="sub num">' + nf(Math.round(tot.k)) + ' mangées sur ' + nf(cj.k) + (haut ? ' ' + pill('warn', 'au-dessus de la cible') : '') + '</p>';
  h += '<span class="meter thick" style="--v:' + pct.toFixed(1) + (haut ? ';--c:var(--serious)' : '') + '" role="img" aria-label="Énergie : ' + nf(Math.round(tot.k)) + ' sur ' + nf(cj.k) + ' kcal"><i></i></span></div>';
  const kp = tot.p * 4, kg = tot.g * 4, kl = tot.l * 9, kt = kp + kg + kl;
  if (kt > 20) h += '<div class="split" role="img" aria-label="Répartition de l’énergie : protéines ' + Math.round(kp / kt * 100) + ' %, glucides ' + Math.round(kg / kt * 100) + ' %, lipides ' + Math.round(kl / kt * 100) + ' %">'
    + '<i style="flex:' + kp.toFixed(0) + ';background:var(--s1)"></i><i style="flex:' + kg.toFixed(0) + ';background:var(--s2)"></i><i style="flex:' + kl.toFixed(0) + ';background:var(--s3)"></i></div>';
  h += '<div class="mlist">' + meterRow('Protéines', tot.p, cj.p, 'g', 'var(--s1)') + meterRow('Glucides', tot.g, cj.g, 'g', 'var(--s2)') + meterRow('Lipides', tot.l, cj.l, 'g', 'var(--s3)') + '</div>';
  return h;
}
function eauBloc(d, day, cj) {
  const ml = (day && day.eau) || 0, n = Math.round(cj.eau / 250);
  let h = '<div class="water"><div class="mrow-h"><span>Eau</span><span class="num"><b>' + nf(ml / 1000, 2).replace(/,?0+$/, '') + ' L</b> sur ' + nf(cj.eau / 1000, 1) + ' L</span></div><div class="glasses" role="group" aria-label="Verres d’eau de 25 cl">';
  for (let i = 1; i <= n; i++) h += '<button class="glass" data-a="eau" data-d="' + d + '" data-n="' + i + '" aria-pressed="' + (ml >= i * 250) + '" aria-label="' + i + ' verre' + (i > 1 ? 's' : '') + '"></button>';
  return h + '</div><span class="hint">Un verre vaut 25 cl. Touche le dernier verre plein pour le retirer.</span></div>';
}
ACTIONS.eau = el => { const d = el.dataset.d, n = +el.dataset.n, cible = cibleEau(d), avant = (S.days[d] && S.days[d].eau) || 0; let apres = avant; if (mutate('days/' + d, day => { const cur = day.eau || 0; apres = day.eau = cur === n * 250 ? (n - 1) * 250 : n * 250; day.ec = cible; }) && avant < cible && apres >= cible) toast('Cible d’eau atteinte'); };      // ec : la cible de ce jour-là, gardée pour la série et les applaudissements

/* ---------- Mètre ruban ---------- */
let tapeVu = false;
function drawTape(el, o) {
  const W = Math.max(240, el.clientWidth || 328), top = 15, th = 40, H = top + th + 22;
  const vals = [o.start, o.cur, o.goal].filter(v => v != null);
  let lo = Math.min(...vals), hi = Math.max(...vals); const span = Math.max(hi - lo, o.min || 2); const c = (lo + hi) / 2; lo = Math.min(lo, c - span / 2) - span * 0.1; hi = Math.max(hi, c + span / 2) + span * 0.1;
  const rev = o.goal != null && o.start != null ? o.goal < o.start : true;
  const X = v => (rev ? hi - v : v - lo) / (hi - lo) * W, px = W / (hi - lo);
  const pas = [0.1, 0.2, 0.5, 1, 2, 5, 10].find(p => p * px >= 5) || 10, gros = [1, 2, 5, 10, 20, 50].find(p => p * px >= 36) || 50;
  let g = '<rect class="body" x="0" y="' + top + '" width="' + W + '" height="' + th + '" rx="4"/>';
  if (o.start != null && o.cur != null && Math.abs(X(o.start) - X(o.cur)) > 1) { const a = Math.min(X(o.start), X(o.cur)), b = Math.max(X(o.start), X(o.cur)); g += '<rect class="done" x="' + a.toFixed(1) + '" y="' + top + '" width="' + (b - a).toFixed(1) + '" height="' + th + '"/>'; }
  for (let i = Math.ceil(lo / pas); i * pas <= hi; i++) {
    const v = +(i * pas).toFixed(2), x = X(v); if (x < 3 || x > W - 3) continue;
    const maj = Math.abs(v / gros - Math.round(v / gros)) < 1e-6, mid = !maj && Math.abs(v * 2 / gros - Math.round(v * 2 / gros)) < 1e-6;
    g += '<line class="tk" x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + top + '" y2="' + (top + (maj ? 15 : mid ? 10 : 6)) + '"/>';
    if (maj && x > 12 && x < W - 12) g += '<text class="tn" x="' + x.toFixed(1) + '" y="' + (top + 30) + '" text-anchor="middle">' + nf(v) + '</text>';
  }
  const rep = (v, t) => { const x = X(v), a = x < 70 ? 'start' : x > W - 70 ? 'end' : 'middle'; return '<line class="mk" x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + (top + th - 9) + '" y2="' + (top + th + 5) + '"/><text class="ml" x="' + x.toFixed(1) + '" y="' + (H - 3) + '" text-anchor="' + a + '">' + t + '</text>'; };
  const loin = o.start != null && o.goal != null ? Math.abs(X(o.start) - X(o.goal)) > 150 : true;
  if (o.start != null && (loin || o.goal == null)) g += rep(o.start, 'Départ ' + nf(o.start, 1));
  if (o.goal != null) g += rep(o.goal, 'Objectif ' + nf(o.goal, 1));
  const xc = o.cur != null ? X(o.cur) : null, x0 = o.start != null && !tapeVu ? X(o.start) : xc;
  if (xc != null) g += '<path class="ptr" d="M-8,0 L8,0 L0,13 Z" style="transform:translate(' + x0.toFixed(1) + 'px,3px)"/>';
  el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.label) + '">' + g + '</svg>';
  if (xc != null && x0 !== xc) requestAnimationFrame(() => requestAnimationFrame(() => { const p = $('.ptr', el); if (p) p.style.transform = 'translate(' + xc.toFixed(1) + 'px,3px)'; }));
  tapeVu = true;
}
function depart(champ) { const a = serie(S.body, champ); if (!a.length) return null; const d0 = S.profile.depart; return (d0 && a.find(x => x.d >= d0)) || a[0]; }
function mountTape(el) {
  const k = el.dataset.tape, champ = k === 'taille' ? 't' : 'p', a = serie(S.body, champ); if (!a.length) return;
  const st = depart(champ), cur = a[a.length - 1], obj = (S.profile.obj || {})[k === 'taille' ? 'taille' : 'poids'];
  const u = k === 'taille' ? 'cm' : 'kg';
  drawTape(el, { start: st.v, cur: cur.v, goal: obj || null, min: k === 'taille' ? 4 : 2, label: (k === 'taille' ? 'Tour de taille' : 'Poids') + ' : départ ' + nf(st.v, 1) + ' ' + u + ', actuel ' + nf(cur.v, 1) + ' ' + u + (obj ? ', objectif ' + nf(obj, 1) + ' ' + u : '') });
}

/* ---------- Graphiques ---------- */
const CHARTS = {};
function ticksY(lo, hi, n) {
  const brut = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log10(brut))), f = brut / p, st = (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p, a = [];
  for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + 1e-9; v += st) a.push(+v.toFixed(6));
  return a;
}
const fmtTick = v => (v < 0 ? '−' : '') + nf(Math.abs(v), Math.abs(v % 1) > 1e-6 ? 1 : 0);
function tableVue(el, tetes, lignes) {
  const d = document.createElement('details'); d.className = 'tbl';
  const s = document.createElement('summary'); s.textContent = 'Voir les valeurs'; d.appendChild(s);
  const w = document.createElement('div'); w.className = 'tscroll'; const t = document.createElement('table');
  const tr = t.insertRow(); for (const x of tetes) { const th = document.createElement('th'); th.textContent = x; tr.appendChild(th); }
  for (const l of lignes) { const r = t.insertRow(); for (const x of l) r.insertCell().textContent = x; }
  w.appendChild(t); d.appendChild(w); el.appendChild(d);
}
function infobulle(el, x, lignes, titre) {
  let t = $('.tip', el); if (!t) { t = document.createElement('div'); t.className = 'tip'; el.appendChild(t); }
  t.textContent = '';
  const h = document.createElement('div'); h.textContent = titre; t.appendChild(h);
  for (const l of lignes) { const r = document.createElement('div'); if (l.c) { const k = document.createElement('i'); k.style.background = l.c; r.appendChild(k); } const b = document.createElement('b'); b.textContent = l.v; r.appendChild(b); r.appendChild(document.createTextNode(' ' + l.n)); t.appendChild(r); }
  const w = el.clientWidth, half = t.offsetWidth / 2; t.style.left = clamp(x, half + 2, w - half - 2) + 'px';
}
/* Courbe dans le temps. series : [{name, color, pts:[{x: numéro de jour, y}], line, faint}] */
function lineChart(el, cfg) {
  el.textContent = '';
  const ser = cfg.series.filter(s => s.pts.length); if (!ser.length) return;
  const W = Math.max(240, el.clientWidth || 328), H = cfg.h || 200, fmt = cfg.fmt || (v => nf(v, 1));
  const traces = ser.filter(s => s.line !== false);
  const m = { l: 40, r: 14 + Math.max(0, ...traces.map(s => fmt(s.pts[s.pts.length - 1].y).length)) * 7.4, t: 14, b: 24 };
  const xs = [...new Set(ser.flatMap(s => s.pts.map(p => p.x)))].sort((a, b) => a - b);
  let x0 = xs[0], x1 = xs[xs.length - 1]; if (x1 === x0) { x0 -= 3; x1 += 3; }
  const yv = ser.flatMap(s => s.pts.map(p => p.y)).concat((cfg.refs || []).map(r => r.y)); if (cfg.band) yv.push(cfg.band.lo, cfg.band.hi);
  let y0 = Math.min(...yv), y1 = Math.max(...yv); const pad = (y1 - y0) * 0.16 || Math.max(0.5, Math.abs(y1) * 0.01); y0 -= pad; y1 += pad;
  const X = x => m.l + (x - x0) / (x1 - x0) * (W - m.l - m.r), Y = y => m.t + (y1 - y) / (y1 - y0) * (H - m.t - m.b);
  let g = '';
  for (const t of ticksY(y0, y1, 4)) g += '<line class="gr" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(t).toFixed(1) + '" y2="' + Y(t).toFixed(1) + '"/><text x="' + (m.l - 7) + '" y="' + (Y(t) + 4).toFixed(1) + '" text-anchor="end">' + fmtTick(t) + '</text>';
  if (cfg.band) g += '<rect x="' + m.l + '" y="' + Y(cfg.band.hi).toFixed(1) + '" width="' + (W - m.l - m.r) + '" height="' + (Y(cfg.band.lo) - Y(cfg.band.hi)).toFixed(1) + '" fill="var(--ink2)" opacity=".13"/><text x="' + (m.l + 5) + '" y="' + (Y(cfg.band.hi) + 13).toFixed(1) + '">' + esc(cfg.band.label) + '</text>';
  const xt = xs.length > 2 ? [xs[0], xs[Math.floor(xs.length / 2)], xs[xs.length - 1]] : xs;
  [...new Set(xt)].forEach((x, i, a) => { g += '<text x="' + X(x).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="' + (i === 0 ? 'start' : i === a.length - 1 ? 'end' : 'middle') + '">' + esc(fmtJ(isoOf(new Date(x * 864e5)))) + '</text>'; });
  g += '<line class="ax" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + (H - m.b) + '" y2="' + (H - m.b) + '"/>';
  for (const r of cfg.refs || []) g += '<line class="ref" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(r.y).toFixed(1) + '" y2="' + Y(r.y).toFixed(1) + '"/><text x="' + (W - m.r) + '" y="' + (Y(r.y) - 5).toFixed(1) + '" text-anchor="end">' + esc(r.label) + '</text>';
  for (const s of ser) {
    const P = s.pts.map(p => [X(p.x), Y(p.y)]);
    if (s.line === false) { for (const q of P) g += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="2.5" fill="var(--base)"/>'; continue; }
    const dpath = P.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('');
    if (s.dash) {                                       // ligne de repère (le plan) : tirets neutres, sans points
      if (P.length > 1) g += '<path d="' + dpath + '" fill="none" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="6 5" stroke-linecap="round"/>';
      const f = P[P.length - 1]; g += '<text class="end" x="' + (f[0] + 7).toFixed(1) + '" y="' + (f[1] + 4).toFixed(1) + '">' + fmt(s.pts[s.pts.length - 1].y) + '</text>';
      continue;
    }
    if (cfg.area && traces.filter(t => !t.dash).length === 1 && P.length > 1) g += '<path d="' + dpath + 'L' + P[P.length - 1][0].toFixed(1) + ',' + (H - m.b) + 'L' + P[0][0].toFixed(1) + ',' + (H - m.b) + 'Z" fill="' + s.color + '" opacity=".1"/>';
    if (P.length > 1) g += '<path d="' + dpath + '" fill="none" stroke="' + s.color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
    if (P.length <= 16) for (const q of P.slice(0, -1)) g += '<circle class="dot" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="3.5" fill="' + s.color + '"/>';
    const e = P[P.length - 1];
    g += '<circle class="dot" cx="' + e[0].toFixed(1) + '" cy="' + e[1].toFixed(1) + '" r="5" fill="' + s.color + '"/><text class="end" x="' + (e[0] + 9).toFixed(1) + '" y="' + (e[1] + 4).toFixed(1) + '">' + fmt(s.pts[s.pts.length - 1].y) + '</text>';
  }
  g += '<line class="cross" y1="' + m.t + '" y2="' + (H - m.b) + '" visibility="hidden"/><rect class="hit" x="' + m.l + '" y="0" width="' + (W - m.l - m.r) + '" height="' + H + '" fill="transparent"/>';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('role', 'img'); svg.setAttribute('tabindex', '0'); svg.setAttribute('aria-label', cfg.label || 'Graphique');
  svg.innerHTML = g; el.appendChild(svg);
  if (ser.length > 1) { const lg = document.createElement('div'); lg.className = 'legend'; for (const s of ser) { const sp = document.createElement('span'); const k = document.createElement('i'); if (s.dash) k.className = 'tir'; else k.style.background = s.line === false ? 'var(--base)' : s.color; sp.appendChild(k); sp.appendChild(document.createTextNode(s.name)); lg.appendChild(sp); } el.appendChild(lg); }
  let idx = -1; const cross = $('.cross', svg);
  const montrer = i => {
    idx = clamp(i, 0, xs.length - 1); const x = xs[idx], px = X(x);
    cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.setAttribute('visibility', 'visible');
    infobulle(el, px / W * el.clientWidth, ser.map(s => { const p = s.pts.find(q => q.x === x); return p ? { c: s.dash ? 'var(--ink2)' : s.line === false ? 'var(--base)' : s.color, v: fmt(p.y) + (cfg.unit ? ' ' + cfg.unit : ''), n: s.name } : null; }).filter(Boolean), fmtJ(isoOf(new Date(x * 864e5)), { weekday: 'short', day: 'numeric', month: 'short' }));
  };
  const cacher = () => { cross.setAttribute('visibility', 'hidden'); const t = $('.tip', el); if (t) t.remove(); idx = -1; };
  const proche = ev => { const r = svg.getBoundingClientRect(), vx = (ev.clientX - r.left) / r.width * W; let b = 0, bd = 1e9; xs.forEach((x, i) => { const d = Math.abs(X(x) - vx); if (d < bd) { bd = d; b = i; } }); montrer(b); };
  svg.addEventListener('pointermove', proche); svg.addEventListener('pointerdown', proche); svg.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') cacher(); });
  svg.addEventListener('blur', cacher);
  svg.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') { montrer(idx < 0 ? xs.length - 1 : idx + 1); ev.preventDefault(); } else if (ev.key === 'ArrowLeft') { montrer(idx < 0 ? xs.length - 1 : idx - 1); ev.preventDefault(); } else if (ev.key === 'Escape') cacher(); });
  tableVue(el, ['Date'].concat(ser.map(s => s.name + (cfg.unit ? ' (' + cfg.unit + ')' : ''))), xs.slice().reverse().map(x => [fmtJ(isoOf(new Date(x * 864e5)), { day: 'numeric', month: 'short', year: 'numeric' })].concat(ser.map(s => { const p = s.pts.find(q => q.x === x); return p ? fmt(p.y) : ''; }))));
}

/* =====================================================================
   Ce qu'il reste à manger aujourd'hui
   ===================================================================== */
const liste = a => (a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a[0] || '');

/* Après ce qui a été noté aujourd'hui : ce qu'il reste, et les repas à venir adaptés si besoin. */
function resteBloc(d) {
  if (d !== TODAY || !TG) return '';
  const day = S.days[d], cj = cibleJour(TG, typeOf(d)), pj = planJour(d), r = resteDuJour(day, pj, cj);
  if (r.cas === 'debut') return '';
  const noms = liste(r.aVenir.map(s => SLOTS_L[s].toLowerCase())), plusieurs = r.aVenir.length > 1, adapte = !!(day && day.aj && pj.aj);
  let t, p, corps = '';
  const nomSaute = r.sautes.length > 1 ? 'les repas sautés' : r.sautes.length ? 'le ' + SLOTS_L[r.sautes[0]].toLowerCase() + ' sauté' : '', marge = r.cas === 'marge' && r.sautes.length > 0, sauteP = r.sautes.length > 0 && r.protManque > 15;
  if (r.cas === 'fini') {
    if (r.reste >= -60) { t = 'Journée bouclée'; p = r.reste > 150 ? 'Il te reste ' + nf(Math.round(r.reste)) + ' kcal. Si tu as encore faim, un fruit ou un skyr passent sans problème.' : 'Tu termines dans ta cible.'; }
    else { t = 'Journée au-dessus de la cible'; p = 'Tu dépasses de ' + nf(r.depasse) + ' kcal. Rien à rattraper : un jour au-dessus ne change pas la tendance. Reprends simplement ton plan demain.'; }
  } else if (r.cas === 'ok' || r.cas === 'marge') {
    t = 'Pour finir la journée';
    p = 'Il te reste ' + nf(Math.round(r.reste)) + ' kcal et ' + (plusieurs ? 'tes repas à venir (' + noms + ') en comptent ' : 'ton ' + noms + ' en compte ') + nf(Math.round(r.prevu)) + '. '
      + (r.cas === 'marge' && r.sautes.length ? 'Avec ' + nomSaute + ', il te manquera environ ' + nf(Math.round(r.reste - r.prevu)) + ' kcal' + (r.protManque > 15 ? ' et ' + nf(Math.round(r.protManque)) + ' g de protéines' : '') + ' ce soir : ajoute des œufs, un skyr, du poisson ou du blanc de poulet à un repas.'
        : r.cas === 'marge' ? 'Tu gardes environ ' + nf(Math.round(r.reste - r.prevu)) + ' kcal de marge : un fruit ou un skyr en plus si tu as faim.' : r.prevu - r.reste > 20 ? 'Tu termines dans ta cible, à ' + nf(Math.round(r.prevu - r.reste)) + ' kcal près.' : 'Tu termines dans ta cible.');
  } else {
    t = r.cas === 'ajuste' ? 'Ce que tu peux encore manger' : 'Journée un peu au-dessus';
    p = (r.reste > 0 ? 'Il te reste ' + nf(Math.round(r.reste)) + ' kcal pour ' + (plusieurs ? 'tes repas à venir (' + noms + '), qui en comptent ' : 'ton ' + noms + ', qui en compte ') + nf(Math.round(r.prevu)) + '. ' : 'Ta cible du jour est atteinte, et il reste ' + (plusieurs ? 'des repas prévus (' + noms + '). ' : 'ton ' + noms + '. '))
      + (r.cas === 'ajuste' ? 'Avec des féculents allégés, tu termines dans ta cible' + (r.depasse > 20 ? ', à ' + nf(r.depasse) + ' kcal près' : '') + ', sans toucher aux protéines ni aux légumes.' : (r.aj ? 'Même avec des féculents allégés, la' : 'La') + ' journée finira environ ' + nf(r.depasse) + ' kcal au-dessus. Ce n’est pas grave : garde tes repas, sans en sauter, et reprends ton plan demain.');
    if (r.lignes.length) corps += '<ul>' + r.lignes.map(l => '<li>' + SLOTS_L[l.s] + ' : ' + (l.apres > 0 ? esc(F[l.f].n.toLowerCase()) + ', ' + esc(qtyText(l.f, l.apres)) + ' au lieu de ' + esc(qtyText(l.f, l.avant)) : 'sans ' + esc(F[l.f].n.toLowerCase()) + ' cette fois (' + esc(qtyText(l.f, l.avant)) + ' prévu)') + '</li>').join('') + '</ul>';
    if (r.aj) corps += '<div class="acts"><button class="btn sm" data-a="aj-ok">Adapter mes repas</button></div>';
  }
  if (r.aVenir.length && r.protReste > 25 && !marge && !sauteP) p += ' Il te manque encore ' + nf(Math.round(r.protReste)) + ' g de protéines : garde la viande, le poisson, les œufs ou le skyr de tes repas.';
  if (sauteP && !marge && r.cas !== 'fini') p += ' Avec ' + nomSaute + ', il te manquera environ ' + nf(Math.round(r.protManque)) + ' g de protéines ce soir : ajoute des œufs, un skyr, du poisson ou du blanc de poulet à un repas.';
  if (adapte) corps += '<p>' + pill('ok', 'Portions adaptées à ce que tu as noté') + ' <button class="link" data-a="aj-raz">Revenir aux portions prévues</button></p>';
  return '<div class="today-c"><h3>' + t + '</h3><p>' + p + '</p>' + corps + '</div>';
}
ACTIONS['aj-ok'] = () => {
  const d = TODAY, r = resteDuJour(S.days[d], planJour(d), cibleJour(TG, typeOf(d))); if (!r.aj) return;
  if (mutate('days/' + d, day => { day.aj = Object.assign({}, day.aj, r.aj); })) toast('Repas adaptés');
};
ACTIONS['aj-raz'] = () => { if (mutate('days/' + TODAY, day => { delete day.aj; })) toast('Portions prévues rétablies'); };
