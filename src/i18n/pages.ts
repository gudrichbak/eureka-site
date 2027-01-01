// Adresse de chaque page, en français et en anglais.
// Sert au menu, au pied de page et au bouton qui change de langue.
import type { Langue } from './textes';

export const PAGES = {
  accueil: { fr: '/', en: '/en/' },
  films: { fr: '/films/', en: '/en/films/' },
  photos: { fr: '/photos/', en: '/en/photos/' },
  design: { fr: '/design/', en: '/en/design/' },
  skypixel: { fr: '/skypixel/', en: '/en/skypixel/' },
  store: { fr: '/store/', en: '/en/store/' },
  apropos: { fr: '/a-propos/', en: '/en/about/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
  /** Page Studio : pas dans le menu, on y arrive par les offres de l'accueil */
  studio: { fr: '/studio/', en: '/en/studio/' },
  mentions: { fr: '/mentions-legales/', en: '/en/legal-notice/' },
} satisfies Record<string, Record<Langue, string>>;

export type NomPage = keyof typeof PAGES;

/** Les 5 pôles, dans l'ordre du menu. Aucun n'est mis en avant. */
export const POLES = ['films', 'photos', 'design', 'skypixel', 'store'] as const;

export const autreLangue = (langue: Langue): Langue => (langue === 'fr' ? 'en' : 'fr');
