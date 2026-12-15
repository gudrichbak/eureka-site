// Tous les textes visibles, en français et en anglais.
//   est une espace insécable : elle évite un « : » seul en début de ligne.

export type Langue = 'fr' | 'en';

const fr = {
  titrePage: 'Eureka - Bientôt disponible',
  description:
    'Films, photos, design, drone et matériel : Eureka donne vie à vos histoires, à vos événements, à vos marques. Notre nouveau site arrive bientôt.',
  accueil: 'Eureka, accueil',
  titre: ['Bientôt', 'disponible'],
  intro:
    'Notre nouveau site arrive. Films, photos, design, prises de vue par drone et matériel : nous donnons vie à vos histoires, à vos événements, à vos marques.',
  whatsapp: 'Écrire sur WhatsApp',
  email: 'Nous écrire',
  poles: 'Nos pôles',
  slogans: {
    films: 'Silence, on crée',
    photos: 'Une image, une mémoire',
    design: 'Donnons forme à vos idées',
    skypixel: 'Prenez de la hauteur',
    store: 'Équipez-vous autrement',
  },
  langue: 'Langue',
  introuvable: 'Page introuvable',
  retour: "Retour à l'accueil",
};

const en: typeof fr = {
  titrePage: 'Eureka - Coming soon',
  description:
    'Films, photos, design, drone and gear: Eureka brings your stories, your events and your brands to life. Our new website is coming soon.',
  accueil: 'Eureka, home',
  titre: ['Coming', 'soon'],
  intro:
    'Our new website is on its way. Films, photos, design, drone footage and gear: we bring your stories, your events and your brands to life.',
  whatsapp: 'Message us on WhatsApp',
  email: 'Email us',
  poles: 'What we do',
  slogans: {
    films: "Quiet, we're creating",
    photos: 'One picture, one memory',
    design: "Let's shape your ideas",
    skypixel: 'See it from above',
    store: 'Gear up differently',
  },
  langue: 'Language',
  introuvable: 'Page not found',
  retour: 'Back to home',
};

export const TEXTES = { fr, en };
