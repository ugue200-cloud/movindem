// Dossiers complets des trajets. Un trajet sans dossier garde la présentation simple.
// Tarifs et délais : sites officiels des villes, relevés en décembre 2026. Ne rien ajouter sans source.
export type Dossier = {
  misAJour: string;
  /** Délais de stationnement, si la fiche de la ville ne les donne pas encore. */
  delais?: [depart: string, arrivee: string];
  intro: string[];
  /** Trajets vers le Sud : fond sable et soleil derrière la photo. */
  soleil?: true;
  photo: { nom: string; alt: string; largeur: number; hauteur: number };
  etapes: { quand: string; titre: string; texte: string }[];
  villes: { titre: string; textes: string[]; faits: [libelle: string, valeur: string][]; source: { label: string; url: string } }[];
  duree: { titre: string; textes: string[]; source: { label: string; url: string } };
  soin: { titre: string; intro: string; points: { titre: string; texte: string }[] };
  liens: [label: string, href: string][];
  faq: { q: string; r: string }[];
};

export const DOSSIERS: Record<string, Dossier> = {
  "paris-lyon": {
    misAJour: "2026-12-30",
    intro: [
      "Entre Paris et Lyon, la route n'est pas la partie la plus délicate. Tout se joue aux deux portes : un escalier haussmannien au départ, une rue en pente ou une cour étroite à l'arrivée.",
      "Nous étudions les deux adresses avec vous, en visio, avant de fixer un prix.",
    ],
    photo: { nom: "couple-cartons-movindem", alt: "Un couple souriant, assis devant un mur de cartons MOVINDEM dans un appartement vide", largeur: 1400, hauteur: 934 },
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
    liens: [["Transport de piano", "/pianos"], ["Emballage et formules", "/services/emballage"]],
    faq: [
      { q: "Peut-on charger à Paris et livrer à Lyon le même jour ?", r: "Pour un petit volume et des accès faciles, c'est envisageable. Pour un appartement familial, mieux vaut compter deux jours." },
      { q: "Combien coûte un déménagement de Paris à Lyon ?", r: "Le prix dépend du volume, des étages, de l'accès au camion, de la date et de la formule d'emballage. Il est fixé dans un devis gratuit, après la visio." },
      { q: "Quelle place réserver en premier ?", r: "Celle de Paris. La Ville demande au moins quinze jours, contre une semaine à Lyon." },
      { q: "Le groupage convient-il à ce trajet ?", r: "Oui, si vous avez peu de meubles et des dates souples. Votre volume partage alors le camion avec d'autres clients, et la livraison se fait sur une période plutôt qu'à une date précise." },
      { q: "Faut-il être présent aux deux adresses ?", r: "Oui, vous ou une personne de confiance. Il faut montrer les accès au départ, puis vérifier les meubles à l'arrivée et noter tout dégât sur le bon de livraison." },
    ],
  },
  "paris-marseille": {
    misAJour: "2026-12-30",
    delais: ["15 jours avant", "15 jours avant"],
    intro: [
      "La lumière du Sud et la mer toute proche font rêver en vacances. Vous, vous allez y vivre.",
      "Il reste 775 km à organiser. Le camion charge à Paris et livre au plus tôt le lendemain. Avant de fixer un prix, nous regardons les deux adresses avec vous, en visio.",
    ],
    soleil: true,
    photo: { nom: "pause-cartons-movindem", alt: "Un couple souriant fait une pause et regarde un téléphone, entouré de cartons MOVINDEM", largeur: 1400, hauteur: 933 },
    etapes: [
      { quand: "Six semaines avant", titre: "La visite en visio", texte: "Vous montrez le logement de départ, puis l'accès à Marseille : pente, largeur de la rue, escalier, distance jusqu'à la porte." },
      { quand: "Quinze jours avant, au minimum", titre: "Les deux demandes de stationnement", texte: "Paris et Marseille demandent le même délai. Ce sont deux villes, donc deux dossiers à envoyer en ligne." },
      { quand: "La veille de chaque intervention", titre: "La place réservée", texte: "À Marseille, l'autorisation et les panneaux doivent être en place au moins 24 heures avant. Leur pose revient au demandeur." },
      { quand: "Premier jour", titre: "Le chargement à Paris", texte: "Protection de l'immeuble, démontage, dernières pièces à emballer. Le camion prend ensuite l'A6, puis l'A7." },
      { quand: "Deuxième jour, au plus tôt", titre: "La livraison à Marseille", texte: "Les meubles sont montés et remis en place. Vous vérifiez leur état avant de signer le bon de livraison." },
    ],
    villes: [
      {
        titre: "Partir de Paris",
        textes: [
          "Pour un long trajet, un chargement qui prend du retard décale toute la suite. L'ascenseur, la cour et la distance jusqu'au camion doivent donc être connus avant le jour du départ.",
          "Préparez la veille un sac à garder avec vous : papiers, clés, médicaments, chargeurs et vêtements pour deux jours.",
        ],
        faits: [
          ["Horaires autorisés", "De 7 h à 20 h"],
          ["Poids lourd, hors bande payante", "50 € la demi-journée, 90 € la journée"],
          ["Sans autorisation", "Bande payante seulement, 6 heures au plus"],
          ["Monte-meuble", "Interdit sans autorisation"],
        ],
        source: { label: "Ville de Paris, page mise à jour le 3 décembre 2026", url: "https://www.paris.fr/pages/faq-demenagements-4404" },
      },
      {
        titre: "Arriver à Marseille",
        textes: [
          "Marseille est une ville de collines : la pente et la largeur de la rue comptent autant que l'étage. Au Panier, à la Plaine ou à Notre-Dame-du-Mont, le camion ne peut pas toujours s'arrêter devant la porte. Les immeubles « trois fenêtres » ont souvent un escalier étroit, sans ascenseur.",
          "Dans les quartiers sud, ce sont les portails et les barrières de résidence qu'il faut mesurer. Si votre rue est piétonne, la démarche est différente.",
        ],
        faits: [
          ["Autorisation de la Ville", "Gratuite"],
          ["Panneaux et affichage", "À la charge du demandeur"],
          ["Monte-meuble", "Autorisation préalable obligatoire"],
          ["Rue avec tramway", "Pas de monte-meuble, sauf accord particulier"],
        ],
        source: { label: "Ville de Marseille, relevé en décembre 2026", url: "https://formulaires.mes-demarches.marseille.fr/autorisation-sur-la-voie-publique/demenagement/" },
      },
    ],
    duree: {
      titre: "Pourquoi deux jours au moins",
      textes: [
        "En voiture, le trajet prend environ huit heures sans trafic. Au-dessus de 3,5 tonnes, le conducteur du camion s'arrête 45 minutes après 4 h 30 de conduite et ne dépasse pas, en principe, 9 heures de conduite par jour. La route remplit donc une journée à elle seule.",
        "Prévoyez où dormir entre les deux adresses. En été, l'A7 est très chargée le week-end : une date en milieu de semaine rend l'heure d'arrivée plus sûre.",
      ],
      source: { label: "Ministère de la Transition écologique, temps de conduite", url: "https://www.ecologie.gouv.fr/politiques-publiques/temps-travail-conducteurs-routiers-transport-marchandises" },
    },
    soin: {
      titre: "Ce que la route et la chaleur abîment",
      intro: "Vos affaires passent une nuit dans le camion, parfois en plein été. Certaines demandent plus d'attention que sur un court trajet.",
      points: [
        { titre: "Les plantes et les bougies", texte: "Une plante supporte mal un camion fermé en été, et une bougie peut fondre. Emportez-les avec vous si vous le pouvez." },
        { titre: "Les appareils électroniques", texte: "Éteignez-les et emballez-les la veille. À l'arrivée, laissez-les revenir à la température de la pièce avant de les brancher." },
        { titre: "Le réfrigérateur", texte: "Videz-le et dégivrez-le avant le départ. Il doit être sec, sinon l'humidité reste enfermée pendant tout le voyage." },
      ],
    },
    liens: [["Emballage et formules", "/services/emballage"], ["Transport de piano", "/pianos"]],
    faq: [
      { q: "Combien de temps dure un déménagement de Paris à Marseille ?", r: "Deux jours au moins : le chargement le premier, la livraison au plus tôt le deuxième. Un grand volume ou des accès difficiles peuvent demander un jour de plus." },
      { q: "Combien coûte un déménagement de Paris à Marseille ?", r: "Le prix dépend du volume, des étages, de l'accès aux deux adresses, de la date et de la formule d'emballage. Il est fixé dans un devis gratuit, après la visio." },
      { q: "Le stationnement du camion est-il payant à Marseille ?", r: "La Ville délivre ses autorisations gratuitement. La pose des panneaux et l'affichage restent à la charge du demandeur." },
      { q: "Quelle période éviter pour ce trajet ?", r: "Les week-ends de juillet et d'août, quand la vallée du Rhône est saturée. Les fins de mois sont aussi plus demandées." },
      { q: "Peut-on livrer dans une rue piétonne de Marseille ?", r: "Oui, avec une demande d'accès à part. La Ville étudie aussi le poids du véhicule, car certaines rues piétonnes ne supportent pas un camion lourd." },
    ],
  },
};
