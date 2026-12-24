// Réglages du site : c'est ici qu'on change un numéro, un lien ou la date d'ouverture.

/** Fin du compte à rebours, à l'heure de Brazzaville (+01:00). Après cette date, il disparaît. */
export const OUVERTURE = '2027-01-01T09:00:00+01:00';

export const CONTACT = {
  email: 'contact@eureka-cg.com',
  /** Ville affichée sur la page Contact */
  ville: 'Brazzaville, Congo',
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
  { nom: 'TikTok', url: 'https://www.tiktok.com/@eurekacg2' },
  { nom: 'LinkedIn', url: 'https://www.linkedin.com/in/eureka-cg-958471456' },
];

/** Horaires du studio, page Contact. Valeurs reprises de la maquette : à confirmer. */
export const HORAIRES: { jours: { fr: string; en: string }; heures: { fr: string; en: string } }[] = [
  { jours: { fr: 'Lundi - vendredi', en: 'Monday - Friday' }, heures: { fr: '9 h - 18 h', en: '9 am - 6 pm' } },
  { jours: { fr: 'Samedi', en: 'Saturday' }, heures: { fr: '10 h - 16 h', en: '10 am - 4 pm' } },
  { jours: { fr: 'Dimanche', en: 'Sunday' }, heures: { fr: 'Fermé', en: 'Closed' } },
];

/**
 * Vidéos de fond (boucles courtes, sans son). Pour l'instant, des versions légères rangées dans public/videos/.
 * Quand le stockage Cloudflare R2 sera prêt, il suffira de remplacer `/videos` par son adresse publique,
 * par exemple 'https://videos.eureka-cg.com'.
 */
const DOSSIER_VIDEOS = '/videos';
export const VIDEOS = {
  accueilFilms: { ordi: `${DOSSIER_VIDEOS}/films-accueil.mp4`, mobile: `${DOSSIER_VIDEOS}/films-mobile.mp4` },
  sectionFilms: { ordi: `${DOSSIER_VIDEOS}/films-section.mp4`, mobile: `${DOSSIER_VIDEOS}/films-section-mobile.mp4` },
  sectionSkypixel: { ordi: `${DOSSIER_VIDEOS}/skypixel-section.mp4`, mobile: `${DOSSIER_VIDEOS}/skypixel-section-mobile.mp4` },
  pageFilms: { ordi: `${DOSSIER_VIDEOS}/films-page.mp4`, mobile: `${DOSSIER_VIDEOS}/films-mobile.mp4` },
};
