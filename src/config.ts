// Réglages du site : c'est ici qu'on change un numéro, un lien ou la date d'ouverture.

/** Fin du compte à rebours, à l'heure de Brazzaville (+01:00). Après cette date, il disparaît. */
export const OUVERTURE = '2027-01-01T09:00:00+01:00';

export const CONTACT = {
  email: 'contact@eureka-cg.com',
  /** Numéro WhatsApp : chiffres seulement, avec l'indicatif 242. */
  whatsapp: '242061402924',
  telephones: [
    { affiche: '+242 06 140 29 24', lien: '+242061402924' },
    { affiche: '+242 05 099 88 19', lien: '+242050998819' },
  ],
};

export type NomReseau = 'Instagram' | 'Facebook' | 'YouTube' | 'TikTok' | 'LinkedIn';

/** Coller l'adresse complète entre les guillemets de `url`. Tant qu'elle est vide, l'icône s'affiche mais n'est pas cliquable. */
export const RESEAUX: { nom: NomReseau; url: string }[] = [
  { nom: 'Instagram', url: 'https://www.instagram.com/eurekacg2' },
  { nom: 'Facebook', url: 'https://www.facebook.com/share/1JRXAKK4Xv/' },
  { nom: 'YouTube', url: 'https://www.youtube.com/@eurekacg2' },
  { nom: 'TikTok', url: '' },
  { nom: 'LinkedIn', url: 'https://www.linkedin.com/in/eureka-cg-958471456' },
];
