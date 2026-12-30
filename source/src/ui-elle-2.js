/* =====================================================================
   INTERFACE (3/4, seconde partie) : ses tâches et ses chansons (titres, rendez-vous création, carnet d'idées, mélodies fredonnées).
   ===================================================================== */

/* ---------- Tâches ---------- */
const lesTaches = () => (S.taches && S.taches.l) || [];
/* Une tâche : sa case, son texte, puis la pastille de son domaine (à sa couleur) et le moment prévu.
   o.sansDom : sans la pastille, quand la liste est déjà rangée par domaine ; o.quand : le moment à afficher faute de précision. */
function tacheHtml(t, o) {
  o = o && typeof o === 'object' && !Array.isArray(o) ? o : {};
  const f = tacheFaite(t, TODAY), dom = DOMAINE_L[t.dom] ? t.dom : 'perso', quand = quandTache(t, TODAY) || o.quand || '';
  const meta = (o.sansDom ? '' : '<span class="dom">' + DOMAINE_L[dom] + '</span>') + (quand ? '<span>' + esc(quand) + '</span>' : '');
  return '<div class="tache d-' + dom + (f ? ' fait' : '') + '"><button class="coche" data-a="tache-coche" data-id="' + esc(t.id) + '" aria-pressed="' + f + '" aria-label="' + (f ? 'Faite, toucher pour annuler : ' : 'Barrer : ') + esc(t.t) + '">' + (f ? ic('check', 's') : '') + '</button>'
    + '<button class="txt" data-a="tache" data-id="' + esc(t.id) + '" aria-label="Modifier : ' + esc(t.t) + ' (' + DOMAINE_L[dom] + ')"><b>' + esc(t.t) + '</b>' + (meta ? '<small>' + meta + '</small>' : '') + '</button></div>';
}
VIEWS.taches = () => {
  const L = lesTaches(), parDom = (S.taches && S.taches.vue) === 'domaine', dom = !parDom && DOMAINE_L[UI.domaine] ? UI.domaine : '', r = rangerTaches(dom ? L.filter(t => t.dom === dom) : L, TODAY), fa = r.auj.filter(t => tacheFaite(t, TODAY)).length;
  let h = '<p class="sub num" style="margin-top:4px">' + cap(fmtLong(TODAY)) + (r.auj.length ? ' · ' + fa + ' sur ' + r.auj.length + (fa > 1 ? ' faites' : ' faite') : '') + '</p>';
  if (!L.length) return h + '<section class="carte" style="margin-top:16px"><h3>Ta liste est vide</h3><p style="margin-top:6px;max-width:62ch">Note ce que tu veux faire : une répétition, un appel pour Sensioria, une idée de chanson à creuser. Tu barres d’un geste quand c’est fait, et chaque jour où tu barres une tâche fait avancer ta tournée.</p>'
    + '<div class="acts"><button class="btn" data-a="tache-nouv">' + ic('plus', 's') + 'Ma première tâche</button>' + boutonDicter() + '</div></section>';
  h += '<div class="seg" role="group" aria-label="Rangement des tâches">' + [['moment', 'Par moment'], ['domaine', 'Par domaine']].map(o => '<button data-a="taches-vue" data-v="' + o[0] + '" aria-pressed="' + ((parDom ? 'domaine' : 'moment') === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
  if (parDom) {          // rangées par domaine : un bloc par domaine, à sa couleur ; dans chaque bloc, d'abord ce qui est pour aujourd'hui
    const reste = r.auj.map(t => [t, 'aujourd’hui']).concat(r.sem.map(t => [t, 'cette semaine']), r.tard.map(t => [t, 'plus tard']));
    for (const d of DOMAINES) {
      const a = reste.filter(x => (DOMAINE_L[x[0].dom] ? x[0].dom : 'perso') === d[0]); if (!a.length) continue;
      const af = a.filter(x => !tacheFaite(x[0], TODAY)).length;
      h += '<section class="sec" style="margin-top:20px"><div class="sec-h"><h2><i class="pt d-' + d[0] + '"></i>' + d[1] + '</h2><span class="sub num">' + (af ? af + ' à faire' : 'Tout est fait') + '</span></div>' + a.map(x => tacheHtml(x[0], { sansDom: true, quand: x[1] })).join('') + '</section>';
    }
    if (!reste.length) h += '<p class="sub" style="margin-top:20px">Rien à faire pour l’instant.</p>';
  } else {
    h += '<div class="chips" style="margin-top:12px" role="group" aria-label="Domaine">' + [['', 'Tout']].concat(DOMAINES).map(o => '<button class="chip' + (o[0] ? ' d-' + o[0] : '') + '" data-a="sub" data-k="domaine" data-v="' + o[0] + '" aria-pressed="' + (dom === o[0]) + '">' + (o[0] ? '<i class="pt"></i>' : '') + o[1] + '</button>').join('') + '</div>';
    const bloc = (titre, a, vide) => (a.length || vide ? '<section class="sec" style="margin-top:20px"><div class="sec-h"><h2>' + titre + '</h2></div>' + (a.length ? a.map(t => tacheHtml(t)).join('') : '<p class="sub">' + vide + '</p>') + '</section>' : '');
    h += bloc('Aujourd’hui', r.auj, dom ? 'Rien pour aujourd’hui dans ce domaine.' : 'Rien de prévu aujourd’hui.') + bloc('Cette semaine', r.sem, '') + bloc('Plus tard', r.tard, '');
  }
  h += '<div class="acts"><button class="btn" data-a="tache-nouv">' + ic('plus', 's') + 'Nouvelle tâche</button>' + boutonDicter() + '</div>';
  if (r.faites.length) h += '<details class="tbl" style="margin-top:22px"><summary>Déjà faites (' + r.faites.length + ')</summary>' + r.faites.slice(0, 40).map(t => tacheHtml(t)).join('') + '<div class="acts"><button class="btn quiet sm" data-a="taches-vider">Effacer les tâches faites</button></div></details>';
  return h;
};
/* Le rangement choisi (par moment ou par domaine) est gardé avec ses tâches : elle le retrouve à chaque ouverture. */
ACTIONS['taches-vue'] = el => { const v = el.dataset.v === 'domaine' ? 'domaine' : 'moment'; if (((S.taches && S.taches.vue) === 'domaine' ? 'domaine' : 'moment') === v) return; mutate('taches', x => { if (v === 'domaine') x.vue = 'domaine'; else delete x.vue; }); };
ACTIONS['tache-coche'] = el => {
  const id = el.dataset.id, t = lesTaches().find(x => x.id === id); if (!t) return;
  const etait = tacheFaite(t, TODAY), quand = t.f, deja = (S.days[TODAY] && S.days[TODAY].tf) || 0;
  if (!mutate('taches', x => { const y = x.l.find(z => z.id === id); if (!y) return; if (etait) delete y.f; else y.f = TODAY; }, { quiet: true })) return;
  if (!etait) { mutate('days/' + TODAY, day => { day.tf = (day.tf || 0) + 1; }); toast(deja ? 'Barrée' : 'Barrée. Ta journée compte pour la tournée'); }
  else if (quand === TODAY) mutate('days/' + TODAY, day => { day.tf = Math.max(0, (day.tf || 0) - 1); if (!day.tf) delete day.tf; });
  else scheduleRender();
};
/* Dictée : là où le navigateur sait transcrire la voix (Chrome sur Android), un micro remplit le champ à sa place.
   La transcription est faite par le service vocal du navigateur, pas par l'appli, qui n'enregistre rien. Sur Android elle n'a pas lieu
   sur le téléphone : la voix passe par le service vocal de Google le temps d'être transcrite, et il faut du réseau ; l'appli le dit sous le champ.
   Le jour où le téléphone saura transcrire sur place, la dictée s'y fera (processLocally). Sans ce service, aucun micro ne s'affiche. */
const Dictee = window.SpeechRecognition || window.webkitSpeechRecognition || null, LANGUE_DICTEE = 'fr-BE';
let DICTEE = null, DICTEE_SUR_PLACE = false;
if (Dictee && Dictee.available) { try { Dictee.available({ langs: [LANGUE_DICTEE], processLocally: true }).then(v => { DICTEE_SUR_PLACE = v === 'available'; }, () => {}); } catch (e) { /* rien */ } }
const dicteeAvis = () => 'Touche le micro pour dicter.' + (DICTEE_SUR_PLACE ? '' : ' Ta voix est transcrite par le service vocal de Google.');
const avecMicro = (champ, id) => !Dictee ? champ : champ.replace(/(<input[^>]*>)/, '<div class="avec-micro">$1<button type="button" class="micro" data-a="dicter" data-champ="' + id + '" aria-pressed="false" aria-label="Dicter">' + ic('mic') + '</button></div>')
  .replace(/<\/div>$/, '<span class="hint" id="dictee-msg" role="status">' + dicteeAvis() + '</span></div>');
const boutonDicter = () => (Dictee ? '<button class="btn line" data-a="tache-dicter" aria-label="Dicter une tâche">' + ic('mic', 's') + 'Dicter</button>' : '');
ACTIONS.dicter = el => {
  if (DICTEE) { try { DICTEE.stop(); } catch (e) { /* rien */ } return; }          // un second appui arrête l'écoute
  if (Dictee && $('#' + el.dataset.champ)) ecouter(el.dataset.champ, LANGUE_DICTEE);
};
function ecouter(id, langue) {
  const dire = t => { const m = $('#dictee-msg'); if (m) m.textContent = t; }, bouton = () => document.querySelector('.micro[data-champ="' + id + '"]'), champ = $('#' + id);
  if (!champ) return;
  let r; try { r = new Dictee(); } catch (e) { return dire('La dictée n’est pas disponible ici. Tu peux taper ta tâche.'); }
  const avant = champ.value.trim(); let recu = false, erreur = null, repli = false;
  r.lang = langue; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
  if (DICTEE_SUR_PLACE) { try { r.processLocally = true; } catch (e) { /* rien */ } }
  r.onstart = () => { const b = bouton(); if (b) { b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-label', 'Arrêter la dictée'); } dire('Je t’écoute… Touche le micro pour arrêter.'); };
  r.onresult = e => {
    let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
    t = t.replace(/\s+/g, ' ').trim(); if (!t) return;
    const c = $('#' + id); if (c) { c.value = (avant ? avant + ' ' + t : t.charAt(0).toUpperCase() + t.slice(1)).slice(0, 140); recu = true; }
  };
  r.onerror = e => {
    const k = e && e.error;
    if (k === 'language-not-supported' && langue !== 'fr-FR') { repli = true; return; }          // le français de Belgique n'est pas connu de ce téléphone : on reprend en français de France
    erreur = k === 'aborted' ? '' : k === 'not-allowed' || k === 'service-not-allowed' ? 'Le micro n’est pas autorisé pour Tizi Ana. Autorise-le dans les réglages du téléphone, ou tape ta tâche.'
      : k === 'network' ? 'La dictée a besoin d’une connexion. Tu peux taper ta tâche.' : k === 'no-speech' ? 'Je n’ai rien entendu. Touche le micro pour réessayer.'
      : k === 'audio-capture' ? 'Le micro n’est pas disponible. Tu peux taper ta tâche.' : 'La dictée n’a pas marché cette fois. Tu peux taper ta tâche.';
  };
  r.onend = () => {
    if (DICTEE === r) DICTEE = null;
    if (repli && SHEET && $('#' + id)) return ecouter(id, 'fr-FR');
    const b = bouton(); if (b) { b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Dicter'); }
    dire(erreur || (recu ? 'C’est noté. Corrige si besoin, puis valide.' : dicteeAvis()));
  };
  try { r.start(); DICTEE = r; } catch (e) { dire('La dictée n’a pas pu démarrer. Tu peux taper ta tâche.'); }
}
/* « Dicter » sur l'écran des tâches : ouvre une nouvelle tâche et écoute tout de suite. */
ACTIONS['tache-dicter'] = () => { if (lesTaches().length >= MAX_TACHES) return toast('Ta liste est pleine : efface des tâches faites pour en ajouter.'); openSheet('tache', {}); const b = document.querySelector('.micro[data-champ="t"]'); if (b) ACTIONS.dicter(b); };
ACTIONS['tache-nouv'] = () => { if (lesTaches().length >= MAX_TACHES) return toast('Ta liste est pleine : efface des tâches faites pour en ajouter.'); openSheet('tache', {}); };
ACTIONS.tache = el => openSheet('tache', { id: el.dataset.id });
SHEETS.tache = sh => {
  const t = sh.id ? lesTaches().find(x => x.id === sh.id) : null, dim = addDays(mondayOf(TODAY), 6);
  if (sh.id && !t) return { t: 'Tâche', h: '<p class="empty">Cette tâche n’existe plus.</p>' };
  const quand = !t ? 'auj' : t.q === 'libre' ? 'libre' : t.q === 'sem' ? 'sem' : t.d <= TODAY ? 'auj' : t.d === addDays(TODAY, 1) ? 'demain' : 'date';
  return { t: t ? 'Modifier la tâche' : 'Nouvelle tâche', h: '<form data-f="tache" id="f-tache">' + avecMicro(fld('t', 'Ce que tu veux faire', t ? t.t : '', { ph: 'Répétition, appel, courses…' }), 't')
    + sel('dom', 'Domaine', t ? t.dom : (DOMAINE_L[UI.domaine] ? UI.domaine : 'perso'), DOMAINES)
    + '<div class="grid2">' + sel('q', 'Pour quand', quand, [['auj', 'Aujourd’hui'], ['demain', 'Demain'], ['sem', 'Cette semaine'], ['date', 'Un jour précis'], ['libre', 'Un jour, sans date']], 'tache-q')
    + '<div id="t-date"' + (quand === 'date' ? '' : ' hidden') + '>' + fld('d', 'Le', t && quand === 'date' ? t.d : addDays(TODAY, 2), { type: 'date', min: TODAY, max: addDays(TODAY, 730) }) + '</div></div>'
    + sel('rep', 'Elle revient', (t && t.rep) || '', [['', 'Non, une seule fois'], ['j', 'Chaque jour'], ['s', 'Chaque semaine']])
    + '<p class="hint" style="max-width:62ch">Une tâche qui revient se rebarre chaque jour ou chaque semaine. Une tâche non faite reste simplement dans ta liste, jusqu’à dimanche ' + fmtJ(dim, { day: 'numeric', month: 'long' }) + ' et au-delà.</p></form>',
    f: (t ? '<button class="btn line" data-a="tache-suppr">Supprimer</button>' : '') + '<button class="btn" form="f-tache">' + (t ? 'Enregistrer' : 'Ajouter') + '</button>' };
};
CHANGES['tache-q'] = el => { const d = $('#t-date'); if (d) d.hidden = el.value !== 'date'; };
FORMS.tache = f => {
  const txt = f.t.value.trim().slice(0, 140); if (!txt) return toast('Écris ce que tu veux faire.');
  const q0 = f.q.value, rep = f.rep.value === 'j' || f.rep.value === 's' ? f.rep.value : '', id = SHEET.id, date = f.d.value;
  if (q0 === 'date' && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < TODAY)) return toast('Choisis une date à venir.');
  const quand = q0 === 'auj' ? { q: 'jour', d: TODAY } : q0 === 'demain' ? { q: 'jour', d: addDays(TODAY, 1) } : q0 === 'sem' ? { q: 'sem', d: mondayOf(TODAY) } : q0 === 'date' ? { q: 'jour', d: date } : { q: 'libre' };
  const dom = DOMAINE_L[f.dom.value] ? f.dom.value : 'perso';
  closeSheet(true);
  if (mutate('taches', x => {
    x.l = x.l || [];
    let t = id ? x.l.find(z => z.id === id) : null;
    if (!t) { t = { id: newId(), c: TODAY }; x.l.push(t); }
    const garde = id && q0 === 'auj' && t.q === 'jour' && t.d <= TODAY;          // « aujourd'hui » sur une tâche plus ancienne : elle garde son jour d'origine
    t.t = txt; t.dom = dom; t.q = quand.q; if (!garde) { if (quand.d) t.d = quand.d; else delete t.d; }
    if (rep) t.rep = rep; else delete t.rep;
  })) toast(id ? 'Tâche modifiée' : 'Tâche ajoutée');
};
ACTIONS['tache-suppr'] = () => { const id = SHEET.id; closeSheet(true); if (mutate('taches', x => { x.l = (x.l || []).filter(z => z.id !== id); })) toast('Tâche supprimée'); };
ACTIONS['taches-vider'] = () => confirmer('Effacer les tâches faites ?', 'Les tâches déjà barrées les jours précédents quittent ta liste. Tes applaudissements restent.', 'Effacer', () => { mutate('taches', x => { x.l = (x.l || []).filter(z => z.rep || !z.f || z.f === TODAY); }); });

/* ---------- Chansons ---------- */
const lesTitres = () => (S.chansons && S.chansons.l) || [];
const lesIdees = () => (S.chansons && S.chansons.idees) || [];
const DISQUE = '<svg class="vinyle" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><circle cx="24" cy="24" r="15" class="s"/><circle cx="24" cy="24" r="10.5" class="s"/><circle cx="24" cy="24" r="6" class="c"/><circle cx="24" cy="24" r="1.6" class="t"/></svg>';
const pasHtml = c => '<span class="pas" aria-hidden="true">' + ETAPES.map((_, i) => '<i' + (c.e && c.e[i] ? ' class="ok"' : '') + '></i>').join('') + '</span>';
VIEWS.chansons = () => {
  const L = lesTitres(), finies = L.filter(chansonFinie).length, sc = SERIES.crea, auj = (S.days[TODAY] && S.days[TODAY].sc) || 0, idees = lesIdees();
  const faites = L.reduce((n, c) => n + etapesFaites(c), 0), pct = clamp(faites / (ALBUM * ETAPES.length) * 100, 0, 100);
  let h = '<p class="sub" style="margin-top:4px">Tes propres titres, une étape à la fois</p>';
  h += '<section class="carte album" style="margin-top:14px"><div class="scene-t"><div><h3>Mon premier album</h3><p class="sub num">' + (L.length ? pl(L.length, 'titre', 'titres') + ', ' + (finies ? pl(finies, 'terminé', 'terminés') : 'aucun terminé pour l’instant') : 'Il commence par une idée') + '</p></div>' + DISQUE + '</div>'
    + '<span class="meter" style="--v:' + pct.toFixed(1) + '" role="img" aria-label="' + finies + ' titres terminés sur ' + ALBUM + '"><i></i></span><p class="hint">' + ETAPES.join(' · ') + '</p></section>';

  h += '<section class="sec"><div class="sec-h"><h2>Mes titres</h2><button class="link" data-a="titre-nouv">Nouveau titre</button></div>';
  if (!L.length) h += '<p class="sub" style="max-width:62ch">Donne un nom, même provisoire, à ta première chanson. Tu avanceras étape par étape, à ton rythme.</p>';
  else h += L.map(c => { const n = etapesFaites(c), pr = prochaineEtape(c); return '<button class="titre' + (pr == null ? ' fini' : '') + '" data-a="titre" data-id="' + esc(c.id) + '"><span class="row-m"><span class="row-t">' + esc(c.t) + '</span><span class="sub num">' + (pr == null ? 'Terminée' : n + ' sur ' + ETAPES.length + ' · prochaine étape : ' + ETAPES[pr].toLowerCase()) + '</span>' + pasHtml(c) + '</span>' + ic('chevron-right') + '</button>'; }).join('');
  h += '</section>';

  /* Rendez-vous création : deux séances de vingt minutes par semaine */
  const r = MIN ? Math.max(0, Math.ceil((MIN.fin - Date.now()) / 1000)) : 0;
  h += '<section class="sec"><div class="sec-h"><h2>Rendez-vous création</h2></div><div class="carte"><div class="scene-t"><div><h3 class="num">' + pl(sc.faites, 'séance', 'séances') + ' sur ' + sc.prevues + ' cette semaine</h3><p class="sub num">'
    + (sc.auj ? (sc.n > 1 ? sc.n + ' semaines de suite. Belle régularité' : 'Tes deux rendez-vous sont tenus') : sc.n ? 'Série de ' + pl(sc.n, 'semaine', 'semaines') + ' en jeu' : 'Deux fois ' + MINUTES_CREA + ' minutes, rien que pour tes chansons') + '</p></div>' + ic('timer') + '</div>';
  if (MIN) h += '<p class="minuteur num" id="minuteur" role="timer" aria-live="off">' + Math.floor(r / 60) + ' min ' + String(r % 60).padStart(2, '0') + '</p><div class="acts"><button class="btn line" data-a="minuteur-stop">Arrêter le minuteur</button><button class="btn" data-a="seance">J’ai fini</button></div>';
  else h += '<div class="acts"><button class="btn line" data-a="minuteur">' + ic('play', 's') + 'Lancer ' + MINUTES_CREA + ' minutes</button><button class="btn" data-a="seance">Séance faite</button></div>';
  h += (auj ? '<p class="hint num" style="margin-top:10px">' + pl(auj, 'séance notée', 'séances notées') + ' aujourd’hui. <button class="link" data-a="seance-annuler" style="padding:0">Annuler la dernière</button></p>' : '') + '</div></section>';

  /* Carnet d'idées */
  h += '<section class="sec"><div class="sec-h"><h2>Carnet d’idées</h2></div><div class="acts" style="margin-top:0"><button class="btn line" data-a="idee-nouv">' + ic('lightbulb', 's') + 'Noter une idée</button><button class="btn line" data-a="melodie">' + ic('mic', 's') + 'Fredonner</button></div>';
  if (!idees.length) h += '<p class="sub" style="margin-top:12px;max-width:62ch">Une phrase entendue, un bout de refrain, un air qui te trotte dans la tête : garde-les ici avant qu’ils s’envolent.</p>';
  else h += '<div class="rows" style="margin-top:8px">' + idees.slice().sort((a, b) => (b.d || '').localeCompare(a.d || '')).slice(0, 60).map(i => '<div class="idee">' + (i.a ? '<button class="ibtn jouer" data-a="melodie-jouer" data-id="' + esc(i.id) + '" aria-label="Écouter la mélodie">' + ic(JOUE === i.id ? 'square' : 'play') + '</button>' : '<span class="ibtn" aria-hidden="true">' + ic('lightbulb') + '</span>')
    + '<button class="plan-n" data-a="idee" data-id="' + esc(i.id) + '"><span class="row-t">' + esc(i.t || 'Mélodie fredonnée') + '</span><span class="sub num">' + cap(fmtJ(i.d, { day: 'numeric', month: 'long' })) + (i.a ? ' · mélodie de ' + (i.s || 0) + ' s' : '') + '</span></button></div>').join('') + '</div>';
  return h + '</section>';
};

/* Titres */
ACTIONS['titre-nouv'] = () => { if (lesTitres().length >= MAX_TITRES) return toast('Ton carnet de titres est plein.'); openSheet('titre', {}); };
ACTIONS.titre = el => openSheet('titre', { id: el.dataset.id });
SHEETS.titre = sh => {
  const c = sh.id ? lesTitres().find(x => x.id === sh.id) : null;
  if (sh.id && !c) return { t: 'Titre', h: '<p class="empty">Ce titre n’existe plus.</p>' };
  return { t: c ? 'Ma chanson' : 'Nouveau titre', h: '<form data-f="titre" id="f-titre">' + fld('t', 'Titre', c ? c.t : '', { ph: 'Un titre, même provisoire' })
    + '<span class="flabel" style="display:block;margin-top:14px;font-weight:600;font-size:14px">Où en es-tu ?</span>' + ETAPES.map((e, i) => '<label class="check"><input type="checkbox" name="e' + i + '"' + (c && c.e && c.e[i] ? ' checked' : '') + '><span><b>' + e + '</b><br><small class="sub">' + ETAPES_AIDE[i] + '</small></span></label>').join('')
    + '<div class="f"><label for="n">Paroles, notes, accords</label><textarea class="in" id="n" name="n" rows="6" style="min-height:140px">' + esc(c ? c.n || '' : '') + '</textarea></div></form>',
    f: (c ? '<button class="btn line" data-a="titre-suppr">Supprimer</button>' : '') + '<button class="btn" form="f-titre">Enregistrer</button>' };
};
FORMS.titre = f => {
  const t = f.t.value.trim().slice(0, 80); if (!t) return toast('Donne un titre, même provisoire.');
  const e = ETAPES.map((_, i) => (f['e' + i].checked ? 1 : 0)), n = f.n.value.slice(0, 6000), id = SHEET.id, avant = id ? lesTitres().find(x => x.id === id) : null, finie = e.every(Boolean), etaitFinie = !!avant && chansonFinie(avant);
  closeSheet(true);
  if (mutate('chansons', x => { x.l = x.l || []; let c = id ? x.l.find(z => z.id === id) : null; if (!c) { c = { id: newId(), c: TODAY }; x.l.push(c); } c.t = t; c.e = e; c.n = n; })) toast(finie && !etaitFinie ? 'Chanson terminée. Bravo' : id ? 'Chanson enregistrée' : 'Titre ajouté');
};
ACTIONS['titre-suppr'] = () => { const id = SHEET.id; confirmer('Supprimer ce titre ?', 'Le titre, ses étapes et ses notes seront effacés.', 'Supprimer', () => { mutate('chansons', x => { x.l = (x.l || []).filter(z => z.id !== id); }); }); };

/* Rendez-vous création : la séance se note à la main, ou toute seule à la fin du minuteur. */
let MIN = LS.get('tz1:minuteur'), minT = 0;
function noterSeance(auto) {
  if (!S.profile) return;
  if (mutate('days/' + TODAY, day => { day.sc = Math.min(9, (day.sc || 0) + 1); })) toast(auto ? MINUTES_CREA + ' minutes de création : séance notée' : 'Séance de création notée');
  if (auto) { try { if (navigator.vibrate) navigator.vibrate([120, 80, 120]); } catch (e) { /* pas de vibreur */ } }
}
function minuteurTic() {
  if (!MIN || !MIN.fin) { MIN = null; clearInterval(minT); minT = 0; return; }
  const r = Math.ceil((MIN.fin - Date.now()) / 1000), el = $('#minuteur');
  if (r <= 0) {
    const vieux = Date.now() - MIN.fin > 12 * 3600e3;          // minuteur oublié depuis longtemps : il s'efface sans rien noter
    MIN = null; LS.set('tz1:minuteur', null); clearInterval(minT); minT = 0;
    if (!vieux) noterSeance(true); else scheduleRender();
    return;
  }
  if (el) el.textContent = Math.floor(r / 60) + ' min ' + String(r % 60).padStart(2, '0');
}
function reprendreMinuteur() { if (MIN && !minT) { minT = setInterval(minuteurTic, 1000); minuteurTic(); } }
ACTIONS.minuteur = () => { MIN = { fin: Date.now() + MINUTES_CREA * 60000 }; LS.set('tz1:minuteur', MIN); reprendreMinuteur(); render(); };
ACTIONS['minuteur-stop'] = () => { MIN = null; LS.set('tz1:minuteur', null); clearInterval(minT); minT = 0; render(); };
ACTIONS.seance = () => { if (MIN) { MIN = null; LS.set('tz1:minuteur', null); clearInterval(minT); minT = 0; } noterSeance(false); };
ACTIONS['seance-annuler'] = () => { mutate('days/' + TODAY, day => { day.sc = Math.max(0, (day.sc || 0) - 1); if (!day.sc) delete day.sc; }); };

/* Carnet d'idées : du texte */
ACTIONS['idee-nouv'] = () => { if (lesIdees().length >= MAX_IDEES) return toast('Ton carnet est plein : fais un peu de tri.'); openSheet('idee', {}); };
ACTIONS.idee = el => openSheet('idee', { id: el.dataset.id });
SHEETS.idee = sh => {
  const i = sh.id ? lesIdees().find(x => x.id === sh.id) : null;
  if (sh.id && !i) return { t: 'Idée', h: '<p class="empty">Cette idée n’existe plus.</p>' };
  return { t: i ? (i.a ? 'Ma mélodie' : 'Mon idée') : 'Nouvelle idée', h: '<form data-f="idee" id="f-idee"><div class="f"><label for="t">' + (i && i.a ? 'Un mot pour la retrouver' : 'Ton idée') + '</label><textarea class="in" id="t" name="t" rows="4">' + esc(i ? i.t || '' : '') + '</textarea></div></form>'
    + (i && i.a ? '<p class="hint">Mélodie de ' + (i.s || 0) + ' secondes, gardée sur ce téléphone.</p>' : ''),
    f: (i ? '<button class="btn line" data-a="idee-suppr">Supprimer</button>' : '') + '<button class="btn" form="f-idee">Enregistrer</button>' };
};
FORMS.idee = f => {
  const t = f.t.value.trim().slice(0, 600), id = SHEET.id, i0 = id ? lesIdees().find(x => x.id === id) : null;
  if (!t && !(i0 && i0.a)) return toast('Écris ton idée.');
  closeSheet(true);
  if (mutate('chansons', x => { x.idees = x.idees || []; let i = id ? x.idees.find(z => z.id === id) : null; if (!i) { i = { id: newId(), d: TODAY }; x.idees.push(i); } i.t = t; })) toast(id ? 'Idée enregistrée' : 'Idée notée');
};
ACTIONS['idee-suppr'] = () => { const id = SHEET.id, i = lesIdees().find(x => x.id === id); confirmer('Supprimer ?', i && i.a ? 'La mélodie sera effacée de ce téléphone.' : 'Cette idée sera effacée.', 'Supprimer', () => { if (i && i.a) MELODIES.oter(id); mutate('chansons', x => { x.idees = (x.idees || []).filter(z => z.id !== id); }); }); };

/* ---------- Mélodies fredonnées ----------
   Le son est rangé dans le navigateur de cet appareil (IndexedDB) : jamais envoyé, ni dans la sauvegarde exportée, ni ailleurs.
   Si ce stockage ou le micro ne sont pas disponibles, l'appli le dit simplement. */
const MELODIES = {
  db: null,
  ouvrir() {
    return new Promise(ok => {
      if (this.db) return ok(true);
      try { const r = indexedDB.open('tizi-ana', 1); r.onupgradeneeded = () => { r.result.createObjectStore('melodies'); }; r.onsuccess = () => { this.db = r.result; ok(true); }; r.onerror = () => ok(false); r.onblocked = () => ok(false); }
      catch (e) { ok(false); }
    });
  },
  async op(mode, f) { if (!(await this.ouvrir())) return null; return new Promise(ok => { try { const tx = this.db.transaction('melodies', mode), rq = f(tx.objectStore('melodies')); tx.oncomplete = () => ok(rq.result === undefined ? true : rq.result); tx.onerror = () => ok(null); tx.onabort = () => ok(null); } catch (e) { ok(null); } }); },
  mettre(id, blob) { return this.op('readwrite', s => s.put(blob, id)); },
  lire(id) { return this.op('readonly', s => s.get(id)); },
  oter(id) { return this.op('readwrite', s => s.delete(id)); },
};
const MAX_MELODIE = 90;
let ENREG = null, JOUE = null, lecteur = null;
function arreterMicro() { if (!ENREG) return; clearInterval(ENREG.t); try { if (ENREG.rec && ENREG.rec.state !== 'inactive') ENREG.rec.stop(); } catch (e) { /* déjà arrêté */ } try { ENREG.flux.getTracks().forEach(p => p.stop()); } catch (e) { /* rien */ } ENREG = null; }
ACTIONS.melodie = () => { if (lesIdees().length >= MAX_IDEES) return toast('Ton carnet est plein : fais un peu de tri.'); openSheet('melodie', { etat: 'pret' }); };
SHEETS.melodie = sh => {
  const possible = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  let h, f = '';
  if (!possible || sh.etat === 'refus') h = '<p style="padding:12px 0;max-width:62ch">' + (!possible ? 'Le micro n’est pas disponible ici. Sur ton téléphone, l’appli te demandera l’autorisation de l’utiliser.' : AUTONOME ? 'Le micro n’est pas accessible. Autorise-le pour cette appli dans les réglages du téléphone, puis réessaie.' : 'Le micro n’est pas encore autorisé dans cet aperçu. Si une autorisation vient de t’être demandée, accepte-la puis réessaie ; sur le téléphone, l’appli demandera simplement la permission.') + '</p>';
  else if (sh.etat === 'pret') { h = '<p style="padding:12px 0;max-width:62ch">Fredonne ton air pendant qu’il est là. L’enregistrement reste sur ce téléphone et s’arrête tout seul au bout de ' + MAX_MELODIE + ' secondes.</p>'; f = '<button class="btn" data-a="melodie-go">' + ic('mic', 's') + 'Enregistrer</button>'; }
  else if (sh.etat === 'cours') { h = '<div class="enreg"><i aria-hidden="true"></i><p class="minuteur num" id="enreg-t" role="timer" aria-live="off">0 s</p><p class="sub">Enregistrement en cours…</p></div>'; f = '<button class="btn" data-a="melodie-stop">' + ic('square', 's') + 'Arrêter</button>'; }
  else { h = '<audio controls src="' + esc(sh.url) + '" style="width:100%;margin:14px 0 4px"></audio><form data-f="melodie" id="f-melodie">' + fld('t', 'Un mot pour la retrouver (facultatif)', sh.nom || '', { ph: 'Refrain, couplet, idée du matin…' }) + '</form>'; f = '<button class="btn line" data-a="melodie-refaire">Recommencer</button><button class="btn" form="f-melodie">Garder</button>'; }
  return { t: 'Fredonner une mélodie', h, f };
};
ACTIONS['melodie-go'] = async () => {
  const sh = SHEET; if (!sh || sh.name !== 'melodie' || ENREG) return;
  let flux;
  try { flux = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { if (SHEET === sh) { sh.etat = 'refus'; renderSheet(); } return; }
  if (SHEET !== sh) { flux.getTracks().forEach(p => p.stop()); return; }
  try {
    const rec = new MediaRecorder(flux), morceaux = [], t0 = Date.now();
    rec.ondataavailable = e => { if (e.data && e.data.size) morceaux.push(e.data); };
    rec.onstop = () => {
      const duree = Math.max(1, Math.round((Date.now() - t0) / 1000)), blob = new Blob(morceaux, { type: rec.mimeType || 'audio/webm' });
      try { flux.getTracks().forEach(p => p.stop()); } catch (e) { /* rien */ }
      if (ENREG && ENREG.rec === rec) { clearInterval(ENREG.t); ENREG = null; }
      if (SHEET !== sh || !blob.size) return;
      sh.etat = 'fini'; sh.blob = blob; sh.duree = duree; sh.url = URL.createObjectURL(blob); renderSheet();
    };
    ENREG = { rec, flux, t: setInterval(() => { const s = Math.round((Date.now() - t0) / 1000), el = $('#enreg-t'); if (el) el.textContent = s + ' s'; if (s >= MAX_MELODIE) arreterMicro(); }, 500) };
    rec.start(); sh.etat = 'cours'; renderSheet();
  } catch (e) { flux.getTracks().forEach(p => p.stop()); ENREG = null; sh.etat = 'refus'; renderSheet(); }
};
ACTIONS['melodie-stop'] = () => { if (ENREG && ENREG.rec && ENREG.rec.state !== 'inactive') ENREG.rec.stop(); };
ACTIONS['melodie-refaire'] = () => { const sh = SHEET; if (sh.url) { try { URL.revokeObjectURL(sh.url); } catch (e) { /* rien */ } } sh.url = null; sh.blob = null; sh.etat = 'pret'; renderSheet(); };
FORMS.melodie = async f => {
  const sh = SHEET; if (!sh || !sh.blob) return;
  const id = newId(), nom = f.t.value.trim().slice(0, 600), duree = sh.duree || 0;
  if (!(await MELODIES.mettre(id, sh.blob))) return toast('Ce téléphone refuse de garder l’enregistrement (stockage bloqué ou plein).');
  closeSheet(true);
  if (mutate('chansons', x => { x.idees = x.idees || []; x.idees.push({ id, t: nom, d: TODAY, a: 1, s: duree }); })) toast('Mélodie gardée dans ton carnet');
};
ACTIONS['melodie-jouer'] = async el => {
  const id = el.dataset.id;
  if (lecteur) { try { lecteur.pause(); URL.revokeObjectURL(lecteur.src); } catch (e) { /* rien */ } lecteur = null; }
  if (JOUE === id) { JOUE = null; return render(); }
  const blob = await MELODIES.lire(id);
  if (!blob || blob === true) return toast('Cette mélodie n’est plus sur ce téléphone.');
  const a = new Audio(URL.createObjectURL(blob)); lecteur = a; JOUE = id;
  a.onended = a.onerror = () => { if (lecteur === a) { try { URL.revokeObjectURL(a.src); } catch (e) { /* rien */ } lecteur = null; JOUE = null; scheduleRender(); } };
  try { await a.play(); } catch (e) { a.onerror(); return toast('Lecture impossible sur cet appareil.'); }
  render();
};
