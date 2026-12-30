// Dossiers complets des trajets. Un trajet sans dossier garde la présentation simple.
// Tarifs et délais : sites officiels des villes, relevés en décembre 2026. Ne rien ajouter sans source.
export type Dossier = {
  misAJour: string;
  intro: string[];
  photo: { nom: string; alt: string; largeur: number; hauteur: number };
  etapes: { quand: string; titre: string; texte: string }[];
  villes: { titre: string; textes: string[]; faits: [libelle: string, valeur: string][]; source: { label: string; url: string } }[];
  duree: { titre: string; textes: string[]; source: { label: string; url: string } };
  soin: { titre: string; intro: string; points: { titre: string; texte: string }[] };
  faq: { q: string; r: string }[];
};

export const DOSSIERS: Record<string, Dossier> = {
  "paris-lyon": {
    misAJour: "2026-12-30",
    intro: [
      "Entre Paris et Lyon, la route n'est pas la partie la plus délicate. Tout se joue aux deux portes : un escalier haussmannien au départ, une rue en pente ou une cour étroite à l'arrivée.",
      "Nous étudions les deux adresses avec vous, en visio, avant de fixer un prix.",
    ],
    photo: { nom: "emballage-appartement-parisien", alt: "Un déménageur en gants blancs emballe de la vaisselle dans un appartement haussmannien, à côté d'un carton MOVINDEM", largeur: 1200, hauteur: 1427 },
    etapes: [
      { quand: "Six semaines avant", titre: "La visite en visio", texte: "Vous montrez les pièces, l'escalier, l'ascenseur et la rue. Le volume et les accès sont notés, puis le devis est établi." },
      { quand: "Quinze jours avant, au minimum", titre: "La place à Paris", texte: "La demande se fait en ligne auprès de la Ville. C'est le délai le plus long du trajet : il commande tout le calendrier." },
      { quand: "Une semaine avant, au minimum", titre: "La place à Lyon", texte: "La réservation et le paiement se font aussi en ligne. La Ville installe le panneau d'interdiction de stationner." },
      { quand: "Premier jour", titre: "Le chargement", texte: "Protection des parties communes, démontage, emballage des dernières pièces, puis départ par l'A6." },
      { quand: "Deuxième jour", titre: "La livraison", texte: "Chaque carton rejoint sa pièce. Vous vérifiez les meubles avec l'équipe avant de signer le bon de livraison." },
    ],
    villes: [
      {
        titre: "Quitter Paris",
        textes: [
          "Dans un immeuble ancien, l'ascenseur accueille souvent deux personnes, rarement un canapé. L'escalier de service, la cour et la porte cochère comptent autant que le nombre de pièces.",
          "Prévenez le gardien ou le syndic dès que la date est fixée. Certains règlements imposent des horaires et la protection de l'ascenseur ou du tapis d'escalier.",
        ],
        faits: [
          ["Horaires autorisés", "De 7 h à 20 h"],
          ["Véhicule léger, hors bande payante", "25 € la demi-journée, 40 € la journée"],
          ["Poids lourd, hors bande payante", "50 € la demi-journée, 90 € la journée"],
          ["Monte-meuble", "Interdit sans autorisation"],
        ],
        source: { label: "Ville de Paris, page mise à jour le 3 décembre 2026", url: "https://www.paris.fr/pages/faq-demenagements-4404" },
      },
      {
        titre: "S'installer à Lyon",
        textes: [
          "Les anciens ateliers de la Croix-Rousse offrent de beaux volumes, mais aussi des rues en pente et des mezzanines. Dans le Vieux-Lyon, le camion doit parfois s'arrêter plus loin et les meubles finissent le trajet à pied.",
          "À la Part-Dieu, à Gerland ou à Confluence, l'accès est souvent plus simple. La place du camion reste à réserver.",
        ],
        faits: [
          ["Tarif affiché", "69 € pour un ou deux jours"],
          ["Longueur réservée", "20 mètres"],
          ["Panneaux", "Posés par la Ville"],
          ["Le jour même", "Copie de l'arrêté derrière le pare-brise"],
        ],
        source: { label: "Ville de Lyon, relevé en décembre 2026", url: "https://www.lyon.fr/demarche/stationnement/reserver-un-emplacement-pour-le-stationnement-temporaire-de-vehicules" },
      },
    ],
    duree: {
      titre: "Un jour ou deux ?",
      textes: [
        "En voiture, comptez environ cinq heures sans trafic. Un camion roule moins vite. Au-dessus de 3,5 tonnes, son conducteur doit aussi s'arrêter 45 minutes après 4 h 30 de conduite, et ne pas dépasser en principe 9 heures de conduite par jour.",
        "Un studio aux accès faciles peut être livré le soir même. Pour un appartement familial, deux jours évitent de décharger dans la fatigue, à la nuit tombée.",
      ],
      source: { label: "Ministère de la Transition écologique, temps de conduite", url: "https://www.ecologie.gouv.fr/politiques-publiques/temps-travail-conducteurs-routiers-transport-marchandises" },
    },
    soin: {
      titre: "Livres, œuvres et instruments",
      intro: "Une bibliothèque, un tableau ou un piano ne se transportent pas comme un meuble ordinaire. Signalez-les pendant la visio : l'emballage et le temps nécessaires seront prévus dans le devis.",
      points: [
        { titre: "Les livres", texte: "Rangez-les debout ou à plat, dans de petits cartons. Un grand carton de livres devient impossible à porter et finit par céder." },
        { titre: "Les œuvres et les objets de valeur", texte: "Photographiez chaque pièce et déclarez sa valeur à part avant de signer. Gardez les factures et les certificats avec vous." },
        { titre: "Le piano", texte: "Droit ou à queue, il demande une étude des deux escaliers. Notez sa marque, son modèle et l'étage." },
      ],
    },
    faq: [
      { q: "Peut-on charger à Paris et livrer à Lyon le même jour ?", r: "Pour un petit volume et des accès faciles, c'est envisageable. Pour un appartement familial, mieux vaut compter deux jours." },
      { q: "Combien coûte un déménagement de Paris à Lyon ?", r: "Le prix dépend du volume, des étages, de l'accès au camion, de la date et de la formule d'emballage. Il est fixé dans un devis gratuit, après la visio." },
      { q: "Quelle place réserver en premier ?", r: "Celle de Paris. La Ville demande au moins quinze jours, contre une semaine à Lyon." },
      { q: "Le groupage convient-il à ce trajet ?", r: "Oui, si vous avez peu de meubles et des dates souples. Votre volume partage alors le camion avec d'autres clients, et la livraison se fait sur une période plutôt qu'à une date précise." },
      { q: "Faut-il être présent aux deux adresses ?", r: "Oui, vous ou une personne de confiance. Il faut montrer les accès au départ, puis vérifier les meubles à l'arrivée et noter tout dégât sur le bon de livraison." },
    ],
  },
};
