/* =====================================================================
   INTERFACE (4/4) : suivi du poids, sauvegarde, rappels, démarrage. Repris de Rang S, sans le sport, les bilans ni le coach.
   ===================================================================== */
/* ---------- Suivi du poids et du tour de taille (l'écran est dans ui-elle.js) ---------- */
function dansPlage(a) { const n = UI.plage === '1m' ? 31 : UI.plage === '3m' ? 92 : 1e6, t = dayNum(TODAY) - n; return a.filter(x => dayNum(x.d) >= t); }
const jx = a => a.map(x => ({ x: dayNum(x.d), y: x.v }));
/* Ligne du plan daté, aux dates données (et bornée au plan). */
function lignePlan(dates) {
  const plan = TG && TG.plan; if (!plan || plan.passe || plan.atteint) return null;
  const xs = [...new Set(dates.filter(d => d >= plan.de.d && d <= plan.fin))].sort();
  return xs.length > 1 ? { name: 'Plan', dash: true, pts: xs.map(d => ({ x: dayNum(d), y: +poidsPlan(plan, d).toFixed(2) })) } : null;
}
CHARTS.poids = el => {
  const all = serie(S.body, 'p'), pts = dansPlage(all), obj = (S.profile.obj || {}).poids, dates = new Set(pts.map(p => p.d));
  const series = pts.length >= 8 ? [{ name: 'Moyenne sur 7 jours', color: 'var(--s1)', pts: jx(lissage(all).filter(x => dates.has(x.d))) }, { name: 'Pesées', line: false, pts: jx(pts) }] : [{ name: 'Poids', color: 'var(--s1)', pts: jx(pts) }];
  const lp = lignePlan(pts.map(p => p.d)); if (lp) series.push(lp);
  lineChart(el, { series, refs: obj ? [{ y: obj, label: 'Objectif ' + nf(obj, 1) + ' kg' }] : [], unit: 'kg', area: pts.length < 8, label: 'Évolution du poids' });
};
CHARTS.taille = el => { const obj = (S.profile.obj || {}).taille; lineChart(el, { series: [{ name: 'Tour de taille', color: 'var(--s1)', pts: jx(dansPlage(serie(S.body, 't'))) }], refs: obj ? [{ y: obj, label: 'Objectif ' + nf(obj, 1) + ' cm' }] : [], unit: 'cm', area: true, h: 180, label: 'Évolution du tour de taille' }); };

/* Mesure rapide : poids et tour de taille */
ACTIONS.mesure = el => openSheet('mesure', { d: (el && el.dataset.d) || TODAY });
SHEETS.mesure = s => {
  const m = (S.body && S.body.m && S.body.m[s.d]) || {};
  return { t: 'Noter une mesure', h: '<form data-f="mesure" id="f-mesure">' + fld('date', 'Date', s.d, { type: 'date', max: TODAY, c: 'mesure-date' }) + '<div class="grid2">' + fld('poids', 'Poids (kg)', fv(m.p), { mode: 'decimal' }) + fld('tour', 'Tour de taille (cm)', fv(m.t), { mode: 'decimal', ph: 'facultatif' }) + '</div>'
    + '<p class="hint" style="max-width:62ch">Toujours dans les mêmes conditions : le matin à jeun, après les toilettes. Le tour de taille se prend au niveau du nombril, en fin d’expiration.</p></form>',
    f: (m.p != null || m.t != null ? '<button class="btn line" data-a="mesure-suppr">Supprimer</button>' : '') + '<button class="btn" form="f-mesure">Enregistrer</button>' };
};
CHANGES['mesure-date'] = el => { if (!el.value || el.value > TODAY) return; SHEET.d = el.value; const f = el.form, m = (S.body && S.body.m && S.body.m[el.value]) || {}; if (!f.poids.value && !f.tour.value) { f.poids.value = fv(m.p); f.tour.value = fv(m.t); } };
FORMS.mesure = f => {
  const d = f.date.value, p = num(f.poids.value), t = num(f.tour.value);
  if (!d || d > TODAY) return toast('Choisis une date passée ou aujourd’hui.');
  if (p == null && t == null) return toast('Indique au moins une valeur.');
  if (p != null && (p < 30 || p > 300)) return toast('Ce poids ne semble pas correct.');
  if (t != null && (t < 40 || t > 200)) return toast('Ce tour de taille ne semble pas correct.');
  closeSheet(true);
  if (mutate('body', b => { b.m = b.m || {}; const m = {}; if (p != null) m.p = p; if (t != null) m.t = t; b.m[d] = m; })) toast('Mesure enregistrée');
};
ACTIONS['mesure-suppr'] = () => { const d = SHEET.d; if (serie(S.body, 'p').length <= 1 && S.body.m[d] && S.body.m[d].p != null) return toast('Garde au moins une pesée : elle sert au calcul de tes repères.'); closeSheet(true); mutate('body', b => { delete b.m[d]; }); };

