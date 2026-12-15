// Réglages du site : c'est ici qu'on change un numéro, un lien ou la date d'ouverture.

/** Fin du compte à rebours, à l'heure de Brazzaville (+01:00). Après cette date, il disparaît. */
export const OUVERTURE = '2027-02-01T09:00:00+01:00';

export const CONTACT = {
  email: 'contact@eureka-cg.com',
  /** Numéro WhatsApp : chiffres seulement, avec l'indicatif 242. */
  whatsapp: '242061402924',
  telephones: [
    { affiche: '+242 06 140 29 24', lien: '+242061402924' },
    { affiche: '+242 05 099 88 19', lien: '+242050998819' },
  ],
};

/** Un réseau dont l'adresse est vide n'apparaît pas sur le site. */
export const RESEAUX = [
  { nom: 'Instagram', sigle: 'IG', url: '' },
  { nom: 'Facebook', sigle: 'FB', url: '' },
  { nom: 'YouTube', sigle: 'YT', url: '' },
  { nom: 'TikTok', sigle: 'TT', url: '' },
  { nom: 'LinkedIn', sigle: 'IN', url: '' },
];
