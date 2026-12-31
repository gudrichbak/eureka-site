// Offres de src/content/offres/offres.yaml, prêtes à afficher sur l'accueil ou sur la page Studio.
import { getCollection } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { PAGES } from '../i18n/pages';
import type { Langue } from '../i18n/textes';

type Teinte = 'films' | 'photos' | 'design' | 'skypixel' | 'store' | 'jaune' | 'noir';

/** Couleurs d'une teinte : bandeau, texte du bandeau, ligne de date sur carte blanche puis sur carte noire */
const COULEURS: Record<Teinte, [string, string, string, string]> = {
  jaune: ['var(--jaune-offres)', 'var(--ink)', 'var(--ink)', 'var(--jaune-offres)'],
  noir: ['var(--ink)', 'var(--blanc)', 'var(--ink)', 'var(--blanc)'],
  films: ['var(--films)', 'var(--blanc)', 'var(--films-texte)', 'var(--films-clair)'],
  photos: ['var(--photos-texte)', 'var(--blanc)', 'var(--photos-texte)', 'var(--photos-clair)'],
  design: ['var(--design-texte)', 'var(--blanc)', 'var(--design-texte)', 'var(--design-clair)'],
  skypixel: ['var(--skypixel-texte)', 'var(--blanc)', 'var(--skypixel-texte)', 'var(--skypixel-clair)'],
  store: ['var(--store-texte)', 'var(--blanc)', 'var(--store-texte)', 'var(--blanc)'],
};

export interface Offre {
  image: ImageMetadata;
  cadrage: string;
  /** Variables CSS des couleurs de la carte */
  couleurs: string;
  badge: string;
  titre: string;
  quand: string;
  calendrier: boolean;
  prix: string;
  barre?: string;
  /** Éléments de la ligne grise (séparés par « · » dans offres.yaml) */
  details: string[];
  bouton: string;
  lien: string;
}

const montant = (n: number) => new Intl.NumberFormat('fr-FR').format(n).replace(/\s/g, '\u00a0');

export async function offresDe(page: 'accueil' | 'studio', langue: Langue): Promise<Offre[]> {
  const fr = langue === 'fr';
  const studio = page === 'studio';
  const place = (o: { ordre: number; ordre_studio?: number }) => (studio ? (o.ordre_studio ?? o.ordre) : o.ordre);
  return (await getCollection('offres', (o) => o.data[page]))
    .map(({ data }) => data)
    .sort((a, b) => place(a) - place(b))
    .map((o) => {
      const [bande, bandeTexte, dateClair, dateSombre] = COULEURS[(studio && o.teinte_studio) || o.teinte];
      // Sur la page Studio, les offres du studio mènent directement au formulaire
      const lien = studio && o.lien === 'studio' ? '#devis' : PAGES[o.lien][langue] + (o.devis ? '#devis' : '');
      return {
        image: (studio && o.image_studio) || o.image,
        cadrage: (studio && o.cadrage_studio) || o.cadrage,
        couleurs: `--bande: ${bande}; --bande-texte: ${bandeTexte}; --date-clair: ${dateClair}; --date-sombre: ${dateSombre}`,
        badge: fr ? o.badge_fr : o.badge_en,
        titre: (studio && (fr ? o.titre_studio_fr : o.titre_studio_en)) || (fr ? o.titre_fr : o.titre_en),
        quand: (studio && (fr ? o.quand_studio_fr : o.quand_studio_en)) || (fr ? o.quand_fr : o.quand_en),
        calendrier: o.calendrier,
        prix: montant(o.prix),
        barre: o.prix_barre ? montant(o.prix_barre) : undefined,
        details: (fr ? o.details_fr : o.details_en).split(' · '),
        bouton: fr ? o.bouton_fr : o.bouton_en,
        lien,
      };
    });
}