ACTIONS.objectifs = () => openSheet('objectifs');
/* Point de départ d'un plan daté : gardé tant que le poids visé et la date ne changent pas, sinon repris à aujourd'hui. */
function departPlan(poids, date) {
  const o = S.profile.obj || {}; if (o.de && o.poids === poids && o.date === date) return o.de;
  const li = lissage(serie(S.body, 'p')), cur = li[li.length - 1];
  return cur ? { d: TODAY, v: +cur.v.toFixed(1) } : null;
}
function apercuPlan(v) {
  const poids = num(v.poids), date = v.date;
  if (!poids || !date) return '<p class="hint">Avec un poids et une date, l’appli calcule le rythme et le repère de calories qui vont avec. La date est facultative.</p>';
  const de = departPlan(poids, date), prof = Object.assign(clone(S.profile), { but: 'perdre', rythme: 'date', obj: { poids, date, de } }), T = computeTargets(prof, S.body, TODAY), plan = T && T.plan;
  if (!plan) return '<p class="hint">Choisis une date à plus de deux semaines d’ici.</p>';
  if (plan.atteint) return '<p class="hint">Ce poids est déjà atteint : ton repère restera au maintien.</p>';
  let t = nf(plan.kg, 1) + ' kg en ' + Math.round(plan.jours / 7) + ' semaines, soit ' + nf(plan.parSemaine, 2) + ' kg par semaine. ';
  if (plan.limite) t += 'C’est plus rapide que ce que l’appli accepte pour rester dans un rythme sûr : elle plafonne à ' + nf(T.parSemaine, 2) + ' kg par semaine' + (plan.arrivee ? ', ce qui mène vers le ' + fmtJ(plan.arrivee, { day: 'numeric', month: 'long', year: 'numeric' }) : '') + '. ';
  return '<p class="hint num">' + t + (v.auto ? 'Repère : ' + nf(T.repos) + ' kcal par jour.' : 'Coche la case ci-dessous pour que ton repère de calories suive ce plan.') + '</p>';
}
SHEETS.objectifs = s => {
  const o = S.profile.obj || {};
  if (!s.val) s.val = { poids: fv(o.poids), date: o.date || '', auto: S.profile.rythme === 'date' || !o.date, taille: fv(o.taille) };
  const v = s.val;
  return { t: 'Mon objectif', h: '<form data-f="objectifs" id="f-obj"><div class="grid2">' + fld('poids', 'Poids visé (kg)', v.poids, { mode: 'decimal', i: 'obj' }) + fld('date', 'Pour le (facultatif)', v.date, { type: 'date', min: o.date && o.date < addDays(TODAY, 14) ? o.date : addDays(TODAY, 14), max: addDays(TODAY, 1095), c: 'obj' }) + '</div><div id="obj-plan">' + apercuPlan(v) + '</div>'
    + '<label class="check"><input type="checkbox" id="auto" name="auto" data-c="obj"' + (v.auto ? ' checked' : '') + '><span>Calculer mon repère de calories d’après cette date</span></label>'
    + fld('taille', 'Tour de taille visé (cm, facultatif)', v.taille, { mode: 'decimal', i: 'obj' }) + '</form>'
    + '<p class="hint" style="max-width:62ch">Laisse une case vide pour ne pas suivre cet objectif. L’appli ne dépasse jamais 1 % de ton poids par semaine ni 25 % de déficit, quelle que soit la date. Tes applaudissements ne dépendent pas de la balance.</p>', f: '<button class="btn" form="f-obj">Enregistrer</button>' };
};
/* La saisie met à jour l'aperçu sur place, sans redessiner la feuille. */
function majApercuPlan(el) { const f = el.form, v = SHEET.val; Object.assign(v, { poids: f.poids.value, date: f.date.value, auto: f.auto.checked, taille: f.taille.value }); $('#obj-plan').innerHTML = apercuPlan(v); }
INPUTS.obj = majApercuPlan; CHANGES.obj = majApercuPlan;
FORMS.objectifs = f => {
  const o = { poids: num(f.poids.value), taille: num(f.taille.value) }, h = S.profile.taille / 100, date = f.date.value, auto = f.auto.checked;
  if (o.poids != null && (o.poids < 35 || o.poids > 300)) return toast('Ce poids visé ne semble pas correct.');
  if (o.poids != null && o.poids / (h * h) < 18.5) return toast('Ce poids correspond à un IMC sous 18,5. Choisis un objectif plus haut, ou parles-en à un médecin.');
  if (o.taille != null && (o.taille < 50 || o.taille > 200)) return toast('Ce tour de taille ne semble pas correct.');
  if (date && date !== (S.profile.obj || {}).date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < addDays(TODAY, 14) || date > addDays(TODAY, 1095))) return toast('Choisis une date entre deux semaines et trois ans d’ici.');
  if (date && o.poids != null) { o.date = date; const de = departPlan(o.poids, date); if (de) o.de = de; }
  const suit = auto && !!o.date;
  closeSheet(true);
  if (mutate('profile', p => { p.obj = o; if (o.poids != null && p.but !== 'perdre') p.but = 'perdre'; if (suit) p.rythme = 'date'; else if (p.rythme === 'date') p.rythme = 'doux'; })) toast(suit ? 'Objectif enregistré, repère recalculé' : 'Objectif enregistré');
};

/* ---------- Réglages (la feuille est dans ui-elle.js) ---------- */
/* Horaires des repas : heure habituelle et heure à ne pas dépasser, coucher, délai entre deux repas. */
const limiteTxt = H => 'Dîner conseillé avant ' + hTexte(H.din.fin) + ', soit deux heures et demie avant ton coucher. Après un repas pris tard, les suivants se décalent sans dépasser cette heure. Un repas en retard se note quand même : ces horaires sont des repères.';
function reglagesHeures(p) {
  const H = heuresDe(p), t = (id, label, v) => fld(id, label, hhmm(v), { type: 'time', c: 'reg' });
  let h = '<h3 style="margin-top:18px">Horaires des repas</h3><label class="check"><input type="checkbox" id="r-hon" data-c="reg"' + (H.on ? ' checked' : '') + '><span>Suivre des horaires de repas</span></label>';
  for (const s of SLOTS.slice(0, -1)) h += '<div class="grid2">' + t('r-h-' + s, SLOTS_L[s], H[s].h) + t('r-f-' + s, 'Au plus tard', H[s].fin) + '</div>';
  h += '<div class="grid2">' + t('r-h-din', SLOTS_L.din, H.din.h) + t('r-coucher', 'Coucher', H.coucher) + '</div>'
    + sel('r-ecart', 'Délai entre deux repas', H.ecart, ECARTS.map(m => [m, dureeTexte(m).replace(/\u00a0/g, ' ')]), 'reg') + '<p class="hint" id="r-limite">' + esc(limiteTxt(H)) + '</p>';
  return h;
}

