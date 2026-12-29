/* =====================================================================
   INTERFACE (3/4, première partie) : ce qui est à elle. Ambiances, scène, première ouverture, accueil, tournée, garde-robe, suivi, réglages.
   ===================================================================== */
const IMG = 'img/';
const ETOILE = '<svg class="etoile" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.4l-6.1 3.4 1.4-6.8L2.2 9.3l6.9-.8z"/></svg>';
const ECLATS = '<svg class="eclats" viewBox="0 0 34 30" aria-hidden="true"><polygon points="12,2 14.6,9.4 22,12 14.6,14.6 12,22 9.4,14.6 2,12 9.4,9.4"/><polygon points="26,14 27.6,18.4 32,20 27.6,21.6 26,26 24.4,21.6 20,20 24.4,18.4"/></svg>';

/* ---------- Ambiances ----------
   Six habillages au choix. Chacun a sa version des décors : [identifiant, nom, teinte des décors, couleur de fond (pour la barre du téléphone)]. */
const AMBIANCES = [['a', 'Nuit de concert', 'nuit', '#160f26'], ['b', 'Projecteurs', 'clair', '#5a31c4'], ['c', 'Lilas', 'clair', '#efe2ff'], ['d', 'Soleil', 'soleil', '#ffdc66'], ['e', 'Rose poudré', 'rose', '#ffe3ea'], ['f', 'Lagon', 'lagon', '#d5f3ee']];
function ambiance() { const a = (S.profile && S.profile.amb) || LS.get('tz1:amb') || 'b'; return AMBIANCES.find(x => x[0] === a) || AMBIANCES[1]; }
function appliquerAmbiance() {
  const a = ambiance(), r = document.documentElement; if (r.dataset.amb === a[0]) return;
  r.dataset.amb = a[0];
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', a[3]);
}
ACTIONS.amb = el => {
  const a = el.dataset.v; if (!AMBIANCES.some(x => x[0] === a)) return;
  LS.set('tz1:amb', a); if (S.profile) S.profile.amb = a;
  appliquerAmbiance();
  for (const b of $$('.amb')) b.setAttribute('aria-pressed', b.dataset.v === a);          // sur place : rien de ce qui est en cours de saisie n'est redessiné
  if (S.profile && mutate('profile', p => { p.amb = a; }, { quiet: true })) scheduleRender();
};
const choixAmbiance = () => '<div class="ambs" role="group" aria-label="Ambiance">' + AMBIANCES.map(a => '<button type="button" class="amb amb-' + a[0] + '" data-a="amb" data-v="' + a[0] + '" aria-pressed="' + (ambiance()[0] === a[0]) + '"><i></i><span>' + a[1] + '</span></button>').join('') + '</div>';

/* ---------- La scène ----------
   Le décor de la salle, l'avatar et sa tenue, puis le public au premier plan. Taille et place de l'avatar par salle, en % de la hauteur de la scène. */
const PLACE = { cave: [71.2, 6.8], cafe: [68, 9.2], theatre: [64, 10], festival: [60.8, 10.4], salle: [57.6, 10.8], arene: [53.6, 10.4], vegas: [57.6, 10.8] };
const DECOR_L = { cave: 'Ta cave : des briques, une ampoule, un vieux tapis et un micro', cafe: 'Le café-concert : guirlandes, néon et petite scène en bois', theatre: 'Le petit théâtre : rideaux, rampe de lumières et premiers rangs',
  festival: 'Le festival d’été : scène en plein air, ciel étoilé et foule', salle: 'La grande salle : projecteurs, écrans et ton nom en lumières', arene: 'L’arène : des gradins à perte de vue et des milliers de lumières', vegas: 'Las Vegas : escalier illuminé, feux d’artifice et ton nom en grand' };
function avatarHtml(t) {
  let h = '<img src="' + IMG + 'avatar.webp" alt="">';
  for (const fam of ['bas', 'pieds', 'haut']) if (t[fam] !== GARDE[fam][0][0]) h += '<img src="' + IMG + 'tenue-' + fam + '-' + t[fam] + '.webp" alt="">';
  return h;
}
function sceneHtml(salle, o) {
  o = o || {}; const v = ambiance()[2], p = PLACE[salle];
  return '<div class="scene' + (o.voile ? ' voile' : '') + '" role="img" aria-label="' + esc(DECOR_L[salle]) + '"><img class="fond" src="' + IMG + 'decor-' + v + '-' + salle + '-fond.webp" alt="">'
    + (o.vide ? '' : '<span class="av" style="height:' + p[0] + '%;bottom:' + p[1] + '%">' + avatarHtml(o.tenue || tenue(S.scene)) + '</span>')
    + (salle !== 'cave' ? '<img class="public" src="' + IMG + 'decor-' + v + '-' + salle + '-public.webp" alt="">' : '') + '</div>';
}
const nomCourt = n => cap(n.replace(/^(Le |La |L’|Ma )/, ''));

