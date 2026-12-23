// Règles des contenus modifiables sans toucher au code : prix, réalisations, pages de texte.
// Si un fichier ne respecte pas sa règle (prix écrit en lettres, année manquante...),
// `npm run build` s'arrête et indique le fichier et la ligne à corriger.
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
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
        /** Ce qui est compris dans la formule : une ligne par tiret */
        inclus_fr: z.array(z.string()).default([]),
        inclus_en: z.array(z.string()).default([]),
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
      /** Cadrage de l'image dans sa carte, par exemple "50% 30%" (horizontal puis vertical) */
      cadrage: z.string().optional(),
      /** true : l'image est montrée en entier, sans être recadrée (t-shirt, objet détouré) */
      contenir: z.boolean().default(false),
      /** true : la réalisation apparaît aussi dans « Quelques projets » sur l'accueil */
      phare: z.boolean().default(false),
      /** Place dans « Quelques projets » sur l'accueil : 1 passe en premier */
      ordre_accueil: z.number().int().positive().default(99),
      /** false : la réalisation n'apparaît que sur l'accueil, pas dans le carrousel de son pôle */
      page_pole: z.boolean().default(true),
      /** Place dans les carrousels : 1 passe en premier. Sans numéro, la réalisation vient après. */
      ordre: z.number().int().positive().default(99),
      /** true : la réalisation est préparée mais pas encore montrée sur le site */
      brouillon: z.boolean().default(false),
    }),
});

/** Pages de texte rédigé (mentions légales), un fichier par langue dans src/content/pages/. */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    page: z.enum(['mentions']),
    langue: z.enum(['fr', 'en']),
  }),
});

/** Textes de la page À propos, un fichier par langue : src/content/pages/a-propos-fr.yaml et a-propos-en.yaml. */
const bloc = { surtitre: z.string(), titre: z.string() };
const apropos = defineCollection({
  loader: glob({ pattern: 'a-propos-*.yaml', base: './src/content/pages' }),
  schema: z.object({
    langue: z.enum(['fr', 'en']),
    ouverture: z.object({
      surtitre: z.string(),
      /** Une ligne du titre par tiret */
      titre: z.array(z.string()).min(1),
      texte: z.string(),
      /** Version plus courte du texte, affichée sur téléphone */
      texte_court: z.string().optional(),
      bouton_contact: z.string(),
      bouton_poles: z.string(),
      visuel: z.string(),
    }),
    histoire: z.object({
      titre: z.string(),
      paragraphes: z.array(z.string()).min(1),
      visuel: z.string(),
      /** Petites cartes posées sur les photos */
      carte_poles: z.object({ titre: z.string() }),
      carte_reponse: z.object({ titre: z.string(), texte: z.string() }),
    }),
    guide: z.object({
      ...bloc,
      mission: z.object({ surtitre: z.string(), texte: z.string() }),
      vision: z.object({ surtitre: z.string(), texte: z.string() }),
      valeurs_titre: z.string(),
      valeurs: z.array(z.object({ nom: z.string(), texte: z.string() })).min(1),
    }),
    poles: z.object({
      ...bloc,
      texte: z.string(),
      decouvrir: z.string(),
      films: z.string(),
      photos: z.string(),
      design: z.string(),
      skypixel: z.string(),
      store: z.string(),
    }),
    methode: z.object({ titre: z.string(), etapes: z.array(z.object({ nom: z.string(), texte: z.string() })).min(1) }),
    equipe: z.object({
      ...bloc,
      texte: z.string(),
      membres: z.array(z.object({ nom: z.string(), role: z.string(), citation: z.string(), photo: z.string() })),
    }),
    appel: z.object({ titre: z.string(), texte: z.string() }),
  }),
});

/** Textes des pages pôles, un fichier par pôle et par langue : src/content/poles/films-fr.yaml... */
const elements = z.array(z.object({ nom: z.string(), texte: z.string() })).min(1);
const poles = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/poles' }),
  schema: ({ image }) => z.object({
    pole: z.enum(['films', 'photos', 'design', 'skypixel']),
    langue: z.enum(['fr', 'en']),
    services: z.object({
      titre: z.string(),
      /** Chaque service : son nom, son texte et la photo qui remplit son grand numéro */
      liste: z.array(z.object({ nom: z.string(), texte: z.string(), image: image().optional() })).min(1),
    }),
    realisations: z.object({
      titre: z.string(),
      /** Les filtres : chaque réalisation choisit l'une de ces catégories */
      categories: z.array(z.string()).min(1),
    }),
    methode: z.object({ titre: z.string(), etapes: elements }),
    devis: z.object({
      titre: z.string(),
      type: z.string(),
      types: z.array(z.string()).min(1),
      /** Champs en plus dans le formulaire */
      lieu: z.boolean().default(false),
      date: z.boolean().default(false),
    }),
  }),
});

/** Les clients de la bande « Ils nous ont fait confiance » : un seul fichier, src/content/clients/clients.yaml. */
const clients = defineCollection({
  loader: file('src/content/clients/clients.yaml'),
  schema: ({ image }) =>
    z.object({
      nom: z.string(),
      /** Place dans la bande : 1 = premier */
      ordre: z.number().int(),
      logo: image(),
      fond: z.enum(['blanc', 'noir', 'beige', 'bleu']).default('blanc'),
      plein: z.boolean().default(false),
      recadrer: z.boolean().default(false),
    }),
});

export const collections = { formules, realisations, pages, apropos, poles, clients };