/* Assistant sur le téléphone : la clé API personnelle */
const nomModele = n => { const m = (LS.get('tz1:modeles') || {})[n]; return m && m.nom ? m.nom : API.secours[n][1]; };
function reglagesAssistant() {
  const cle = Cle.get(), msg = (SHEET && SHEET.iaMsg) || '';
  let h = '<h3 style="margin-top:22px">Photo d’un repas (facultatif)</h3>';
  if (cle) {
    h += '<p class="hint" style="margin-top:4px">Clé enregistrée sur ce téléphone : <code class="k">' + esc(cle.slice(0, 10)) + '…' + esc(cle.slice(-4)) + '</code></p>'
      + sel('r-ia', 'Modèle utilisé', niveauIA(), [['precis', 'Précis : ' + nomModele('precis')], ['eco', 'Économique : ' + nomModele('eco')]], 'ia')
      + '<p class="hint" id="r-ia-msg" role="status">' + esc(msg) + '</p><div class="acts"><button class="btn line sm" data-a="cle-test">Tester la clé</button><button class="btn quiet sm" data-a="cle-suppr">Retirer la clé</button></div>';
  } else {
    h += '<p class="hint" style="margin-top:4px;max-width:62ch">Pour estimer un repas d’après une photo, l’appli appelle Claude avec une clé API personnelle. Sans clé, tout le reste fonctionne : tu notes tes repas à la main.</p>'
      + '<form data-f="cle" class="ask" style="margin-top:10px"><input class="in" type="password" name="cle" id="r-cle" placeholder="sk-ant-…" aria-label="Clé API Claude" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn">Enregistrer</button></form><p class="hint" id="r-ia-msg" role="status" style="margin-top:8px">' + esc(msg) + '</p>';
  }
  return h + '<p class="hint" style="max-width:62ch">La clé se crée sur <a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noopener noreferrer">platform.claude.com</a>, rubrique API keys. Elle reste sur ce téléphone : elle n’est envoyée qu’à Anthropic, avec tes photos de repas, sans passer par un autre serveur. L’usage est facturé à part, de l’ordre d’un à deux centimes par photo.</p>';
}
FORMS.cle = async f => {
  const v = f.cle.value.trim(), sh = SHEET, dire = t => { if (SHEET !== sh) return; sh.iaMsg = t; const m = $('#r-ia-msg'); if (m) m.textContent = t; };
  if (!/^sk-ant-[A-Za-z0-9_-]{20,}$/.test(v)) return dire('Cette clé ne ressemble pas à une clé API Claude : elle commence par sk-ant-.');
  dire('Vérification de la clé…');
  try { const m = await listerModeles(v); if (!Cle.set(v)) return dire('Ce téléphone refuse d’enregistrer la clé (stockage bloqué).'); LS.set('tz1:modeles', m); }
  catch (e) { return dire(aiErr(e)); }
  await initAI(); if (SHEET === sh) { sh.iaMsg = 'Clé enregistrée. La photo d’un repas est active.'; renderSheet(); } scheduleRender();
};
ACTIONS['cle-test'] = async () => {
  const sh = SHEET, dire = t => { if (SHEET !== sh) return; sh.iaMsg = t; const m = $('#r-ia-msg'); if (m) m.textContent = t; };
  dire('Vérification de la clé…');
  try { const m = await majModeles(true); dire('Clé valide. Modèles disponibles : ' + [m.precis, m.eco].filter(Boolean).map(x => x.nom).join(', ') + '.'); }
  catch (e) { dire(aiErr(e)); }
};
ACTIONS['cle-suppr'] = () => confirmer('Retirer la clé API ?', 'La clé sera effacée de ce téléphone. La photo d’un repas s’arrête, le reste continue de fonctionner.', 'Retirer', () => { Cle.set(''); try { localStorage.removeItem('tz1:modeles'); } catch (e) { /* rien */ } initAI(); toast('Clé retirée'); });
CHANGES.ia = el => { LS.set('tz1:ia', { niveau: el.value === 'eco' ? 'eco' : 'precis' }); };
let INSTALL = null;
const estInstallee = () => !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
ACTIONS.installer = async () => { if (!INSTALL) return; const e = INSTALL; INSTALL = null; try { await e.prompt(); } catch (err) { /* refusé */ } if (SHEET && SHEET.name === 'reglages') renderSheet(); };
CHANGES.reg = el => {
  const id = el.id, v = el.value; let relire = false, heures = false;
  const ok = mutate('profile', p => {
    if (id === 'r-prenom') p.prenom = v.trim().slice(0, 30);
    else if (id === 'r-naissance') { const n = num(v), an = new Date().getFullYear(); if (n && n >= an - 100 && n <= an - 14) p.naissance = Math.round(n); relire = true; }
    else if (id === 'r-taille') { const n = num(v); if (n && n >= 120 && n <= 230) p.taille = Math.round(n); relire = true; }
    else if (id === 'r-rythme') { p.rythme = v; relire = true; }
    else if (id === 'r-activite') { p.activite = v; relire = true; }
    else if (id === 'r-famille') { const n = num(v); if (n && n >= 1 && n <= 10) p.famille = Math.round(n); }
    else if (id === 'r-eau') { const n = num(v); if (n && n >= 1 && n <= 6) p.eau = Math.round(n * 1000 / 250) * 250; }
    else if (id === 'r-hon' || id === 'r-ecart' || id === 'r-coucher' || id.startsWith('r-h-') || id.startsWith('r-f-')) {
      const b = heuresBrutes(p), m = minDe(v), s = id.slice(4); heures = true;
      if (id === 'r-hon') b.on = el.checked;
      else if (id === 'r-ecart') b.ecart = +v;
      else if (m != null) { if (id === 'r-coucher') b.coucher = m; else if (id.startsWith('r-h-')) b.h[s] = m; else b.fin[s] = m; }
      p.heures = b; p.heures = heuresBrutes(p);                                           // remis d'aplomb : un « au plus tard » reste après l'heure habituelle
    }
  }, { quiet: true });
  if (ok && heures) {                                                                     // les champs reprennent les valeurs retenues, sans redessiner toute la feuille
    const H = heuresDe(S.profile), poser = (i, m) => { const c = $('#' + i); if (c) c.value = hhmm(m); };
    for (const s of SLOTS) { poser('r-h-' + s, H[s].h); if (s !== 'din') poser('r-f-' + s, H[s].fin); }
    if (minDe(v) == null && el.type === 'time') el.value = hhmm(id === 'r-coucher' ? H.coucher : id.startsWith('r-h-') ? H[id.slice(4)].h : H[id.slice(4)].fin);
    const l = $('#r-limite'); if (l) l.textContent = limiteTxt(H); scheduleRender();
  }
  if (ok && relire) { TG = computeTargets(S.profile, S.body, TODAY); const c = $('#r-cibles'); if (c) c.textContent = ciblesTxt(TG); }
};
ACTIONS.export = async () => {
  const data = { application: 'Tizi Ana', exporte_le: new Date().toISOString(), profil: S.profile, corps: S.body, menus: S.plan, mes_aliments: S.foods, journal: S.days, tournee: S.rang, taches: S.taches, chansons: S.chansons, scene: S.scene };
  const txt = JSON.stringify(data, null, 1);
  if (AUTONOME) {
    try { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.href = u; a.download = 'tizi-ana-' + TODAY + '.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); LS.set('tz1:export', Date.now()); toast('Sauvegarde enregistrée dans tes téléchargements'); }
    catch (e) { openSheet('texte', { t: 'Mes données', txt }); }
    return;
  }
  let dl = null; try { dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; } catch (e) { dl = null; }
  if (!dl) return openSheet('texte', { t: 'Mes données', txt });
  try { await dl.save({ filename: 'tizi-ana-' + TODAY + '.json', data: txt }); toast('Export enregistré'); }
  catch (e) { const c = e && e.code; if (c === 'declined') return; if (c === 'rate_limited') return toast('Un enregistrement est déjà en cours.'); openSheet('texte', { t: 'Mes données', txt }); }
};

/* ---------- Importer une sauvegarde (données gardées sur l'appareil uniquement) ----------
   Le fichier est relu champ par champ : seuls les champs connus, aux formats attendus, sont repris. */
const ISO = /^\d{4}-\d{2}-\d{2}$/, IDOK = /^[A-Za-z0-9-]{1,40}$/;
const nb = (x, lo, hi) => { const v = typeof x === 'number' ? x : typeof x === 'string' ? num(x) : null; return v != null && isFinite(v) && v >= lo && v <= hi ? v : null; };
const tx = (x, n) => (typeof x === 'string' ? x.slice(0, n) : '');
const idOk = x => (typeof x === 'string' && IDOK.test(x) ? x : newId());
function nettoyerImport(r) {
  if (!r || typeof r !== 'object' || !r.profil || typeof r.profil !== 'object') throw new Error('format');
  const p0 = r.profil, an = new Date().getFullYear(), taille = nb(p0.taille, 120, 230), naissance = nb(p0.naissance, an - 100, an - 14);
  const but = p0.but === 'perdre' || p0.but === 'aucun' ? p0.but : 'stable';
  if (but !== 'aucun' && (!taille || !naissance)) throw new Error('profil');
  const o0 = (p0.obj && typeof p0.obj === 'object' ? p0.obj : {}), obj = { poids: nb(o0.poids, 35, 300), taille: nb(o0.taille, 50, 200) };
  if (ISO.test(o0.date || '')) obj.date = o0.date;
  if (o0.de && ISO.test(o0.de.d || '') && nb(o0.de.v, 30, 300)) obj.de = { d: o0.de.d, v: nb(o0.de.v, 30, 300) };
  const profile = {
    v: 1, prenom: tx(p0.prenom, 30), sexe: p0.sexe === 'h' ? 'h' : 'f', but, activite: ACTIVITES[p0.activite] ? p0.activite : 'assis',
    rythme: RYTHMES[p0.rythme] && (p0.rythme !== 'date' || obj.date) ? p0.rythme : 'doux', adj: 0, obj, eau: nb(p0.eau, 1000, 6000) || 2000,
    famille: Math.round(nb(p0.famille, 1, 10) || 1), depart: ISO.test(p0.depart || '') ? p0.depart : TODAY, amb: AMBIANCES.some(a => a[0] === p0.amb) ? p0.amb : 'b',
  };
  if (taille) profile.taille = Math.round(taille); if (naissance) profile.naissance = Math.round(naissance);
  if (p0.heures && typeof p0.heures === 'object') profile.heures = heuresBrutes({ heures: p0.heures });          // horaires des repas, remis d'aplomb
  if (ISO.test(p0.pause || '')) profile.pause = p0.pause;

  const body = { v: 1, m: {}, b: {} }, c0 = (r.corps && typeof r.corps === 'object' ? r.corps : {});
  for (const d of Object.keys(c0.m || {})) { if (!ISO.test(d) || !c0.m[d]) continue; const m = {}, p = nb(c0.m[d].p, 30, 300), t = nb(c0.m[d].t, 40, 200); if (p != null) m.p = p; if (t != null) m.t = t; if (p != null || t != null) body.m[d] = m; }

  const aDe = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
  const alims = a => (Array.isArray(a) ? a : []).filter(f => aDe(F, f)).slice(0, 30);                       // aliments connus, pour les ingrédients retirés
  const item = it => {
    if (!it || typeof it !== 'object') return null; const k = nb(it.k, 0, 5000); if (k == null) return null;
    const o = { id: idOk(it.id), n: tx(it.n, 120) || 'Aliment', k: Math.round(k), p: nb(it.p, 0, 500) || 0, g: nb(it.g, 0, 1000) || 0, l: nb(it.l, 0, 500) || 0, x: nb(it.x, 0.1, 10) || 1 };
    if (aDe(MEAL, it.mid)) o.mid = it.mid;
    const hr = typeof it.h === 'number' ? nb(it.h, 0, 1439) : null; if (hr != null) { o.h = Math.round(hr); if (it.tard === true) o.tard = true; }          // heure du repas, en minutes depuis minuit ; pris après son heure limite
    const ing = (Array.isArray(it.ing) ? it.ing : []).slice(0, 40).map(v => (Array.isArray(v) ? (aDe(F, v[0]) && nb(v[1], 0, 5000) ? (v[2] ? [v[0], nb(v[1], 0, 5000), 1] : [v[0], nb(v[1], 0, 5000)]) : null) : plusPropre([v])[0] || null)).filter(Boolean);
    if (ing.length) { o.ing = ing; const sans = alims(it.sans).filter(f => ing.some(v => Array.isArray(v) && !v[2] && v[0] === f)); if (sans.length && sans.length < ing.filter(v => Array.isArray(v) && !v[2]).length) o.sans = sans; }
    return o;
  };
  const days = {}, j0 = (r.journal && typeof r.journal === 'object' ? r.journal : {});
  for (const d of Object.keys(j0).slice(0, 5000)) {
    const j = j0[d]; if (!ISO.test(d) || !j || typeof j !== 'object') continue;
    const day = { date: d, meals: {} };
    for (const s of SLOTS.concat(['extra'])) { const a = (Array.isArray(j.meals && j.meals[s]) ? j.meals[s] : []).slice(0, 40).map(item).filter(Boolean); if (a.length) day.meals[s] = a; }
    const eau = nb(j.eau, 0, 10000), ec = nb(j.ec, 1000, 8000); if (eau) day.eau = eau; if (eau && ec) day.ec = Math.round(ec);
    const tf = nb(j.tf, 1, 99), sc = nb(j.sc, 1, 9); if (tf) day.tf = Math.round(tf); if (sc) day.sc = Math.round(sc);          // tâches barrées et séances de création de ce jour-là
    if (j.saute && typeof j.saute === 'object') { const sa = {}; for (const s of SLOTS) if (j.saute[s] && !day.meals[s]) sa[s] = true; if (Object.keys(sa).length) day.saute = sa; }          // repas sautés
    if (j.sans && typeof j.sans === 'object') { const sa = {}; for (const s of SLOTS) { const v = j.sans[s]; if (v && typeof v === 'object' && aDe(MEAL, v.id) && Array.isArray(v.f)) { sa[s] = { id: v.id, f: alims(v.f) }; const pl = plusPropre(v.plus); if (pl.length) sa[s].plus = pl; } } if (Object.keys(sa).length) day.sans = sa; }     // ingrédients retirés ce jour-là
    days[d] = day;
  }

  const plan = { v: 1 }, m0 = (r.menus && typeof r.menus === 'object' ? r.menus : {});
  if (m0.sem && typeof m0.sem === 'object') { const sem = {}; for (const j of JOURS) { const dj = m0.sem[j]; if (!dj || typeof dj !== 'object') continue; const o = {}; for (const c of SLOTS) if (aDe(MEAL, dj[c])) o[c] = dj[c]; if (Object.keys(o).length) sem[j] = o; } if (Object.keys(sem).length) plan.sem = sem; }
  if (m0.sans && typeof m0.sans === 'object') { const sa = {}; for (const id of Object.keys(m0.sans).slice(0, 200)) if (aDe(MEAL, id)) { const f = alims(m0.sans[id]); if (f.length) sa[id] = f; } if (Object.keys(sa).length) plan.sans = sa; }          // ta version des plats
  if (m0.plus && typeof m0.plus === 'object') { const pp = {}; for (const id of Object.keys(m0.plus).slice(0, 200)) if (aDe(MEAL, id)) { const pl = plusPropre(m0.plus[id]); if (pl.length) pp[id] = pl; } if (Object.keys(pp).length) plan.plus = pp; }             // ce que tu ajoutes à tes plats
  if (m0.shop && typeof m0.shop === 'object') {
    plan.shop = { ck: {}, extra: [] };
    for (const k of Object.keys(m0.shop.ck || {}).slice(0, 400)) if (k.length <= 60 && !/^(__proto__|constructor|prototype)$/.test(k) && m0.shop.ck[k]) plan.shop.ck[k] = true;
    for (const e of (Array.isArray(m0.shop.extra) ? m0.shop.extra : []).slice(0, 100)) if (e && tx(e.n, 60)) plan.shop.extra.push({ id: idOk(e.id), n: tx(e.n, 60), ck: !!e.ck });
  }
  const foods = { v: 1, list: (Array.isArray(r.mes_aliments && r.mes_aliments.list) ? r.mes_aliments.list : []).slice(0, MAX_MES).map(r0 => { const it = item(r0); if (!it) return null; const o = { id: it.id, n: it.n, k: it.k, p: it.p, g: it.g, l: it.l }, u = tx(r0.u, 30).trim(); if (u) o.u = u; return o; }).filter(Boolean) };

  const rang = { v: 1, w: {} }, t0 = (r.tournee && typeof r.tournee === 'object' ? r.tournee : {}), w0 = (t0.w && typeof t0.w === 'object' ? t0.w : {});
  for (const k of Object.keys(w0).slice(0, 2000)) if (ISO.test(k) && Array.isArray(w0[k])) rang.w[k] = w0[k].slice(0, 5).map(x => Math.round(nb(x, 0, 9) || 0));
  const e0 = t0.e; if (e0 && typeof e0 === 'object') rang.e = { d: ISO.test(e0.d || '') ? e0.d : null, n: Math.round(nb(e0.n, 0, 100000) || 0), m: Math.round(nb(e0.m, 0, 100000) || 0) };          // registre de la série d'eau

  const dateOu = x => (ISO.test(x || '') ? x : null);
  const taches = { v: 1, l: (Array.isArray(r.taches && r.taches.l) ? r.taches.l : []).slice(0, MAX_TACHES).map(t => {
    if (!t || !tx(t.t, 140).trim()) return null;
    const o = { id: idOk(t.id), t: tx(t.t, 140).trim(), dom: DOMAINE_L[t.dom] ? t.dom : 'perso', q: t.q === 'jour' || t.q === 'sem' ? t.q : 'libre', c: dateOu(t.c) || TODAY };
    if (o.q !== 'libre') { o.d = dateOu(t.d) || TODAY; } if (t.rep === 'j' || t.rep === 's') o.rep = t.rep; if (dateOu(t.f)) o.f = t.f;
    return o;
  }).filter(Boolean) };
  if (r.taches && r.taches.vue === 'domaine') taches.vue = 'domaine';          // son rangement préféré
  const c1 = (r.chansons && typeof r.chansons === 'object' ? r.chansons : {});
  const chansons = { v: 1,
    l: (Array.isArray(c1.l) ? c1.l : []).slice(0, MAX_TITRES).map(c => (c && tx(c.t, 80).trim() ? { id: idOk(c.id), t: tx(c.t, 80).trim(), e: ETAPES.map((_, i) => (Array.isArray(c.e) && c.e[i] ? 1 : 0)), n: tx(c.n, 6000), c: dateOu(c.c) || TODAY } : null)).filter(Boolean),
    idees: (Array.isArray(c1.idees) ? c1.idees : []).slice(0, MAX_IDEES).map(i => { if (!i || (!tx(i.t, 600).trim() && !i.a)) return null; const o = { id: idOk(i.id), t: tx(i.t, 600).trim(), d: dateOu(i.d) || TODAY }; if (i.a) { o.a = 1; o.s = Math.round(nb(i.s, 0, 600) || 0); } return o; }).filter(Boolean) };
  const s1 = (r.scene && typeof r.scene === 'object' ? r.scene : {}), scene = { v: 1, a: {}, p: {}, d: {} };
  for (const fam of Object.keys(GARDE)) {
    for (const x of GARDE[fam]) { const k = fam + ':' + x[0], v = nb(s1.a && s1.a[k], 0, 5000); if (v != null && x[3] > 0) scene.a[k] = Math.round(v); }
    if (s1.p && pieceDe(fam, s1.p[fam])) scene.p[fam] = s1.p[fam];
  }
  if (s1.d && typeof s1.d === 'object') for (const k of Object.keys(s1.d).slice(0, 40)) if (/^[a-z0-9]{1,12}$/.test(k) && dateOu(s1.d[k])) scene.d[k] = s1.d[k];
  return { profile, body, plan, foods, rang, taches, chansons, scene, days };
}

ACTIONS.importer = () => openSheet('importer', {});
SHEETS.importer = s => {
  if (s.data) {
    const d = s.data, np = Object.keys(d.body.m).filter(k => d.body.m[k].p != null).length, nj = Object.keys(d.days).length;
    return { t: 'Vérifie avant d’importer', back: 'import-retour', h: '<div class="rows" style="margin-top:8px"><div class="kv"><span>Carnet</span><b>' + esc(d.profile.prenom || 'sans prénom') + '</b></div><div class="kv"><span>Jours de journal</span><b class="num">' + nj + '</b></div>'
      + '<div class="kv"><span>Tâches</span><b class="num">' + d.taches.l.length + '</b></div><div class="kv"><span>Chansons</span><b class="num">' + d.chansons.l.length + '</b></div><div class="kv"><span>Idées du carnet</span><b class="num">' + d.chansons.idees.length + '</b></div>'
      + (np ? '<div class="kv"><span>Pesées</span><b class="num">' + np + '</b></div>' : '') + '</div>'
      + '<p class="hint" style="margin-top:12px;max-width:62ch">Les mélodies fredonnées ne sont pas dans la sauvegarde : elles restent sur le téléphone où elles ont été enregistrées.</p>'
      + (S.profile ? '<p style="margin-top:12px;max-width:62ch">' + pill('warn', 'Cette sauvegarde remplacera les données de cet appareil') + '</p><p class="hint" style="margin-top:6px">Exporte d’abord tes données actuelles si tu veux les garder.</p>' : ''),
      f: '<button class="btn line" data-a="close">Annuler</button><button class="btn" data-a="import-ok">Importer</button>' };
  }
  return { t: 'Importer une sauvegarde', h: '<p style="padding:10px 0;max-width:62ch">Choisis le fichier exporté depuis les réglages de l’appli (« Exporter mes données »).</p>' + (s.msg ? '<p class="empty">' + esc(s.msg) + '</p>' : '')
    + '<label class="btn wide filebtn">Choisir le fichier<input type="file" accept=".json,application/json,text/plain" id="import-f" data-c="import-f"></label>'
    + '<div class="f" style="margin-top:20px"><label for="import-t">Ou colle ici le texte de la sauvegarde</label><textarea class="in" id="import-t" name="import-t" data-i="import-t" spellcheck="false">' + esc(s.txt || '') + '</textarea></div>', f: '<button class="btn line" data-a="import-lire">Lire ce texte</button>' };
};

function lireImport(txt) {
  const sh = SHEET; if (!sh || sh.name !== 'importer') return;
  try { if (!txt || txt.length > 8e6) throw new Error('taille'); sh.data = nettoyerImport(JSON.parse(txt)); sh.msg = ''; }
  catch (e) { sh.data = null; sh.msg = 'Ce fichier n’est pas une sauvegarde de Tizi Ana, ou il est abîmé.'; }
  renderSheet();
}
INPUTS['import-t'] = el => { SHEET.txt = el.value; };
CHANGES['import-f'] = async el => { const f = el.files && el.files[0]; el.value = ''; if (!f) return; const sh = SHEET; let t = ''; try { t = f.size > 8e6 ? '' : await f.text(); } catch (e) { t = ''; } if (SHEET === sh) lireImport(t); };
ACTIONS['import-lire'] = () => lireImport((SHEET.txt || '').trim());
ACTIONS['import-retour'] = () => { SHEET.data = null; renderSheet(); };
ACTIONS['import-ok'] = () => {
  const d = SHEET && SHEET.data; if (!d || Sync.mode !== 'local') return;
  for (const k of TOP) S[k] = d[k] || null;
  S.days = d.days;
  closeSheet(true); saveMirror();
  TG = computeTargets(S.profile, S.body, TODAY); if (TG) LS.set('tz1:sallevue:' + Sync.key, tourEtat(S, TODAY, TG.eau).idx);     // pas d'annonce de salle pour des applaudissements déjà gagnés
  LS.set('tz1:serievu:' + Sync.key, null);          // ni d'annonce de série pour des jours déjà comptés
  UI.tab = 'accueil'; UI.top = true; render(); toast('Sauvegarde importée');
};

/* ---------- Événements et démarrage ---------- */
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el || el.disabled) return; const fn = ACTIONS[el.dataset.a]; if (fn) fn(el, e); });
document.addEventListener('change', e => { const el = e.target.closest('[data-c]'); if (el && CHANGES[el.dataset.c]) CHANGES[el.dataset.c](el, e); });
document.addEventListener('input', e => { const el = e.target.closest('[data-i]'); if (el && INPUTS[el.dataset.i]) INPUTS[el.dataset.i](el, e); });
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (f.dataset.f && FORMS[f.dataset.f]) FORMS[f.dataset.f](f); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && SHEET) closeSheet(); });
document.addEventListener('visibilitychange', () => { doigt = false; if (!document.hidden && (isoOf(new Date()) !== TODAY || heureVue())) scheduleRender(); });
document.addEventListener('pointerdown', () => { doigt = true; }, true);
for (const ev of ['pointerup', 'pointercancel']) document.addEventListener(ev, () => { doigt = false; }, true);
$('#scroll').addEventListener('scroll', () => { defile = Date.now(); }, { passive: true });
setInterval(heureTic, 60000);