/* Une nouvelle salle s'annonce une fois, par sa scène ; rien au chargement, rien si le total baisse. */
let PASSAGE = null;
function suiviTour() {
  if (!TOUR) return;
  const k = 'tz1:sallevue:' + Sync.key, vu = LS.get(k);
  if (vu == null || TOUR.idx < vu) { LS.set(k, TOUR.idx); return; }
  if (TOUR.idx > vu) { LS.set(k, TOUR.idx); PASSAGE = { de: vu, a: TOUR.idx }; }
  /* Les disques gagnés sont datés une fois pour toutes. */
  const neufs = disques(S, TODAY, TOUR).filter(d => d.nouveau);
  if (neufs.length && canWrite()) {
    mutate('scene', s => { s.d = Object.assign({}, s.d); for (const d of neufs) s.d[d.id] = TODAY; }, { quiet: true });
    toast('Nouveau disque : ' + neufs[neufs.length - 1].nom);
  }
}
function suiviSeries() {
  if (!SERIES) return;
  const k = 'tz1:serievu:' + Sync.key, vu = LS.get(k), a = [SERIES.eau.n, SERIES.crea.n];
  if (!Array.isArray(vu)) { LS.set(k, a); return; }
  if (a[0] > vu[0] && a[0] > 1) toast('Série d’eau : ' + a[0] + ' jours de suite');
  if (a[1] > vu[1]) toast(a[1] === 1 ? 'Tes deux séances de création sont faites' : 'Création : ' + a[1] + ' semaines de suite');
  if (a[0] !== vu[0] || a[1] !== vu[1]) LS.set(k, a);
}
function feterSalle() {
  if (!PASSAGE || SHEET || !TOUR) return;
  if (retourEnCours) { setTimeout(feterSalle, 120); return; }
  const n = PASSAGE; PASSAGE = null;
  clearTimeout(toastT); $('#toast').classList.remove('on');
  openSheet('passage', n);
  try { if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive && !matchMedia('(prefers-reduced-motion: reduce)').matches) navigator.vibrate([25, 150, 25, 150, 25, 325, 160]); } catch (e) { /* pas de vibreur */ }
}
SHEETS.passage = sh => {
  const s = SALLES[sh.a] || SALLES[0], suiv = SALLES[sh.a + 1];
  return { t: 'Nouvelle salle', h: '<div class="passage">' + sceneHtml(s[0]) + '<p class="passage-k">Tu changes de salle</p><h3 class="passage-t">' + esc(s[1]) + '</h3>'
    + '<p class="passage-p num">' + (suiv ? 'Ta régularité t’a menée jusqu’ici. Prochaine salle : ' + esc(nomCourt(suiv[1])) + ', à ' + nf(suiv[2]) + ' applaudissements.' : 'La plus belle scène de la tournée. Elle est à toi.') + '</p></div>',
    f: '<button class="btn" data-a="close">Continuer</button>' };
};

/* =====================================================================
   Première ouverture
   ===================================================================== */
const BUTS = [['perdre', 'Je veux perdre du poids', 'L’appli calcule un repère de calories doux, jamais en dessous de ce dont ton corps a besoin.'],
  ['stable', 'Je veux rester stable', 'Un repère de calories pour garder ton poids, sans objectif à atteindre.'],
  ['aucun', 'Je ne veux pas parler de poids', 'Aucune pesée, aucun chiffre à donner. Tes menus suivent le repère courant des étiquettes.']];
const butsHtml = (nom, cur, sansAucun) => '<div class="buts" role="radiogroup" aria-label="Côté poids">' + BUTS.filter(b => !sansAucun || b[0] !== 'aucun').map(b => '<label class="but"><input type="radio" name="' + nom + '" value="' + b[0] + '" data-c="but-choix"' + (cur === b[0] ? ' checked' : '') + '><span><b>' + b[1] + '</b><small>' + b[2] + '</small></span></label>').join('') + '</div>';
const mesuresHtml = (but, p, poids) => '<div id="bv-mesures"' + (but && but !== 'aucun' ? '' : ' hidden') + '><div class="grid2">' + fld('naissance', 'Année de naissance', (p && p.naissance) || '', { mode: 'numeric' }) + fld('taille', 'Taille (cm)', (p && p.taille) || '', { mode: 'numeric' }) + '</div>'
  + '<div class="grid2">' + fld('poids', 'Poids actuel (kg)', poids || '', { mode: 'decimal' }) + '<div id="bv-obj"' + (but === 'perdre' ? '' : ' hidden') + '>' + fld('obj', 'Poids visé (facultatif)', fv(p && p.obj && p.obj.poids), { mode: 'decimal' }) + '</div></div>'
  + sel('activite', 'Au quotidien', (p && p.activite) || 'debout', Object.keys(ACTIVITES).map(k => [k, ACTIVITES[k][1]]))
  + '<p class="hint" style="max-width:60ch">Ces chiffres servent à calculer ton repère de calories. Ils restent sur ce téléphone, et tu peux les changer ou les retirer quand tu veux.</p></div>';
