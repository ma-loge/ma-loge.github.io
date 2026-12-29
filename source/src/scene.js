
/* =====================================================================
   SCÈNE : ce qui est à elle. La tournée (applaudissements, salles, étoiles), la garde-robe, les disques, les tâches, les chansons.
   Aucun accès à la page ici : tout se teste séparément.
   ===================================================================== */

/* ---------- La tournée ----------
   Chaque semaine rapporte au plus 100 applaudissements :
   6 par jour où au moins deux repas sont notés (42), 2 par jour où une tâche est barrée (14), 2 par jour où la cible d'eau est atteinte (14),
   10 par séance de création, deux au plus (20), et 10 pour la pesée de la semaine. Sans suivi du poids, ces 10 viennent de cinq jours de repas notés.
   Les applaudissements récompensent la régularité, jamais la balance ni le fait de manger moins : un écart noté compte comme un repas noté.
   Les semaines récentes sont recalculées d'après les données, les plus anciennes viennent du registre (S.rang.w).
   Une semaine du registre : [jours de repas notés, jours avec une tâche faite, jours d'eau, séances de création, pesée ou semaine complète]. */
const SALLES = [['cave', 'Ma cave', 0], ['cafe', 'Le café-concert', 150], ['theatre', 'Le petit théâtre', 400], ['festival', 'Le festival d’été', 800],
  ['salle', 'La grande salle', 1300], ['arene', 'L’arène', 1900], ['vegas', 'Las Vegas', 2600]];
const SEANCES_CREA = 2, MINUTES_CREA = 20, BIS = 400;
function jourNote(day) { if (!day || !day.meals) return false; let n = 0; for (const s of Object.keys(day.meals)) if ((day.meals[s] || []).length) n++; return n >= 2; }
function jourEau(day, cible) { return !!day && (day.eau || 0) > 0 && (day.eau || 0) >= (day.ec || cible); }
function ptsSemaine(e) { return Math.min(7, e[0] || 0) * 6 + Math.min(7, e[1] || 0) * 2 + Math.min(7, e[2] || 0) * 2 + Math.min(SEANCES_CREA, e[3] || 0) * 10 + (e[4] ? 10 : 0); }
function semaineTour(lundi, S, cibleEau) {
  const fin = addDays(lundi, 6), m = (S.body && S.body.m) || {}, suivi = !!S.profile && S.profile.but !== 'aucun';
  let j = 0, t = 0, e = 0, c = 0;
  for (let i = 0; i < 7; i++) {
    const day = (S.days || {})[addDays(lundi, i)]; if (!day) continue;
    if (jourNote(day)) j++;
    if ((day.tf || 0) > 0) t++;
    if (jourEau(day, cibleEau)) e++;
    c += clamp(Math.round(day.sc || 0), 0, 9);
  }
  const pesee = Object.keys(m).some(d => d >= lundi && d <= fin && m[d] && m[d].p != null), p = pesee || (!suivi && j >= 5) ? 1 : 0;
  return [j, t, e, c, p];
}
/* Étoiles dépensées dans la garde-robe : la somme des prix payés. */
function depenses(scene) { let n = 0; const a = (scene && scene.a) || {}; for (const k of Object.keys(a)) n += Math.max(0, Math.round(+a[k] || 0)); return n; }
function tourEtat(S, today, cibleEau) {
  cibleEau = cibleEau || (S.profile && S.profile.eau) || 2000;
  const w = {}, vieux = (S.rang && S.rang.w) || {};
  for (const k of Object.keys(vieux)) if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Array.isArray(vieux[k])) w[k] = vieux[k].slice(0, 5).map(x => +x || 0);
  const cette = mondayOf(today), limite = addDays(cette, -56);          // neuf semaines recalculées, le reste vient du registre
  for (let l = cette; l >= limite; l = addDays(l, -7)) {
    const e = semaineTour(l, S, cibleEau);
    if (e.some(x => x)) w[l] = e; else delete w[l];
  }
  let total = 0; for (const k of Object.keys(w)) total += ptsSemaine(w[k]);
  let idx = 0; SALLES.forEach((r, i) => { if (total >= r[2]) idx = i; });
  const suiv = SALLES[idx + 1] || null, base = SALLES[idx][2], e = w[cette] || [0, 0, 0, 0, 0], dep = depenses(S.scene);
  return {
    w, total, idx, salle: SALLES[idx][0], nom: SALLES[idx][1], suivant: suiv ? { id: suiv[0], nom: suiv[1], seuil: suiv[2], manque: suiv[2] - total } : null,
    pct: suiv ? clamp((total - base) / (suiv[2] - base) * 100, 0, 100) : 100, bis: suiv ? 0 : Math.floor((total - base) / BIS),
    semaine: { j: e[0], t: e[1], e: e[2], c: e[3], p: e[4], pts: ptsSemaine(e) }, etoiles: Math.max(0, total - dep), depense: dep,
  };
}
/* Série de semaines (du lundi au dimanche) où les deux séances de création sont faites. La semaine en cours reste « en jeu » jusqu'à dimanche soir. */
function serieCrea(w, today) {
  w = w || {};
  const ok = l => { const e = w[l]; return !!e && (e[3] || 0) >= SEANCES_CREA; };
  const cette = mondayOf(today), avant = addDays(cette, -7), auj = ok(cette), fin = auj ? cette : ok(avant) ? avant : null;
  let n = 0; if (fin) for (let l = fin; ok(l); l = addDays(l, -7)) n++;
  let record = n, suite = 0, prec = null;
  for (const l of Object.keys(w).sort()) {
    if (!ok(l)) continue;
    suite = prec && addDays(prec, 7) === l ? suite + 1 : 1; prec = l; if (suite > record) record = suite;
  }
  const e = w[cette] || [0, 0, 0, 0, 0], faites = Math.min(e[3] || 0, SEANCES_CREA);
  return { n, fin, auj, enJeu: !auj && n > 0, record, faites, prevues: SEANCES_CREA, reste: SEANCES_CREA - faites };
}

