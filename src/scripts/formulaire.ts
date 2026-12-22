// Envoi des formulaires du site (devis, contact, Store).
// 1. Le formulaire part vers /api/formulaire, qui l'envoie par e-mail à Eureka (voir src/worker.ts).
// 2. Le visiteur voit un message, puis un bouton « Continuer sur WhatsApp » avec sa demande déjà écrite.
// Si l'envoi échoue, le bouton WhatsApp reste la solution de secours.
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

  formulaire.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();
    const retour = formulaire.querySelector<HTMLElement>('.retour');
    const texte = retour?.querySelector('p');
    const suite = retour?.querySelector<HTMLAnchorElement>('.suite');
    const bouton = formulaire.querySelector<HTMLButtonElement>('[type="submit"]');
    if (!retour || !texte || !suite) return;

    const donnees = new FormData(formulaire);
    donnees.set('_page', location.href);
    const numero = formulaire.dataset.whatsapp ?? '';
    suite.href = `https://wa.me/${numero}?text=${encodeURIComponent(messageWhatsApp(donnees, retour.dataset.intro ?? ''))}`;

    if (bouton) bouton.disabled = true;
    suite.hidden = true;
    retour.hidden = false;
    texte.textContent = retour.dataset.attente ?? '';

    let reussi = false;
    try {
      const reponse = await fetch('/api/formulaire', { method: 'POST', body: donnees });
      const resultat = (await reponse.json()) as { ok?: boolean };
      reussi = reponse.ok && resultat.ok === true;
    } catch {
      reussi = false;
    }

    texte.textContent = (reussi ? retour.dataset.succes : retour.dataset.erreur) ?? '';
    retour.dataset.etat = reussi ? 'envoye' : 'erreur';
    suite.hidden = false;
    if (bouton) bouton.disabled = false;
    if (reussi) formulaire.reset();
  });
}