CHANGES['but-choix'] = el => { const m = $('#bv-mesures'), o = $('#bv-obj'); if (m) m.hidden = el.value === 'aucun'; if (o) o.hidden = el.value !== 'perdre'; };
function lireMesures(f, but) {
  if (but === 'aucun') return {};
  const v = { naissance: num(f.naissance.value), taille: num(f.taille.value), poids: num(f.poids.value), obj: but === 'perdre' ? num(f.obj.value) : null, activite: ACTIVITES[f.activite.value] ? f.activite.value : 'debout' }, an = new Date().getFullYear();
  if (!v.naissance || v.naissance < an - 100 || v.naissance > an - 14) return toast('Indique une année de naissance valide.');
  if (!v.taille || v.taille < 120 || v.taille > 230) return toast('Indique ta taille en centimètres.');
  if (!v.poids || v.poids < 35 || v.poids > 300) return toast('Indique ton poids en kilos.');
  if (v.obj != null && (v.obj < 35 || v.obj > 300 || v.obj >= v.poids)) return toast('Le poids visé doit être plus bas que ton poids actuel. Laisse la case vide si tu préfères.');
  if (v.obj != null && v.obj / Math.pow(v.taille / 100, 2) < 18.5) return toast('Ce poids visé correspond à un IMC sous 18,5. Choisis un objectif plus haut, ou parles-en à un médecin.');
  return v;
}
const NOM_DE_SCENE = 'Tizi Ana';          // le nom que l'appli emploie d'office : l'accueil ne le demande pas (il reste modifiable dans les réglages)
function viewBienvenue() {
  return '<section class="welcome"><div class="salut"><h2>Bienvenue' + ECLATS + '</h2></div><p style="max-width:60ch">Ton appli à toi : tes repas, tes tâches, tes chansons, et une tournée qui avance avec ta régularité. Tout ce que tu notes reste sur ce téléphone.</p>'
    + '<form data-f="bienvenue">'
    + '<h3 style="margin-top:22px">Et côté poids ?</h3><p class="hint" style="margin:4px 0 10px">C’est toi qui décides, et tu pourras changer d’avis dans les réglages. Ta tournée avance de la même façon dans les trois cas.</p>' + butsHtml('but', '') + mesuresHtml('', null, '')
    + '<h3 style="margin-top:22px">À quelles heures manges-tu d’habitude ?</h3><div class="grid2">' + SLOTS.map(s => fld('h-' + s, SLOTS_L[s], hhmm(HEURES_DEF.h[s]), { type: 'time' })).join('') + '</div>'
    + fld('coucher', 'Vers quelle heure te couches-tu en général ?', hhmm(HEURES_DEF.coucher), { type: 'time' })
    + '<p class="hint" style="max-width:60ch">Ces repères servent à espacer tes repas. Rien n’est bloqué : un repas en retard se note quand même.</p>'
    + '<h3 style="margin-top:22px">Ton ambiance</h3><p class="hint" style="margin:4px 0 10px">Elle se change à tout moment dans les réglages.</p>' + choixAmbiance()
    + '<button class="btn wide" style="margin-top:22px">C’est parti</button></form>'
    + '<p class="hint" style="margin-top:22px">Tu as déjà une sauvegarde de l’appli ?</p><div class="acts" style="margin-top:8px"><button class="btn line" data-a="importer">Importer une sauvegarde</button></div></section>';
}
FORMS.bienvenue = f => {
  const but = f.but.value; if (!BUTS.some(b => b[0] === but)) return toast('Choisis ce qui te convient côté poids.');
  const v = lireMesures(f, but); if (!v) return;
  const heures = { on: true, h: {}, coucher: minDe(f.coucher.value), ecart: HEURES_DEF.ecart };
  for (const s of SLOTS) { const m = minDe(f['h-' + s].value); heures.h[s] = m == null ? HEURES_DEF.h[s] : m; }
  if (heures.coucher == null) heures.coucher = HEURES_DEF.coucher;
  if (SLOTS.some((s, i) => i && heures.h[s] <= heures.h[SLOTS[i - 1]])) return toast('Indique tes heures de repas dans l’ordre de la journée.');
  if (!canWrite()) return toast('Tes données se chargent. Réessaie dans un instant.');
  if (v.poids) mutate('body', b => { b.m = b.m || {}; b.m[TODAY] = { p: v.poids }; }, { quiet: true });
  const prof = { v: 1, prenom: NOM_DE_SCENE, sexe: 'f', but, activite: v.activite || 'debout', rythme: 'doux', adj: 0, obj: { poids: v.obj || null }, eau: 2000, famille: 1, depart: TODAY, heures, amb: ambiance()[0] };
  if (v.naissance) { prof.naissance = Math.round(v.naissance); prof.taille = Math.round(v.taille); }
  LS.set('tz1:sallevue:' + Sync.key, 0); UI.top = true;
  mutate('profile', p => Object.assign(p, prof));
};

/* =====================================================================
   Accueil
   ===================================================================== */
