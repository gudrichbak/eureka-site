// Envoi des formulaires du site (devis, contact, Store).
// 1. Le formulaire part vers /api/formulaire, qui l'envoie par e-mail à Eureka (voir src/worker.ts).
// 2. Une fenêtre de confirmation s'ouvre : « Message envoyé ! » et un bouton « D'accord ».
// Si l'envoi échoue (serveur, réseau coupé, plus de 20 s d'attente), la fenêtre le dit
// et propose d'envoyer la demande sur WhatsApp, déjà écrite : le visiteur ne perd pas ce qu'il a tapé.
// Sans JavaScript, le formulaire garde son ancien fonctionnement (messagerie du visiteur).

function messageWhatsApp(donnees: FormData, intro: string): string {
  const champs = new Map<string, string[]>();
  for (const [nom, valeur] of donnees) {
    if (nom.startsWith('_') || typeof valeur !== 'string' || !valeur.trim()) continue;
    champs.set(nom, [...(champs.get(nom) ?? []), valeur.trim()]);
  }
  return [intro, ...[...champs].map(([nom, valeurs]) => `${nom} : ${valeurs.join(', ')}`)].join('\n');
}

for (const formulaire of document.querySelectorAll<HTMLFormElement>('form[data-envoi]')) {
  if (formulaire.dataset.pret) continue;
  formulaire.dataset.pret = 'oui';

  const fenetre = formulaire.querySelector<HTMLDialogElement>('dialog.fenetre');
  const attente = formulaire.querySelector<HTMLElement>('.attente');
  if (!fenetre) continue;

  // Fermer : la croix, « D'accord », la touche Échap (native) ou un clic sur le voile autour de la fenêtre
  fenetre.querySelectorAll('[data-fermer]').forEach((b) => b.addEventListener('click', () => fenetre.close()));
  fenetre.addEventListener('click', (evenement) => {
    if (evenement.target === fenetre) {
      const r = fenetre.getBoundingClientRect();
      const { clientX: x, clientY: y } = evenement;
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) fenetre.close();
    }
  });

  formulaire.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();
    const bouton = formulaire.querySelector<HTMLButtonElement>('[type="submit"]');
    const whatsapp = fenetre.querySelector<HTMLAnchorElement>('.whatsapp');

    const donnees = new FormData(formulaire);
    donnees.set('_page', location.href);
    if (whatsapp) {
      const numero = formulaire.dataset.whatsapp ?? '';
      whatsapp.href = `https://wa.me/${numero}?text=${encodeURIComponent(messageWhatsApp(donnees, fenetre.dataset.intro ?? ''))}`;
    }

    if (bouton) bouton.disabled = true;
    if (attente) attente.hidden = false;

    // Réseau lent ou coupé : sans réponse après 20 secondes, on abandonne et la fenêtre propose WhatsApp
    // (le message y est déjà écrit, rien n'est perdu). Hors ligne, inutile d'attendre.
    let reussi = false;
    try {
      if (!navigator.onLine) throw new Error('hors ligne');
      const reponse = await fetch('/api/formulaire', { method: 'POST', body: donnees, signal: AbortSignal.timeout(20_000) });
      const resultat = (await reponse.json()) as { ok?: boolean; code?: string };
      reussi = reponse.ok && resultat.ok === true;
      // Pour le dépannage : la raison de l'échec s'affiche dans la console du navigateur
      if (!reussi) console.warn('Envoi du formulaire refusé :', reponse.status, resultat.code ?? '');
    } catch {
      reussi = false;
    }

    if (attente) attente.hidden = true;
    if (bouton) bouton.disabled = false;

    const d = fenetre.dataset;
    fenetre.dataset.etat = reussi ? 'envoye' : 'erreur';
    fenetre.querySelector('h2')!.textContent = (reussi ? d.succesTitre : d.erreurTitre) ?? '';
    fenetre.querySelector('.texte')!.textContent = (reussi ? d.succes : d.erreur) ?? '';
    if (reussi) formulaire.reset();
    fenetre.showModal();
  });
}
