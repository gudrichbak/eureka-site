// Règles des contenus modifiables sans toucher au code : prix, réalisations, pages de texte.
// Si un fichier ne respecte pas sa règle (prix écrit en lettres, année manquante...),
// `npm run build` s'arrête et indique le fichier et la ligne à corriger.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Un fichier par pôle dans src/content/formules/ : ses formules et leurs prix « à partir de ». */
const formules = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/formules' }),
  schema: z.object({
    pole: z.enum(['films', 'photos', 'design', 'skypixel']),
    formules: z.array(
      z.object({
        nom_fr: z.string(),
        nom_en: z.string(),
        /** En FCFA, chiffres seulement. Vide = « Sur devis » */
        prix: z.number().int().positive().nullable(),
        inclus_fr: z.string().nullable(),
        inclus_en: z.string().nullable(),
      }),
    ),
  }),
});

/** Un fichier par réalisation dans src/content/realisations/. */
const realisations = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/realisations' }),
  schema: ({ image }) =>
    z.object({
      pole: z.enum(['films', 'photos', 'design', 'skypixel']),
      titre_fr: z.string(),
      titre_en: z.string(),
      client: z.string(),
      annee: z.number().int().min(2000).max(2100),
      /** Sert aux filtres de la page du pôle */
      categorie_fr: z.string(),
      categorie_en: z.string(),
      /** Chemin de l'image, à côté du fichier : par exemple ../../assets/realisations/films_projet_01.jpg */
      image: image().optional(),
      /** Adresse de la vidéo (R2, YouTube ou Vimeo) */
      video: z.string().optional(),
      /** true : la réalisation apparaît aussi dans « Nos projets » sur l'accueil */
      phare: z.boolean().default(false),
      /** true : la réalisation est préparée mais pas encore montrée sur le site */
      brouillon: z.boolean().default(false),
    }),
});

/** Pages de texte rédigé (à propos, mentions légales), un fichier par langue dans src/content/pages/. */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    page: z.enum(['mentions', 'apropos']),
    langue: z.enum(['fr', 'en']),
  }),
});

export const collections = { formules, realisations, pages };