const repasNotes = day => { let n = 0; for (const s of SLOTS) if (day && day.meals && (day.meals[s] || []).length) n++; return n; };
function rappelsAvis() {
  if (!AUTONOME) return '';
  const c = RAPPELS.conf(); if (!c || !c.change) return '';
  return '<p class="hint" id="rappels-avis" style="margin-top:14px">' + (c.e ? 'Le code des rappels a changé : ' : 'Les rappels ne passent plus sur ce téléphone : ')
    + '<button class="link" data-a="reglages" style="padding:0">' + (c.e ? 'recopie-le depuis les réglages' : 'réactive-les dans les réglages') + '</button>.</p>';
}
function carteScene() {
  const t = TOUR;
  return '<section class="scene-c">' + sceneHtml(t.salle) + '<span class="pastille num">Salle ' + (t.idx + 1) + ' sur ' + SALLES.length + '</span><div class="scene-b"><div class="scene-t"><div><h3>' + esc(t.nom) + '</h3><p class="sub">Ta salle du moment</p></div>'
    + '<button class="btn sm" data-a="go" data-tab="moi" data-sub="tournee">Ma tournée' + ic('chevron-right', 's') + '</button></div>'
    + '<span class="meter" style="--v:' + t.pct.toFixed(1) + '" role="img" aria-label="' + (t.suivant ? Math.round(t.pct) + ' % du chemin vers la salle suivante' : 'Dernière salle atteinte') + '"><i></i></span>'
    + '<div class="scene-l"><b class="num">' + nf(t.total) + ' ' + (t.total > 1 ? 'applaudissements' : 'applaudissement') + '</b><span class="sub num">' + (t.suivant ? esc(nomCourt(t.suivant.nom)) + ' dans ' + nf(t.suivant.manque) : t.bis ? pl(t.bis, 'soir', 'soirs') + ' à guichets fermés' : 'Tu es tout en haut de l’affiche') + '</span></div></div></section>';
}
VIEWS.accueil = () => {
  const d = TODAY, p = S.profile, day = S.days[d], cj = cibleJour(TG), tot = totalJour(day), reste = Math.round(cj.k - tot.k), rn = repasNotes(day);
  const verres = Math.floor(((day && day.eau) || 0) / 250), vc = Math.round(cj.eau / 250), se = SERIES.eau, sc = SERIES.crea;
  const rt = rangerTaches((S.taches && S.taches.l) || [], d), tf = rt.auj.filter(t => tacheFaite(t, d)).length, afaire = rt.auj.filter(t => !tacheFaite(t, d));
  let h = '<div class="salut"><p>' + cap(fmtLong(d)) + '</p><h2>Bonjour' + (p.prenom ? ' ' + esc(p.prenom) : '') + ECLATS + '</h2></div>' + carteScene();

  h += '<section class="sec" style="margin-top:22px"><div class="sec-h"><h2>Aujourd’hui</h2><button class="link num" data-a="semaine">' + TOUR.semaine.pts + ' sur 100 cette semaine</button></div><div class="tuiles">'
    + '<button class="tuile" data-a="go" data-tab="repas" data-sub="journal"><span>' + ic('utensils') + 'Repas</span><b class="num">' + (rn ? pl(rn, 'repas noté', 'repas notés') : 'Rien de noté') + '</b><small class="num">' + (reste >= 0 ? 'Reste ' + nf(reste) + ' kcal' : nf(-reste) + ' kcal au-dessus du repère') + '</small></button>'
    + '<div class="tuile eau"><button class="tuile-fond" data-a="verre" aria-label="Eau : ' + pl(verres, 'verre', 'verres') + ' sur ' + vc + '. Ajouter un verre"></button><span>' + ic('droplet') + 'Eau<i class="plus">' + ic('plus', 's') + '</i></span><b class="num">' + pl(verres, 'verre', 'verres') + ' sur ' + vc + '</b><small class="num">' + (se.auj ? (se.n > 1 ? 'Cible atteinte, ' + se.n + ' jours de suite' : 'Cible atteinte') : se.n ? 'Série de ' + pl(se.n, 'jour', 'jours') + ' en jeu' : 'Touche pour ajouter') + '</small>' + (verres ? '<button class="moins" data-a="verre-moins" aria-label="Retirer un verre">' + ic('minus', 's') + '</button>' : '') + '</div>'
    + '<button class="tuile" data-a="go" data-tab="taches"><span>' + ic('list-checks') + 'Tâches</span><b class="num">' + (rt.auj.length ? tf + ' sur ' + rt.auj.length + (tf > 1 ? ' faites' : ' faite') : 'Rien de prévu') + '</b><small>' + esc(afaire.length ? afaire[0].t : rt.auj.length ? 'Tout est barré' : 'Ajoute ta première tâche') + '</small></button>'
    + '<button class="tuile" data-a="go" data-tab="chansons"><span>' + ic('music') + 'Mes chansons</span><b class="num">' + pl(sc.faites, 'séance', 'séances') + ' sur ' + sc.prevues + '</b><small>' + (sc.n > 1 ? sc.n + ' semaines de suite' : 'Cette semaine') + '</small></button></div></section>';

  /* À suivre : le prochain repas prévu */
  const pj = planJour(d), meals = (day && day.meals) || {};
  const hh = new Date().getHours() + new Date().getMinutes() / 60, rang = hh < 10.5 ? 0 : hh < 15 ? 1 : hh < 18.5 ? 2 : 3, er = etatDuJour(d);
  const prochain = er ? er.prochain : SLOTS.slice(rang).concat(SLOTS.slice(0, rang)).find(s => !(meals[s] && meals[s].length));          // avec des horaires : le repas du moment ; sans : celui de la tranche de la journée
  const eq = er && prochain ? er.slots[prochain] : null, toutNote = SLOTS.every(s => (meals[s] && meals[s].length) || !pj.slots[s]);
  h += '<section class="sec"><div class="sec-h"><h2>À suivre</h2><button class="link" data-a="go" data-tab="repas" data-sub="journal">Ouvrir le journal</button></div>' + decaleNote(er) + '<div class="rows">';
  if (prochain && pj.slots[prochain]) {
    const sl = pj.slots[prochain];
    h += '<div class="plan"><button class="plan-n" data-a="recette" data-j="' + jourKey(d) + '" data-s="' + prochain + '" data-d="' + d + '"><span class="sub">' + SLOTS_L[prochain] + ' prévu' + (sl.aj ? ', portions adaptées' : '') + (versionTexte(sl.sans, sl.tous) ? ', ' + esc(versionTexte(sl.sans, sl.tous)) : '') + '</span><span class="row-t">' + esc(sl.meal.n) + '</span><span class="sub num">' + nf(Math.round(sl.tot.k)) + ' kcal, ' + sl.meal.t + ' min</span>' + quandLigne(eq) + '</button><button class="btn sm" data-a="mange" data-d="' + d + '" data-s="' + prochain + '">Mangé</button></div>'
      + '<div class="plan"><div class="row-m"><span class="sub">Tu as mangé autre chose ? ' + (aiImg() ? 'Photo, étiquette ou calories.' : 'Note-le en quelques secondes.') + '</span></div><button class="btn sm line" data-a="ajout" data-d="' + d + '" data-s="' + prochain + '">' + ic(aiImg() ? 'camera' : 'pencil', 's') + 'Noter autre chose</button></div>'
      + (eq && eq.etat === 'retard' && !eq.din ? '<div class="plan"><div class="row-m"><span class="sub">Tu ne le prendras pas ? Les repas suivants gardent leurs horaires.</span></div><button class="btn sm line" data-a="sauter" data-d="' + d + '" data-s="' + prochain + '">Sauter</button></div>' : '');
  } else h += '<div class="row"><div class="row-m"><span class="row-t">' + (toutNote ? 'Les quatre repas du jour sont notés' : 'Plus de repas à venir aujourd’hui') + '</span><span class="sub">Ajoute un extra depuis le journal si besoin.</span></div></div>';
  h += '</div></section>';

  if (afaire.length) h += '<section class="sec"><div class="sec-h"><h2>À faire aujourd’hui</h2><button class="link" data-a="go" data-tab="taches">Tout voir</button></div>' + afaire.slice(0, 3).map(tacheHtml).join('') + '</section>';
  return h + rappelsAvis();
};
ACTIONS.verre = () => {
  const d = TODAY, cible = cibleEau(d), avant = (S.days[d] && S.days[d].eau) || 0;
  if (avant >= 6000) return toast('Six litres, c’est déjà beaucoup pour une journée.');
  if (!mutate('days/' + d, day => { day.eau = (day.eau || 0) + 250; day.ec = cible; })) return;
  toast(avant < cible && avant + 250 >= cible ? 'Cible d’eau atteinte' : 'Un verre de plus');
};
/* Un appui de trop se rattrape : le petit « moins » de la tuile retire un verre. */
ACTIONS['verre-moins'] = () => {
  const d = TODAY, avant = (S.days[d] && S.days[d].eau) || 0;
  if (avant <= 0) return;
  if (!mutate('days/' + d, day => { day.eau = Math.max(0, (day.eau || 0) - 250); day.ec = cibleEau(d); })) return;
  toast('Un verre retiré');
};

