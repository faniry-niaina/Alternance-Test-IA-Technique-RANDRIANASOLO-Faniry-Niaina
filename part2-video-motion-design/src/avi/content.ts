/**
 * Tous les textes de la vidéo.
 * Sources : consignes du test et site officiel avikorssia-immobilier.fr.
 * Ne rien ajouter ici qui ne figure pas dans l'une de ces deux sources.
 */
export const CONTENT = {
  companyName: "AVI KORSSIA IMMOBILIER",
  /** Logo blanc, pour les fonds sombres (bleu nuit, bordeaux). */
  logo: "images/logo-avi.webp",
  /** Logo bleu nuit officiel du site, pour les fonds clairs (crème). */
  logoDark: "images/logo-avi-dark.webp",

  opening: {
    kicker: "Agence immobilière",
    place: "Villeurbanne · Lyon",
  },

  overview: {
    kicker: "Nos activités",
  },

  activities: [
    {
      number: "01",
      title: "TRANSACTION",
      items: ["Achat · Vente", "Estimation", "Accompagnement jusqu'à la signature"],
    },
    {
      number: "02",
      title: "GESTION",
      items: [
        "Gestion locative",
        "Suivi du bien au quotidien",
        "Le propriétaire reste décisionnaire",
      ],
    },
    {
      number: "03",
      title: "LOCATION",
      items: ["Mise en location", "Estimation de loyer", "Dossier locataire"],
    },
  ],

  /** Phrase d'accroche reprise telle quelle du site (titre H1). */
  tagline: {
    lines: [
      { text: "Concrétisons", emphasis: false },
      { text: "ensemble", emphasis: true },
      { text: "votre projet immobilier", emphasis: false },
      { text: "à Lyon et sa région", emphasis: false },
    ],
    places: ["Villeurbanne", "Lyon", "Métropole\nlyonnaise"],
  },

  outro: {
    website: "avikorssia-immobilier.fr",
    phone: "07 59 58 14 06",
  },
} as const;

/**
 * Musique de fond : « Luxury Real Estate » de Jonas Blakewood (Pixabay Music,
 * licence Pixabay : usage commercial autorisé, crédit non obligatoire).
 * startFromSeconds : point de départ dans le morceau. À 6,6 s, le passage où le
 * rythme démarre (16,0 s dans le morceau) tombe sur l'arrivée de TRANSACTION.
 * Mettre src à null pour une vidéo sans son.
 */
export const MUSIC: {
  src: string | null;
  startFromSeconds: number;
  volume: number;
  fadeInSeconds: number;
  fadeOutSeconds: number;
} = {
  src: "music/luxury-real-estate-jonasblakewood.mp3",
  startFromSeconds: 6.6,
  volume: 0.7,
  fadeInSeconds: 1,
  fadeOutSeconds: 2,
};
