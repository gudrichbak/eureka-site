// Petit serveur Cloudflare devant le site statique.
// - /api/formulaire : reçoit les formulaires (devis, contact, Store) et les envoie par e-mail à Eureka.
// - /_astro/... : fichiers du site ; une erreur 404 n'y est jamais gardée en mémoire par le navigateur.
// - tout le reste : les pages du dossier dist/ fabriquées par Astro, servies telles quelles.
// Aucun secret ici : l'envoi passe par la liaison « EMAIL » déclarée dans wrangler.jsonc.
import { CONTACT } from './config';

/** Ce que Cloudflare met à disposition du Worker (déclaré dans wrangler.jsonc) */
interface Env {
  /** Les fichiers du site (dist/) */
  ASSETS: { fetch(requete: Request): Promise<Response> };
  /** Envoi d'e-mails Cloudflare (Email Sending) */
  EMAIL: {
    send(message: { to: string; from: { email: string; name: string }; replyTo?: string; subject: string; text: string }): Promise<unknown>;
  };
  /** Facultatif : boîte qui reçoit les formulaires, si elle diffère de CONTACT.email (adresse vérifiée chez Cloudflare) */
  DESTINATION?: string;
  /** Limite d'envois par visiteur (déclarée dans wrangler.jsonc : 5 envois par minute et par adresse IP) */
  LIMITE_FORMULAIRE?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const EXPEDITEUR = 'formulaire@eureka-cg.com';
const TAILLE_MAX = 20_000; // octets : un formulaire rempli fait bien moins
const CHAMPS_MAX = 30;
const VALEUR_MAX = 3_000; // caractères par champ

/** Caractères invisibles ou de contrôle (sauf le retour à la ligne), et ceux qui inversent le sens du texte */
const INVISIBLES = /[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u200B-\u200F\u2028-\u202E\u2066-\u2069]/g;

/**
 * Nettoie un texte reçu avant de le mettre dans l'e-mail : retire les caractères invisibles.
 * Si `lignes` est faux (noms de champs, objet de l'e-mail), les retours à la ligne deviennent des espaces.
 */
const nettoyer = (texte: string, lignes = false) => {
  const propre = texte.normalize('NFC').replace(/\r\n?/g, '\n').replace(INVISIBLES, '');
  return (lignes ? propre.replace(/\n{3,}/g, '\n\n') : propre.replace(/\s+/g, ' ')).trim();
};

const reponse = (statut: number, ok: boolean, code?: string) =>
  new Response(JSON.stringify(code ? { ok, code } : { ok }), {
    status: statut,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' },
  });

async function recevoirFormulaire(requete: Request, env: Env): Promise<Response> {
  if (requete.method !== 'POST') return reponse(405, false);

  // Le formulaire doit venir du site lui-même
  const origine = requete.headers.get('origin');
  if (!origine || new URL(origine).host !== new URL(requete.url).host) return reponse(403, false);
  if (Number(requete.headers.get('content-length') ?? 0) > TAILLE_MAX) return reponse(413, false);

  // Anti-spam : au plus 5 envois par minute depuis une même adresse IP (au-delà : 429, « trop de demandes »)
  if (env.LIMITE_FORMULAIRE) {
    const ip = requete.headers.get('cf-connecting-ip') ?? 'inconnue';
    const { success } = await env.LIMITE_FORMULAIRE.limit({ key: ip });
    if (!success) return reponse(429, false, 'trop_de_demandes');
  }

  let donnees: FormData;
  try {
    donnees = await requete.formData();
  } catch {
    return reponse(400, false);
  }

  // Piège à robots : ce champ est invisible pour les visiteurs. Rempli, on fait semblant d'avoir envoyé.
  if (String(donnees.get('_site') ?? '').trim()) return reponse(200, true);

  const formulaire = nettoyer(String(donnees.get('_formulaire') ?? '')).slice(0, 120) || 'Formulaire du site';
  // La page d'où vient le formulaire : seulement une adresse de ce site, sinon rien
  const pageRecue = nettoyer(String(donnees.get('_page') ?? '')).slice(0, 300);
  const page = pageRecue.startsWith(`${new URL(requete.url).origin}/`) ? pageRecue : '';

  // Regroupe les champs remplis (les cases cochées d'un même groupe sont réunies)
  const champs = new Map<string, string[]>();
  for (const [nom, valeur] of donnees) {
    if (nom.startsWith('_') || typeof valeur !== 'string') continue;
    const texte = nettoyer(valeur, true).slice(0, VALEUR_MAX);
    if (!texte) continue;
    const cle = nettoyer(nom).slice(0, 80);
    if (!cle) continue;
    champs.set(cle, [...(champs.get(cle) ?? []), texte]);
    if (champs.size > CHAMPS_MAX) return reponse(400, false);
  }
  if (champs.size === 0) return reponse(400, false);

  const lignes = [...champs].map(([nom, valeurs]) => `${nom} : ${valeurs.join(', ')}`);
  const premier = [...champs.values()][0][0];
  // Adresse de réponse : seulement si elle a la forme d'une vraie adresse (254 caractères au plus)
  const email = [...champs.values()].flat().find((v) => v.length <= 254 && /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(v));

  const texte = [
    `Nouveau message envoyé depuis le site Eureka (${formulaire}).`,
    '',
    ...lignes,
    '',
    page ? `Page : ${page}` : '',
    `Reçu le : ${new Date().toLocaleString('fr-FR', { timeZone: 'Africa/Brazzaville' })} (heure de Brazzaville)`,
    email ? 'Répondre à cet e-mail écrit directement à la personne.' : 'Pas d\'e-mail laissé : rappelez la personne au numéro indiqué.',
  ]
    .filter((l, i, tout) => l || tout[i - 1])
    .join('\n');

  try {
    await env.EMAIL.send({
      to: env.DESTINATION || CONTACT.email,
      from: { email: EXPEDITEUR, name: 'Site Eureka' },
      ...(email ? { replyTo: email } : {}),
      // L'objet tient sur une ligne : nettoyer() a déjà remplacé les retours à la ligne
      subject: `${formulaire} - ${nettoyer(premier).slice(0, 60)}`,
      text: texte,
    });
  } catch (erreur) {
    // Le code (ex. E_SENDER_DOMAIN_NOT_AVAILABLE) aide à trouver la cause, sans rien révéler du message
    const code = String((erreur as { code?: unknown })?.code ?? (erreur as Error)?.message ?? 'inconnu').slice(0, 120);
    console.error('Envoi du formulaire impossible', code, erreur);
    return reponse(502, false, code);
  }
  return reponse(200, true);
}

export default {
  async fetch(requete: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(requete.url);
    if (pathname === '/api/formulaire') return recevoirFormulaire(requete, env);
    const fichier = await env.ASSETS.fetch(requete);
    // Les fichiers de /_astro/ sont gardés un an par les navigateurs (public/_headers).
    // Une réponse « introuvable » ne doit pas l'être : pendant une mise en ligne, un navigateur
    // peut demander un fichier pas encore en place et garderait l'erreur (page sans mise en forme).
    if (pathname.startsWith('/_astro/') && !fichier.ok) {
      const reponseCorrigee = new Response(fichier.body, fichier);
      reponseCorrigee.headers.set('cache-control', 'no-store');
      return reponseCorrigee;
    }
    return fichier;
  },
};