/* ---------- Cette semaine : d'où viennent les applaudissements ---------- */
function ligneSemaine(label, val, sur, txt, pts) {
  return '<div class="mrow"><div class="mrow-h"><span>' + label + '</span><span class="num">' + txt + '<b class="gain">+' + pts + '</b></span></div><span class="meter" style="--v:' + (sur ? clamp(val / sur * 100, 0, 100) : 0).toFixed(1) + '" role="img" aria-label="' + label + ' : ' + txt + '"><i></i></span></div>';
}
function semaineHtml() {
  const s = TOUR.semaine, suivi = S.profile.but !== 'aucun';
  return '<div class="mlist">' + ligneSemaine('Repas notés', s.j, 7, pl(s.j, 'jour', 'jours') + ' sur 7', Math.min(7, s.j) * 6) + ligneSemaine('Une tâche barrée', s.t, 7, pl(s.t, 'jour', 'jours') + ' sur 7', Math.min(7, s.t) * 2)
    + ligneSemaine('Cible d’eau atteinte', s.e, 7, pl(s.e, 'jour', 'jours') + ' sur 7', Math.min(7, s.e) * 2) + ligneSemaine('Séances de création', s.c, SEANCES_CREA, Math.min(s.c, SEANCES_CREA) + ' sur ' + SEANCES_CREA, Math.min(SEANCES_CREA, s.c) * 10)
    + (suivi ? ligneSemaine('Pesée de la semaine', s.p, 1, s.p ? 'faite' : 'à faire', s.p ? 10 : 0) : ligneSemaine('Cinq jours de repas notés', Math.min(s.j, 5), 5, s.p ? 'c’est fait' : 'encore ' + pl(5 - Math.min(5, s.j), 'jour', 'jours'), s.p ? 10 : 0)) + '</div>';
}
const REGLES = () => '<p style="max-width:62ch">Chaque semaine rapporte jusqu’à 100 applaudissements : 6 par jour où tu notes au moins deux repas, 2 par jour où tu barres une tâche, 2 par jour où tu bois assez, 10 par séance de création (deux au plus), et 10 pour '
  + (S.profile.but !== 'aucun' ? 'ta pesée de la semaine.' : 'cinq jours de repas notés.') + '</p><p style="margin-top:8px;max-width:62ch">Ils récompensent ta régularité, jamais la balance : un écart noté compte autant qu’un repas du plan, et manger moins ne rapporte rien. Chaque applaudissement te donne aussi une étoile pour ta garde-robe.</p>';
ACTIONS.semaine = () => openSheet('semaine');
SHEETS.semaine = () => ({ t: 'Cette semaine', h: '<p style="padding:8px 0 4px"><b class="big num">' + TOUR.semaine.pts + '</b> applaudissements sur 100</p>' + semaineHtml() + '<h3 style="margin-top:22px">Comment ça marche</h3><div style="margin-top:6px">' + REGLES() + '</div>', f: '<button class="btn" data-a="close">Fermer</button>' });

/* =====================================================================
   Moi : la tournée, la garde-robe, le suivi
   ===================================================================== */
VIEWS.moi = () => seg('moi', [['tournee', 'Tournée'], ['garde', 'Garde-robe'], ['suivi', 'Suivi']]) + ({ tournee: vTournee, garde: vGarde, suivi: vSuivi }[UI.moi] || vTournee)();
ACTIONS.garde = () => { UI.moi = 'garde'; go('moi'); };

