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
  ouverture: 'Ouverture le',
  unites: ['Jours', 'Heures', 'Minutes', 'Secondes'],
  langue: 'Langue',
  introuvable: 'Page introuvable',
  retour: "Retour à l'accueil",

  // Site V1 : en-tête, menu et pied de page
  allerAuContenu: 'Aller au contenu',
  menuPrincipal: 'Menu principal',
  planDuSite: 'Plan du site',
  menu: 'Menu',
  devis: 'Demander un devis',
  changerLangue: 'Langue : français. Passer en anglais',
  slogan: 'More than creation',
  pied: { poles: 'Pôles', eureka: 'Eureka', contact: 'Contact', suivre: 'Suivez-nous' },
  copyright: '© Eureka · Brazzaville, Congo',
  bientot: 'Bientôt disponible',
  enPreparation: 'Contenu de la page en préparation',
  // Étiquettes des zones provisoires, en attendant les photos et vidéos
  visuels: {
    accueil: 'Showreel · vidéo plein écran',
    films: 'Showreel Films',
    photos: 'Photo plein écran',
    design: 'Visuels design',
    skypixel: 'Vidéo drone',
    store: 'Matériel en packshot',
    contact: 'Équipe Eureka au studio',
    mentions: 'Visuel',
    aPropos: 'À propos · histoire et équipe',
  },

  // Noms des pages, dans le menu
  nav: {
    accueil: 'Accueil',
    aPropos: 'À propos',
    films: 'Films',
    photos: 'Photos',
    design: 'Design',
    skypixel: 'Skypixel',
    store: 'Store',
    contact: 'Contact',
    mentions: 'Mentions légales',
  },

  // Haut de chaque page : titre, sous-titre, et titre et description pour Google
  pages: {
    accueil: {
      titre: 'More than creation',
      sousTitre: 'Nous donnons vie à vos histoires, à vos événements, à vos marques',
      titrePage: 'Eureka - Films, photos, design, drone et matériel à Brazzaville',
      description:
        'Eureka, société de production audiovisuelle à Brazzaville : films, photos, design, prises de vue par drone et matériel.',
    },
    films: {
      titre: 'Eureka Films',
      sousTitre: 'Films, courts-métrages, reels, publicités',
      titrePage: 'Eureka Films - Films, reels et publicités',
      description: 'Films, courts-métrages, reels et publicités réalisés par Eureka Films, à Brazzaville.',
    },
    photos: {
      titre: 'Eureka Photos',
      sousTitre: 'Studio et extérieur',
      titrePage: 'Eureka Photos - Studio et extérieur',
      description: 'Séances photo en studio et en extérieur, événements et portraits par Eureka Photos, à Brazzaville.',
    },
    design: {
      titre: 'Eureka Design',
      sousTitre: 'Apps, flyers, livres',
      titrePage: 'Eureka Design - Identités, flyers, apps et livres',
      description: 'Identités visuelles, flyers, affiches, applications et livres par Eureka Design, à Brazzaville.',
    },
    skypixel: {
      titre: 'Eureka Skypixel',
      sousTitre: 'Prises de vue aériennes par drone',
      titrePage: 'Eureka Skypixel - Prises de vue par drone',
      description: 'Photos et vidéos aériennes par drone, suivi de chantier et événements, par Eureka Skypixel.',
    },
    store: {
      titre: 'Eureka Store',
      sousTitre: 'Matériel audiovisuel et photo',
      titrePage: 'Eureka Store - Matériel audiovisuel et photo',
      description: "Matériel audiovisuel et photo : la boutique d'Eureka ouvre bientôt.",
    },
    contact: {
      titre: 'Contactez-nous',
      sousTitre: 'Un projet, un événement, une question ? Nous répondons sous 24 h.',
      titrePage: 'Contact - Eureka',
      description: 'Contactez Eureka par WhatsApp, téléphone ou e-mail, ou demandez un devis en ligne.',
    },
    mentions: {
      titre: 'Mentions légales',
      sousTitre: '',
      titrePage: 'Mentions légales - Eureka',
      description: 'Mentions légales du site eureka-cg.com.',
    },
  },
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
  ouverture: 'Opening on',
  unites: ['Days', 'Hours', 'Minutes', 'Seconds'],
  langue: 'Language',
  introuvable: 'Page not found',
  retour: 'Back to home',

  allerAuContenu: 'Skip to content',
  menuPrincipal: 'Main menu',
  planDuSite: 'Site map',
  menu: 'Menu',
  devis: 'Request a quote',
  changerLangue: 'Language: English. Switch to French',
  slogan: 'More than creation',
  pied: { poles: 'Divisions', eureka: 'Eureka', contact: 'Contact', suivre: 'Follow us' },
  copyright: '© Eureka · Brazzaville, Congo',
  bientot: 'Coming soon',
  enPreparation: 'Page content in progress',
  visuels: {
    accueil: 'Showreel · full-screen video',
    films: 'Films showreel',
    photos: 'Full-screen photo',
    design: 'Design visuals',
    skypixel: 'Drone video',
    store: 'Gear packshot',
    contact: 'Eureka team at the studio',
    mentions: 'Visual',
    aPropos: 'About · story and team',
  },

  nav: {
    accueil: 'Home',
    aPropos: 'About',
    films: 'Films',
    photos: 'Photos',
    design: 'Design',
    skypixel: 'Skypixel',
    store: 'Store',
    contact: 'Contact',
    mentions: 'Legal notice',
  },

  pages: {
    accueil: {
      titre: 'More than creation',
      sousTitre: 'We bring your stories, your events and your brands to life',
      titrePage: 'Eureka - Films, photos, design, drone and gear in Brazzaville',
      description:
        'Eureka, an audiovisual production company in Brazzaville: films, photos, design, drone footage and gear.',
    },
    films: {
      titre: 'Eureka Films',
      sousTitre: 'Films, short films, reels, commercials',
      titrePage: 'Eureka Films - Films, reels and commercials',
      description: 'Films, short films, reels and commercials made by Eureka Films in Brazzaville.',
    },
    photos: {
      titre: 'Eureka Photos',
      sousTitre: 'Studio and on location',
      titrePage: 'Eureka Photos - Studio and on location',
      description: 'Studio and on-location photo shoots, events and portraits by Eureka Photos in Brazzaville.',
    },
    design: {
      titre: 'Eureka Design',
      sousTitre: 'Apps, flyers, books',
      titrePage: 'Eureka Design - Brand identities, flyers, apps and books',
      description: 'Brand identities, flyers, posters, apps and books by Eureka Design in Brazzaville.',
    },
    skypixel: {
      titre: 'Eureka Skypixel',
      sousTitre: 'Aerial drone footage',
      titrePage: 'Eureka Skypixel - Aerial drone footage',
      description: 'Aerial drone photos and videos, construction monitoring and events by Eureka Skypixel.',
    },
    store: {
      titre: 'Eureka Store',
      sousTitre: 'Audiovisual and photo gear',
      titrePage: 'Eureka Store - Audiovisual and photo gear',
      description: "Audiovisual and photo gear: Eureka's shop opens soon.",
    },
    contact: {
      titre: 'Contact us',
      sousTitre: 'A project, an event, a question? We reply within 24 hours.',
      titrePage: 'Contact - Eureka',
      description: 'Contact Eureka by WhatsApp, phone or email, or request a quote online.',
    },
    mentions: {
      titre: 'Legal notice',
      sousTitre: '',
      titrePage: 'Legal notice - Eureka',
      description: 'Legal notice for the eureka-cg.com website.',
    },
  },
};

export const TEXTES = { fr, en };