/* ---------- Rappels (appli installée) ----------
   Une appli web fermée ne peut pas sonner seule : un envoi programmé sur GitHub la réveille aux heures prévues, sans rien lui dire.
   C'est le téléphone qui choisit le message (voir sw.js), d'après l'état noté ici à chaque affichage : eau bue, cible d'eau, séances de création de la semaine.
   Le code d'abonnement (adresse de réveil de ce téléphone et clé d'envoi) ne quitte l'appareil que par le presse-papiers, pour être collé dans GitHub. */
const b64uOctets = s => Uint8Array.from(atob(String(s).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const RAPPELS = {
  t: 0,
  adr: n => 'https://tizi-ana.invalid/' + n + '.json',
  possible() { return AUTONOME && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && 'caches' in window && !!(window.crypto && crypto.subtle); },
  conf() { const c = LS.get('tz1:rappels'); return c && c.k && c.k.d && c.k.x && c.k.y ? c : null; },
  actif() { const c = this.conf(); return !!(c && c.e) && this.possible() && Notification.permission === 'granted'; },
  async lire(n) { try { const r = await (await caches.open('etat-tizi-ana')).match(this.adr(n)); return r ? await r.json() : null; } catch (e) { return null; } },
  async ecrire(n, v) { try { const c = await caches.open('etat-tizi-ana'); if (v == null) await c.delete(this.adr(n)); else await c.put(this.adr(n), new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } })); return true; } catch (e) { return false; } },
  /* Ce que le téléphone doit savoir pour choisir son message quand l'appli est fermée. */
  etat() {
    const cibles = {}; for (let i = 0; i < 10; i++) { const d = addDays(TODAY, i); cibles[d] = (S.days[d] && S.days[d].ec) || cibleEau(d); }
    const e = SERIES.eau, s = SERIES.crea;
    return { v: 1, maj: Date.now(), jour: TODAY, bu: e.bu, cibles, base: TG.eau, eau: { n: e.n, auj: e.auj }, sem: mondayOf(TODAY), faites: s.faites, prevues: s.prevues, crea: { n: s.n, auj: s.auj } };
  },
  noter() { clearTimeout(this.t); if (this.actif()) this.t = setTimeout(() => { if (!(SERIES && TG && S.profile)) return; this.ecrire('etat', this.etat()); this.ranger(); }, 500); },
  /* Une notification devenue fausse ne reste pas affichée : celle de l'eau quand la cible est atteinte, celle de la création quand les deux séances sont faites. */
  async ranger() { try { const reg = await navigator.serviceWorker.ready; for (const [tag, fini] of [['eau', SERIES.eau.auj], ['crea', SERIES.crea.auj]]) if (fini) for (const n of await reg.getNotifications({ tag })) n.close(); } catch (e) { /* rien à ranger */ } },
  /* Verres déclarés depuis une notification (« J'ai bu un verre ») : ajoutés au journal dès que l'appli est ouverte. */
  async reprendre() {
    if (!this.possible() || !S.profile || !TG || !canWrite()) return;
    const v = await this.lire('verres'); if (!v) return;
    let n = 0;
    for (const d of Object.keys(v)) {
      const k = Math.min(40, Math.round(+v[d]) || 0); if (!ISO.test(d) || k < 1) continue;
      if (mutate('days/' + d, day => { day.eau = Math.min(10000, (day.eau || 0) + k * 250); day.ec = day.ec || cibleEau(d); })) n += k;
    }
    await this.ecrire('verres', null);
    if (n) toast(pl(n, 'verre ajouté', 'verres ajoutés') + ' depuis tes notifications');
  },
  code() { const c = this.conf(); return c && c.e ? btoa(JSON.stringify({ v: 1, e: c.e, k: c.k })) : ''; },
  /* Au démarrage : l'abonnement existe-t-il toujours ? S'il a changé, le code à coller dans GitHub aussi. */
  async verifier() {
    const c = this.conf(); if (!c || !c.e || !this.possible()) return;
    try {
      const abo = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
      if (abo && abo.endpoint === c.e) return;
      c.e = abo ? abo.endpoint : null; c.change = Date.now(); LS.set('tz1:rappels', c);
      scheduleRender();                                                // l'accueil le signale, tant que ce n'est pas réglé
    } catch (e) { /* vérification impossible pour l'instant */ }
  },
};
function reglagesRappels(sh) {
  let h = '<h3 style="margin-top:22px">Rappels sur ce téléphone</h3>';
  if (!RAPPELS.possible()) return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Les rappels demandent l’appli installée sur un téléphone Android et ouverte depuis son icône.</p>';
  const c = RAPPELS.conf(), msg = sh.rpMsg || '';
  if (Notification.permission === 'denied') return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Les notifications de Tizi Ana sont bloquées sur ce téléphone. Autorise-les dans les réglages du téléphone (Applications, Tizi Ana, Notifications), puis reviens ici.</p>';
  if (!RAPPELS.actif()) return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Tizi Ana peut te prévenir quand il te reste de l’eau à boire, le soir quand ta série du jour est en jeu, et le vendredi s’il te manque une séance de création.' + (c && c.change ? ' L’abonnement de ce téléphone a expiré : réactive les rappels, puis fais recopier le nouveau code.' : '') + '</p>'
    + '<p class="hint" id="r-rp-msg" role="status">' + esc(msg) + '</p><div class="acts"><button class="btn line" data-a="rappels-on">' + ic('bell', 's') + 'Activer les rappels</button></div>';
  if (sh.rpRecu === undefined) { sh.rpRecu = null; RAPPELS.lire('recu').then(r => { if (SHEET === sh) { sh.rpRecu = (r && r.t) || 0; if (sh.rpRecu) renderSheet(); } }); }
  const recu = sh.rpRecu ? new Date(sh.rpRecu) : null;
  return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Ce téléphone accepte les notifications de Tizi Ana. ' + (recu ? 'Dernier rappel reçu le ' + fmtJ(isoOf(recu), { weekday: 'long', day: 'numeric', month: 'long' }) + ' à ' + String(recu.getHours()).padStart(2, '0') + ' h ' + String(recu.getMinutes()).padStart(2, '0') + '.' : 'Aucun rappel reçu pour l’instant.') + '</p>'
    + '<div class="acts"><button class="btn line sm" data-a="rappels-essai" data-q="eau">Essayer : eau</button><button class="btn line sm" data-a="rappels-essai" data-q="serie">Essayer : série</button><button class="btn line sm" data-a="rappels-essai" data-q="crea">Essayer : création</button></div>'
    + '<p class="hint" style="margin-top:14px;max-width:62ch">Pour que les rappels arrivent quand l’appli est fermée, ce code doit être collé une fois dans l’espace en ligne de l’appli, par la personne qui l’a installée.' + (c.change ? ' <b>Le code a changé</b> : il faut le recopier.' : '') + ' Il ne sert qu’à réveiller cette appli. Garde-le pour toi.</p>'
    + '<p class="hint" id="r-rp-msg" role="status">' + esc(msg) + '</p><div class="acts"><button class="btn sm" data-a="rappels-code">Copier le code</button><button class="btn quiet sm" data-a="rappels-off">Désactiver les rappels</button></div>';
}
const direRappels = m => { if (SHEET && SHEET.name === 'reglages') { SHEET.rpMsg = m; renderSheet(); } };
ACTIONS['rappels-on'] = async () => {
  if (!RAPPELS.possible()) return;
  try {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return direRappels(perm === 'denied' ? '' : 'Autorisation non donnée : touche « Autoriser » quand le téléphone le demande.');
    direRappels('Activation en cours…');
    const reg = await navigator.serviceWorker.ready;
    let c = RAPPELS.conf();
    if (!c) { const paire = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']), j = await crypto.subtle.exportKey('jwk', paire.privateKey); c = { k: { d: j.d, x: j.x, y: j.y } }; }
    const pub = Uint8Array.from([4, ...b64uOctets(c.k.x), ...b64uOctets(c.k.y)]);
    let abo = await reg.pushManager.getSubscription();
    const meme = abo && abo.options && abo.options.applicationServerKey && String(new Uint8Array(abo.options.applicationServerKey)) === String(pub);
    if (abo && !meme) { await abo.unsubscribe(); abo = null; }
    if (!abo) abo = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: pub });
    c.e = abo.endpoint; c.t = Date.now(); delete c.change; LS.set('tz1:rappels', c);
    RAPPELS.noter(); scheduleRender(); direRappels('Rappels activés sur ce téléphone. Il reste à copier le code ci-dessous.');
  } catch (e) { direRappels('Activation impossible pour l’instant. Vérifie ta connexion, puis réessaie.'); }
};
ACTIONS['rappels-essai'] = async el => {
  try {
    if (SERIES && TG) await RAPPELS.ecrire('etat', RAPPELS.etat());
    const reg = await navigator.serviceWorker.ready; reg.active.postMessage({ rappels: 'essai', quoi: el.dataset.q === 'eau' ? true : el.dataset.q });
    const q = el.dataset.q, s = SERIES || {};
    direRappels(q === 'crea' && s.crea && s.crea.auj ? 'Tes deux séances de création sont faites : pas de rappel à montrer.' : q === 'serie' && s.eau && (s.eau.auj || !s.eau.n) ? (s.eau.auj ? 'Ta cible d’eau est atteinte : le rappel de série ne partirait pas ce soir.' : 'Pas de série en cours : c’est le rappel d’eau habituel qui s’affiche.') : 'Notification envoyée : regarde en haut de ton écran.');
  } catch (e) { direRappels('Essai impossible pour l’instant.'); }
};
ACTIONS['rappels-code'] = async () => {
  const code = RAPPELS.code(); if (!code) return;
  try { await navigator.clipboard.writeText(code); const c = RAPPELS.conf(); if (c.change) { delete c.change; LS.set('tz1:rappels', c); scheduleRender(); } direRappels('Code copié. Il se colle dans le secret RAPPELS de l’espace en ligne de l’appli.'); }
  catch (e) { openSheet('texte', { t: 'Code des rappels', txt: code }); }
};
ACTIONS['rappels-off'] = () => confirmer('Désactiver les rappels ?', 'Ce téléphone ne recevra plus de notification de Tizi Ana. Tes séries continuent dans l’appli.', 'Désactiver', async () => {
  try { const abo = await (await navigator.serviceWorker.ready).pushManager.getSubscription(); if (abo) await abo.unsubscribe(); } catch (e) { /* déjà désabonné */ }
  try { localStorage.removeItem('tz1:rappels'); } catch (e) { /* rien */ }
  for (const n of ['etat', 'envois', 'recu']) await RAPPELS.ecrire(n, null);
  toast('Rappels désactivés'); if (SHEET && SHEET.name === 'reglages') renderSheet();
});