const DE_METAL = { argent: 'd’argent', or: 'd’or', platine: 'de platine', diamant: 'de diamant' };
function vTournee() {
  const t = TOUR, v = ambiance()[2];
  let h = '<p class="sub num" style="margin-top:10px">' + nf(t.total) + ' ' + (t.total > 1 ? 'applaudissements' : 'applaudissement') + ' · salle ' + (t.idx + 1) + ' sur ' + SALLES.length + '</p><div class="salles">';
  for (let i = SALLES.length - 1; i >= 0; i--) {
    const s = SALLES[i], etat = i === t.idx ? 'ici' : i < t.idx ? 'jouee' : 'loin';
    const txt = etat === 'ici' ? 'Tu chantes ici' : etat === 'jouee' ? 'Salle jouée' : i === t.idx + 1 ? 'Prochaine salle, dans ' + nf(s[2] - t.total) + ' applaudissements' : 'À ' + nf(s[2]) + ' applaudissements';
    h += '<button class="salle ' + etat + '" data-a="salle" data-i="' + i + '"><img src="' + IMG + 'decor-' + v + '-' + s[0] + '-fond.webp" alt="" loading="lazy"><span class="row-m"><span class="row-t">' + esc(s[1]) + '</span><span class="sub num">' + txt + '</span></span>' + (etat === 'loin' ? ic('lock', 's') : etat === 'ici' ? ic('mic', 's') : ic('check', 's')) + '</button>';
  }
  h += '</div><section class="sec"><div class="sec-h"><h2>Cette semaine</h2><span class="sub num">' + t.semaine.pts + ' sur 100</span></div>' + semaineHtml() + '</section>';
  h += '<section class="sec"><div class="sec-h"><h2>Mes disques</h2></div><div class="disques">' + disques(S, TODAY, t).map(d => '<div class="disque m-' + d.metal + (d.gagne ? ' gagne' : '') + '"><i aria-hidden="true"></i><span class="row-m"><span class="row-t">' + esc(d.nom) + '</span><span class="sub">' + esc(d.txt) + '</span>'
    + '<small>' + (d.gagne ? 'Disque ' + DE_METAL[d.metal] + ', gagné le ' + fmtJ(d.date, { day: 'numeric', month: 'long' }) : 'Disque ' + DE_METAL[d.metal] + ' à gagner') + '</small></span></div>').join('') + '</div></section>';
  return h + '<section class="sec"><div class="sec-h"><h2>Comment ça marche</h2></div>' + REGLES() + '</section>';
}
ACTIONS.salle = el => openSheet('salle', { i: +el.dataset.i });
SHEETS.salle = sh => {
  const s = SALLES[sh.i] || SALLES[0], t = TOUR, loin = sh.i > t.idx;
  return { t: s[1], h: '<div class="passage">' + sceneHtml(s[0], { vide: loin, voile: loin }) + '<p class="passage-p num" style="margin-top:14px">' + (sh.i === t.idx ? 'C’est ta salle du moment.' : loin ? 'Encore ' + nf(s[2] - t.total) + ' applaudissements, et cette scène est à toi.' : 'Tu as déjà joué ici. Elle fait partie de ton histoire.') + '</p></div>', f: '<button class="btn" data-a="close">Fermer</button>' };
};

/* ---------- Garde-robe ---------- */
function vGarde() {
  const sc = S.scene, t = tenue(sc), fam = GARDE[UI.garde] ? UI.garde : 'haut', solde = TOUR.etoiles;
  let h = '<div class="loge"><span class="av">' + avatarHtml(t) + '</span><span class="pastille num">' + ETOILE + nf(solde) + ' ' + (solde > 1 ? 'étoiles' : 'étoile') + '</span></div>';
  h += '<div class="chips" style="margin-top:14px" role="group" aria-label="Famille de vêtements">' + Object.keys(GARDE).map(k => '<button class="chip" data-a="sub" data-k="garde" data-v="' + k + '" aria-pressed="' + (fam === k) + '">' + GARDE_L[k][0] + '</button>').join('') + '</div><div class="pieces">';
  for (const x of GARDE[fam]) {
    const mien = aMoi(sc, fam, x[0]), mis = t[fam] === x[0], cher = !mien && x[3] > solde;
    h += '<button class="piece' + (mis ? ' mis' : '') + (cher ? ' cher' : '') + '" data-a="piece" data-f="' + fam + '" data-id="' + x[0] + '" aria-pressed="' + mis + '" aria-label="' + esc(x[1]) + (mis ? ', porté' : mien ? ', à toi' : ', ' + x[3] + ' étoiles') + '"><i style="background:' + x[2] + '"></i><b>' + esc(x[1]) + '</b><small class="num">' + (mis ? 'Porté' : mien ? 'À toi' : ETOILE + x[3]) + '</small></button>';
  }
  return h + '</div><p class="hint" style="margin-top:14px;max-width:62ch">Chaque applaudissement gagné te donne aussi une étoile. Les étoiles se dépensent ici, sans jamais faire reculer ta tournée.</p>';
}
ACTIONS.piece = el => {
  const fam = el.dataset.f, id = el.dataset.id, x = pieceDe(fam, id); if (!x) return;
  if (aMoi(S.scene, fam, id)) { mutate('scene', s => { s.p = Object.assign({}, s.p); s.p[fam] = id; }); return; }
  if (x[3] > TOUR.etoiles) return toast('Encore ' + pl(x[3] - TOUR.etoiles, 'étoile', 'étoiles') + ' pour cette pièce.');
  openSheet('piece', { f: fam, id });
};
SHEETS.piece = sh => {
  const x = pieceDe(sh.f, sh.id), t = Object.assign(tenue(S.scene), { [sh.f]: sh.id });
  return { t: x[1], h: '<div class="loge essai"><span class="av">' + avatarHtml(t) + '</span></div><p style="margin-top:14px;max-width:62ch" class="num">Cette pièce coûte ' + x[3] + ' étoiles. Il t’en restera ' + nf(TOUR.etoiles - x[3]) + '. Elle sera à toi pour toujours.</p>',
    f: '<button class="btn line" data-a="close">Plus tard</button><button class="btn" data-a="piece-ok">La prendre</button>' };
};
ACTIONS['piece-ok'] = () => {
  const fam = SHEET.f, id = SHEET.id, x = pieceDe(fam, id); if (!x || aMoi(S.scene, fam, id) || x[3] > TOUR.etoiles) return closeSheet();
  closeSheet(true);
  if (mutate('scene', s => { s.a = Object.assign({}, s.a); s.a[fam + ':' + id] = x[3]; s.p = Object.assign({}, s.p); s.p[fam] = id; })) toast('C’est à toi : ' + x[1].toLowerCase());
};