/* ---------- La garde-robe ----------
   Toujours le même avatar : seuls le haut, le bas et les chaussures changent de couleur (un calque par pièce).
   Une pièce : [identifiant, nom, couleur de la pastille, prix en étoiles]. La première de chaque famille est la tenue d'origine, déjà à elle.
   Les prix sont pensés pour durer : près de 6 000 étoiles en tout, soit plus d'un an à 100 applaudissements par semaine.
   S.scene = { a : { 'haut:mauve' : prix payé }, p : { haut, bas, pieds } portés, d : { disque : date d'obtention } }. */
const GARDE = {
  haut: [['noir', 'Noir', '#1c1c1f', 0], ['mauve', 'Mauve', '#a678f5', 60], ['rouge', 'Rouge', '#e63946', 90], ['rose', 'Rose', '#f772b0', 120], ['blanc', 'Blanc', '#faf8ff', 150],
    ['bleu', 'Bleu roi', '#3d63d8', 180], ['emeraude', 'Émeraude', '#1fa87a', 210], ['corail', 'Corail', '#ff7a59', 240], ['turquoise', 'Turquoise', '#22b8c7', 270],
    ['soleil', 'Jaune soleil', '#ffd23f', 300], ['argent', 'Argent pailleté', '#c9ced8', 380], ['or', 'Or pailleté', '#e8b84a', 480]],
  bas: [['bleu', 'Jean bleu', '#a9c3e6', 0], ['noir', 'Noir', '#2b2f38', 80], ['gris', 'Gris', '#9aa1ad', 110], ['blanc', 'Blanc', '#f3f5fa', 140], ['rose', 'Rose', '#d989a8', 170],
    ['mauve', 'Mauve', '#b59be6', 200], ['brut', 'Jean brut', '#3c5a8c', 230], ['rouge', 'Rouge', '#d2454f', 260], ['emeraude', 'Émeraude', '#3fae8a', 290], ['or', 'Doré pailleté', '#e3bb5a', 420]],
  pieds: [['noires', 'Noires', '#1c1c1f', 0], ['blanches', 'Blanches', '#f3f5fa', 100], ['rouges', 'Rouges', '#e63946', 140], ['roses', 'Roses', '#f772b0', 170], ['mauves', 'Mauves', '#a678f5', 200],
    ['turquoise', 'Turquoise', '#22b8c7', 230], ['argent', 'Argent pailleté', '#c9ced8', 320], ['or', 'Or pailleté', '#e8b84a', 420]],
};
const GARDE_L = { haut: ['Hauts', 'haut'], bas: ['Bas', 'bas'], pieds: ['Chaussures', 'chaussures'] };
const pieceDe = (fam, id) => (GARDE[fam] || []).find(x => x[0] === id) || null;
const aMoi = (scene, fam, id) => !!pieceDe(fam, id) && (GARDE[fam][0][0] === id || ((scene && scene.a) || {})[fam + ':' + id] != null);
/* La tenue portée : pour chaque famille, la pièce choisie si elle est bien à elle, sinon celle d'origine. */
function tenue(scene) {
  const p = (scene && scene.p) || {}, t = {};
  for (const fam of Object.keys(GARDE)) t[fam] = aMoi(scene, fam, p[fam]) ? p[fam] : GARDE[fam][0][0];
  return t;
}