function start(saved) {
  $('#gear').innerHTML = ic('settings');
  $('#tabs').innerHTML = TABS.map(t => '<button data-a="go" data-tab="' + t[0] + '">' + ic(t[2]) + '<span>' + t[1] + '</span></button>').join('');
  if (saved && saved.ui) for (const k of Object.keys(UI)) if (saved.ui[k] !== undefined) UI[k] = saved.ui[k];
  const h = location.hash.replace('#', ''); if (TABS.some(t => t[0] === h)) UI.tab = h;
  appliquerAmbiance(); render(); initSync(); initAI();
  MELODIES.ouvrir(); reprendreMinuteur();
  if (AUTONOME) demarrerAppli();
}
/* Appli installée : fonctionnement hors ligne, stockage durable, proposition d'installation. */
function demarrerAppli() {
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); INSTALL = e; if (SHEET && SHEET.name === 'reglages') renderSheet(); });
  window.addEventListener('appinstalled', () => { INSTALL = null; toast('Tizi Ana est installée sur ton écran d’accueil'); });
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) { /* non géré */ }
  if (!('serviceWorker' in navigator) || !(location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) return;
  const avait = !!navigator.serviceWorker.controller; let fait = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!avait || fait) return; fait = true;                           // une nouvelle version vient de s'activer
    if (!SHEET && !typing() && !ENREG) location.reload(); else toast('Nouvelle version prête : elle s’affichera à la prochaine ouverture.');
  });
  navigator.serviceWorker.register('sw.js').catch(() => { /* hors ligne ou navigation privée : l'appli marche quand même */ });
  navigator.serviceWorker.ready.then(r => { setTimeout(() => { if (r.active) r.active.postMessage({ images: true }); }, 4000); }).catch(() => { /* pas de fonctionnement hors ligne ici */ });          // décors et tenues gardés pour le hors-ligne
  // rappels : verres déclarés depuis une notification, ouverture sur la bonne rubrique, abonnement toujours valable
  navigator.serviceWorker.addEventListener('message', e => { const d = e.data || {}; if (d.rappels === 'verres') RAPPELS.reprendre(); else if (d.rappels === 'ouvrir' && !SHEET) go(d.tag === 'crea' ? 'chansons' : 'accueil'); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) RAPPELS.reprendre(); });
  setTimeout(() => { RAPPELS.reprendre(); RAPPELS.verifier(); }, 900);
}
if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => ({ ui: { tab: UI.tab, repas: UI.repas, moi: UI.moi, jour: UI.jour, menuJour: UI.menuJour, plage: UI.plage } }));
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start); else start((window.claude && window.claude.hot && window.claude.hot.data) || {});