/* ---------- Suivi : le poids si elle le veut, le tour de taille si elle le veut ---------- */
function vSuivi() {
  const p = S.profile;
  if (p.but === 'aucun') return '<section class="carte" style="margin-top:16px"><h3>Pas de balance ici</h3><p style="margin-top:6px;max-width:62ch">Tu as choisi de ne pas parler de poids. Tes menus suivent ' + (TG.repere ? 'le repère courant des étiquettes, 2 000 kcal par jour' : 'un repère de maintien')
    + ', et ta tournée avance avec tes repas notés, tes tâches, ton eau et tes séances de création.</p><div class="acts"><button class="btn line" data-a="suivre">Suivre mon poids</button></div></section>';
  const pts = dansPlage(serie(S.body, 'p')), ta = serie(S.body, 't'), tp = dansPlage(ta), obj = p.obj || {}, lw = latestWeight(S.body), tr = tendance(serie(S.body, 'p'), TODAY, 21);
  let h = '<div class="chips" style="margin-top:14px" role="group" aria-label="Période affichée">' + [['1m', '1 mois'], ['3m', '3 mois'], ['tout', 'Tout']].map(o => '<button class="chip" data-a="sub" data-k="plage" data-v="' + o[0] + '" aria-pressed="' + (UI.plage === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
  h += '<section class="sec" style="margin-top:14px"><div class="sec-h"><h2>Poids</h2><span class="sub num">' + nf(lw.v, 1) + ' kg le ' + fmtJ(lw.d) + '</span></div>' + (pts.length > 1 ? '<div class="chart" data-chart="poids"></div>' : '<p class="empty">La courbe se dessine à partir de la deuxième pesée. Une fois par semaine suffit, le matin, dans les mêmes conditions.</p>') + '<div class="acts"><button class="btn" data-a="mesure">Noter une pesée</button></div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Mon objectif</h2><button class="link" data-a="objectifs">' + (obj.poids ? 'Modifier' : 'Viser un poids') + '</button></div>';
  if (p.but === 'perdre' && obj.poids) {
    h += '<div class="rows"><div class="kv"><span>Poids visé</span><b class="num">' + nf(obj.poids, 1) + ' kg</b></div>' + (obj.date ? '<div class="kv"><span>Pour le</span><b class="num">' + fmtJ(obj.date, { day: 'numeric', month: 'long', year: 'numeric' }) + '</b></div>' : '')
      + '<div class="kv"><span>Tendance</span><b class="num">' + (tr ? sgn(tr.semaine, 1) + ' kg par semaine' : 'lisible dès 4 pesées') + '</b></div></div>';
    if (TG.plan && !TG.plan.atteint && !TG.plan.passe) h += '<p class="hint num" style="max-width:62ch">Ton plan demande ' + nf(TG.plan.parSemaine, 2) + ' kg par semaine' + (TG.plan.limite ? ', mais l’appli plafonne à ' + nf(TG.parSemaine, 2) + ' kg pour rester dans un rythme sûr' + (TG.plan.arrivee ? ' : arrivée vers le ' + fmtJ(TG.plan.arrivee, { day: 'numeric', month: 'long', year: 'numeric' }) : '') : '') + '.</p>';
    else if (lw.v <= obj.poids + 0.2) h += '<p class="hint" style="max-width:62ch">Tu y es. Ton repère de calories est repassé au maintien.</p>';
  } else h += '<p class="sub" style="max-width:62ch">' + (p.but === 'perdre' ? 'Pas de poids visé : l’appli garde un rythme doux, sans date.' : 'Tu as choisi de rester stable : ton repère de calories est au maintien.') + '</p>';
  h += '<p class="hint num" style="margin-top:8px;max-width:62ch">' + ciblesTxt(TG) + '</p></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Tour de taille</h2>' + (ta.length ? '<span class="sub num">' + nf(ta[ta.length - 1].v, 1) + ' cm le ' + fmtJ(ta[ta.length - 1].d) + '</span>' : '') + '</div>';
  if (!ta.length) h += '<p class="sub" style="max-width:62ch">Facultatif. Il se note avec la pesée, au niveau du nombril, debout, sans serrer le mètre.</p>';
  else h += (obj.taille ? '<div class="tape" data-tape="taille"></div>' : '') + (tp.length > 1 ? '<div class="chart" data-chart="taille"></div>' : '<p class="hint">La courbe se dessine à partir de la deuxième mesure.</p>');
  h += '</section>';
  const ms = mesures(S.body).reverse().slice(0, 12);
  h += '<section class="sec"><div class="sec-h"><h2>Mesures notées</h2></div><div class="rows">' + ms.map(m => '<button class="row" data-a="mesure" data-d="' + esc(m.d) + '"><span class="row-m"><span class="row-t">' + cap(fmtJ(m.d, { weekday: 'short', day: 'numeric', month: 'long' })) + '</span></span><span class="row-v num">' + (m.p != null ? nf(m.p, 1) + ' kg' : '') + (m.p != null && m.t != null ? ', ' : '') + (m.t != null ? nf(m.t, 1) + ' cm' : '') + '</span>' + ic('chevron-right') + '</button>').join('') + '</div></section>';
  return h + '<p class="hint" style="margin-top:22px;max-width:62ch">La balance ne change rien à ta tournée. Si tu préfères ne plus la voir, choisis « Je ne veux pas parler de poids » dans les réglages.</p>';
}
/* Commencer (ou reprendre) le suivi du poids depuis le suivi ou les réglages. */
ACTIONS.suivre = el => openSheet('suivre', { but: (el && el.dataset.but) || 'stable' });
SHEETS.suivre = sh => {
  const p = S.profile, lw = latestWeight(S.body);
  return { t: 'Suivre mon poids', h: '<form data-f="suivre" id="f-suivre">' + butsHtml('but', sh.but, true) + mesuresHtml(sh.but, p, lw ? fv(lw.v) : '') + '</form>', f: '<button class="btn line" data-a="close">Annuler</button><button class="btn" form="f-suivre">Enregistrer</button>' };
};
FORMS.suivre = f => {
  const but = f.but.value === 'perdre' ? 'perdre' : 'stable', v = lireMesures(f, but); if (!v) return;
  closeSheet(true);
  mutate('body', b => { b.m = b.m || {}; b.m[TODAY] = Object.assign({}, b.m[TODAY], { p: v.poids }); }, { quiet: true });
  if (mutate('profile', p => { p.but = but; p.naissance = Math.round(v.naissance); p.taille = Math.round(v.taille); p.activite = v.activite; p.obj = Object.assign({}, p.obj, { poids: v.obj || null }); if (!v.obj) { delete p.obj.date; delete p.obj.de; if (p.rythme === 'date') p.rythme = 'doux'; } if (!p.depart) p.depart = TODAY; })) toast('C’est noté');
};

/* =====================================================================
   Réglages
   ===================================================================== */
ACTIONS.reglages = () => openSheet('reglages');
const ciblesTxt = T => (!T ? '' : T.repere ? 'Repère actuel : 2 000 kcal par jour, celui des étiquettes.' : 'Repère actuel : ' + nf(T.repos) + ' kcal par jour' + (T.def > 0 ? ', soit environ ' + nf(T.parSemaine, 1) + ' kg par semaine.' : ', au maintien.') + (T.bas ? ' Ton IMC est déjà bas : l’appli ne propose pas de déficit.' : ''));
SHEETS.reglages = sh => {
  const p = S.profile, T = TG, suivi = p.but !== 'aucun';
  let h = '<h3 style="margin-top:14px">Ambiance</h3><p class="hint" style="margin:4px 0 10px">Les couleurs de l’appli et de tes décors.</p>' + choixAmbiance();
  h += '<h3 style="margin-top:22px">Profil</h3>' + fld('r-prenom', 'Nom affiché', p.prenom || '', { c: 'reg' });
  if (suivi && p.taille) h += '<div class="grid2">' + fld('r-naissance', 'Année de naissance', p.naissance, { mode: 'numeric', c: 'reg' }) + fld('r-taille', 'Taille (cm)', p.taille, { mode: 'numeric', c: 'reg' }) + '</div>';
  h += '<h3 style="margin-top:22px">Côté poids</h3>' + sel('r-but', 'Mon choix', p.but || 'stable', BUTS.map(b => [b[0], b[1]]), 'but');
  if (p.but === 'perdre') h += sel('r-rythme', 'Rythme', RYTHMES[p.rythme] ? p.rythme : 'doux', Object.keys(RYTHMES).filter(k => k !== 'maintien' && (k !== 'date' || (p.obj && p.obj.date))).map(k => [k, RYTHMES[k][1] + (RYTHMES[k][0] ? ' (−' + Math.round(RYTHMES[k][0] * 100) + ' %)' : '')]), 'reg');
  if (suivi && p.taille) h += sel('r-activite', 'Au quotidien', p.activite || 'debout', Object.keys(ACTIVITES).map(k => [k, ACTIVITES[k][1]]), 'reg');
  h += '<p class="hint" id="r-cibles">' + ciblesTxt(T) + '</p>';
  h += '<h3 style="margin-top:22px">Eau</h3>' + fld('r-eau', 'Eau par jour (L)', fv((p.eau || 2000) / 1000), { mode: 'decimal', c: 'reg', hint: 'Un verre compte pour 25 cl : 2 litres font 8 verres.' });
  h += reglagesHeures(p);
  if (AUTONOME) h += reglagesRappels(sh) + reglagesAssistant();
  const exp = LS.get('tz1:export');
  h += '<h3 style="margin-top:22px">Tes données</h3><p class="hint" style="margin-top:4px;max-width:62ch">Tout ce que tu notes est gardé sur cet appareil uniquement, jamais en ligne. Exporte une sauvegarde de temps en temps : si tu changes de téléphone ou vides les données du navigateur, elle seule permet de tout retrouver.'
    + (exp ? ' Dernier export le ' + new Date(exp).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '.' : '') + '</p>'
    + '<div class="acts"><button class="btn line" data-a="export">Exporter mes données</button><button class="btn line" data-a="importer">Importer</button></div>';
  if (AUTONOME && !estInstallee()) h += '<h3 style="margin-top:22px">Installer Tizi Ana</h3>' + (INSTALL ? '<div class="acts"><button class="btn line" data-a="installer">Installer sur l’écran d’accueil</button></div>' : '<p class="hint" style="margin-top:4px">Dans Chrome, ouvre le menu ⋮ puis « Ajouter à l’écran d’accueil ». Tizi Ana s’ouvre ensuite comme une appli, même sans réseau.</p>');
  h += '<p class="hint" style="margin-top:22px">Tizi Ana, version du ' + VERSION + '.</p>';
  return { t: 'Réglages', h };
};
/* Changer d'avis côté poids : vers « perdre » ou « stable », il faut une taille et une pesée ; vers « aucun », plus rien n'est demandé. */
CHANGES.but = el => {
  const v = el.value, p = S.profile;
  if (v !== 'aucun' && (!p.taille || !latestWeight(S.body))) { el.value = p.but || 'aucun'; return openSheet('suivre', { but: v }); }
  if (mutate('profile', q => { q.but = v; if (v !== 'perdre' && q.rythme === 'date') q.rythme = 'doux'; }, { quiet: true })) { TG = computeTargets(S.profile, S.body, TODAY); renderSheet(); scheduleRender(); }
};
