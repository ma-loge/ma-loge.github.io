// Tizi Ana, envoi d'un rappel : réveille l'appli installée sur le téléphone, sans aucun contenu.
// C'est le téléphone qui choisit le message. Le secret RAPPELS (adresse de réveil du téléphone et clé d'envoi,
// créés par l'appli) n'est jamais affiché ici.
import { createPrivateKey, createSign } from 'node:crypto';
const brut = (process.env.RAPPELS || '').trim();
if (!brut) { console.log('Secret RAPPELS absent : rien à envoyer. Active les rappels dans Tizi Ana, puis colle le code dans ce secret.'); process.exit(0); }
let c, adresse;
try {
  c = JSON.parse(Buffer.from(brut, 'base64').toString('utf8'));
  if (!c || !c.k || !c.k.d || !c.k.x || !c.k.y) throw new Error('incomplet');
  adresse = new URL(c.e);
  if (adresse.protocol !== 'https:' && !(process.env.RAPPELS_ESSAI === '1' && adresse.hostname === '127.0.0.1')) throw new Error('adresse');
} catch (e) { console.error('Secret RAPPELS illisible : recopie le code depuis Tizi Ana (Réglages, Rappels, « Copier le code »).'); process.exit(1); }
const b64u = x => Buffer.from(x).toString('base64url');
let jeton, signature, publique;
try {
  const cle = createPrivateKey({ key: { kty: 'EC', crv: 'P-256', d: c.k.d, x: c.k.x, y: c.k.y }, format: 'jwk' });
  publique = b64u(Buffer.concat([Buffer.from([4]), Buffer.from(c.k.x, 'base64url'), Buffer.from(c.k.y, 'base64url')]));
  jeton = b64u(JSON.stringify({ typ: 'JWT', alg: 'ES256' })) + '.' + b64u(JSON.stringify({ aud: adresse.origin, exp: Math.floor(Date.now() / 1000) + 3600, sub: 'https://' + (process.env.GITHUB_REPOSITORY_OWNER || 'exemple') + '.github.io/' }));
  signature = createSign('SHA256').update(jeton).sign({ key: cle, dsaEncoding: 'ieee-p1363' }).toString('base64url');
} catch (e) { console.error('Clé du secret RAPPELS inutilisable : recopie le code depuis Tizi Ana.'); process.exit(1); }
// Seule une erreur de réglage (code mal collé, clé qui ne correspond plus) arrête l'envoi en échec. Une panne passagère ou des rappels
// désactivés sur le téléphone ne laissent qu'un avertissement : pas la peine de recevoir un courriel d'échec de GitHub à chaque envoi.
const prevenir = m => console.log('::warning title=Rappels Tizi Ana::' + m);
let r;
try { r = await fetch(adresse, { method: 'POST', headers: { TTL: '3600', Urgency: 'high', Authorization: 'vapid t=' + jeton + '.' + signature + ', k=' + publique } }); }
catch (e) { prevenir('Service de notifications injoignable pour l’instant : le prochain envoi réessaiera.'); process.exit(0); }
console.log('Réponse du service de notifications : ' + r.status);
if (r.status === 404 || r.status === 410) { prevenir('L’abonnement de ce téléphone n’existe plus : rien n’a été envoyé. Pour reprendre, réactive les rappels dans Tizi Ana puis recopie le nouveau code dans le secret RAPPELS. Pour arrêter, supprime ce secret.'); process.exit(0); }
if (r.status === 429 || r.status >= 500) { prevenir('Service de notifications indisponible pour l’instant : le prochain envoi réessaiera.'); process.exit(0); }
if (r.status >= 400) { console.error('Envoi refusé par le service de notifications : le code du secret RAPPELS ne correspond plus à ce téléphone. Recopie-le depuis Tizi Ana (Réglages, Rappels, « Copier le code »).'); process.exit(1); }