/* ---------- Les tâches ----------
   Une tâche : { id, t : texte, dom : domaine, q : 'jour' | 'sem' | 'libre', d : date (le jour voulu, ou le lundi de la semaine voulue),
   rep : '' | 'j' (chaque jour) | 's' (chaque semaine), f : date où elle a été barrée, c : date de création }. */
const DOMAINES = [['scene', 'Scène'], ['sensioria', 'Sensioria'], ['chansons', 'Chansons'], ['perso', 'Perso']];
const DOMAINE_L = { scene: 'Scène', sensioria: 'Sensioria', chansons: 'Chansons', perso: 'Perso' };
const MAX_TACHES = 300;
function tacheFaite(t, today) {
  if (!t.f) return false;
  if (t.rep === 'j') return t.f === today;
  if (t.rep === 's') return mondayOf(t.f) === mondayOf(today);
  return true;
}
/* Range les tâches pour l'écran : celles du jour (les faites du jour restent visibles, barrées), celles de la semaine, les autres, puis les anciennes faites.
   Une tâche d'un jour passé qui n'a pas été faite revient d'elle-même dans « Aujourd'hui », sans reproche. */
function rangerTaches(liste, today) {
  const dim = addDays(mondayOf(today), 6), out = { auj: [], sem: [], tard: [], faites: [] };
  for (const t of liste || []) {
    const fait = tacheFaite(t, today);
    if (fait) { if (t.f === today || t.rep) (t.rep === 's' && t.f !== today ? out.sem : out.auj).push(t); else out.faites.push(t); continue; }
    if (t.rep === 'j') out.auj.push(t);
    else if (t.rep === 's') out.sem.push(t);
    else if (t.q === 'jour') (t.d <= today ? out.auj : t.d <= dim ? out.sem : out.tard).push(t);
    else if (t.q === 'sem') (t.d <= dim ? out.sem : out.tard).push(t);
    else out.tard.push(t);
  }
  const ordre = (a, b) => (tacheFaite(a, today) ? 1 : 0) - (tacheFaite(b, today) ? 1 : 0) || (a.d || '9').localeCompare(b.d || '9') || (a.c || '').localeCompare(b.c || '');
  out.auj.sort(ordre); out.sem.sort(ordre); out.tard.sort(ordre);
  out.faites.sort((a, b) => (b.f || '').localeCompare(a.f || ''));
  return out;
}
/* Petite précision sous une tâche : son domaine, et quand elle est prévue si ce n'est pas aujourd'hui. */
function quandTache(t, today) {
  if (t.rep === 'j') return 'chaque jour';
  if (t.rep === 's') return 'chaque semaine';
  if (t.q === 'jour' && t.d) {
    if (t.d === today) return '';
    if (t.d === addDays(today, 1)) return 'demain';
    if (t.d < today) return 'depuis ' + dateOf(t.d).toLocaleDateString('fr-FR', { weekday: 'long' });
    return dateOf(t.d).toLocaleDateString('fr-FR', dayNum(t.d) - dayNum(today) < 7 ? { weekday: 'long' } : { day: 'numeric', month: 'long' });
  }
  if (t.q === 'sem' && t.d && t.d > addDays(mondayOf(today), 6)) return 'semaine du ' + dateOf(t.d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
  return '';
}

/* ---------- Les chansons ----------
   Un titre : { id, t : titre, e : [5 cases, une par étape], n : notes ou paroles, c : date de création }.
   Une idée du carnet : { id, t : texte, d : date, a : 1 si une mélodie fredonnée y est attachée (le son reste dans le téléphone), s : sa durée en secondes }. */
const ETAPES = ['Idée', 'Texte', 'Mélodie', 'Maquette', 'Enregistrement'];
const ETAPES_AIDE = ['Le thème, une phrase, une émotion de départ.', 'Les couplets et le refrain, même en brouillon.', 'L’air du refrain et des couplets, fredonné ou joué.',
  'Une première version chantée, enregistrée simplement.', 'La version finale, en studio ou à la maison.'];
const MAX_TITRES = 60, MAX_IDEES = 200, ALBUM = 6;
const etapesFaites = c => ETAPES.reduce((n, _, i) => n + (c && c.e && c.e[i] ? 1 : 0), 0);
const chansonFinie = c => etapesFaites(c) === ETAPES.length;
const prochaineEtape = c => { const i = ETAPES.findIndex((_, k) => !(c && c.e && c.e[k])); return i < 0 ? null : i; };

/* ---------- Les disques ----------
   Des étapes à fêter, à part de la tournée. Un disque gagné le reste (sa date est gardée dans S.scene.d), même si la condition ne tient plus ensuite.
   Ceux du poids n'existent que si elle a choisi de viser un poids ; ils se lisent sur la moyenne des pesées, pas sur une pesée isolée,
   et en parts du chemin, jamais en kilos : aucun chiffre de poids n'est écrit dans le code. */
function cheminPoids(S) {
  const p = S.profile || {}, obj = p.obj && p.obj.poids;
  if (p.but !== 'perdre' || !obj) return null;
  const a = serie(S.body, 'p'); if (!a.length) return null;
  const de = (p.depart && a.find(x => x.d >= p.depart)) || a[0], tot = de.v - obj;
  if (tot <= 0.5) return null;
  const li = lissage(a).filter(x => x.d >= de.d), bas = li.length ? Math.min.apply(null, li.map(x => x.v)) : de.v;
  return clamp((de.v - bas) / tot, 0, 1);
}
function disques(S, today, tour) {
  const w = (tour && tour.w) || {}, sems = Object.keys(w).filter(k => ptsSemaine(w[k]) >= 50).length;
  const finies = ((S.chansons && S.chansons.l) || []).filter(chansonFinie).length, sc = serieCrea(w, today), gagnes = (S.scene && S.scene.d) || {};
  const out = [
    { id: 'premiere', metal: 'argent', nom: 'Première scène', txt: 'Une première semaine à 50 applaudissements', ok: sems >= 1 },
    { id: 'titre', metal: 'or', nom: 'Première chanson', txt: 'Ta première chanson terminée', ok: finies >= 1 },
    { id: 'mois', metal: 'or', nom: 'Un mois sur les planches', txt: 'Quatre semaines à 50 applaudissements', ok: sems >= 4 },
    { id: 'crea', metal: 'platine', nom: 'Rendez-vous tenus', txt: 'Quatre semaines de création de suite', ok: sc.record >= 4 },
    { id: 'saison', metal: 'platine', nom: 'Une saison entière', txt: 'Douze semaines à 50 applaudissements', ok: sems >= 12 },
    { id: 'album', metal: 'diamant', nom: 'Mon album', txt: pl6(ALBUM) + ' chansons terminées', ok: finies >= ALBUM },
  ];
  const ch = cheminPoids(S);
  if (ch != null || gagnes.p25 || gagnes.p50 || gagnes.p100) {
    const c = ch || 0;
    out.splice(1, 0, { id: 'p25', metal: 'argent', nom: 'Premier palier', txt: 'Un quart du chemin vers ton objectif', ok: c >= 0.25 });
    out.splice(4, 0, { id: 'p50', metal: 'or', nom: 'Mi-chemin', txt: 'La moitié du chemin vers ton objectif', ok: c >= 0.5 });
    out.push({ id: 'p100', metal: 'diamant', nom: 'Objectif atteint', txt: 'Tu es arrivée là où tu voulais aller', ok: c >= 1 });
  }
  for (const d of out) { d.date = gagnes[d.id] || null; d.gagne = !!d.date; d.nouveau = d.ok && !d.date; }
  return out;
}
function pl6(n) { return ['Zéro', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix'][n] || String(n); }
