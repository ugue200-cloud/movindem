// Dossiers complets des trajets. Un trajet sans dossier garde la présentation simple.
// Tarifs et délais : sites officiels des villes, relevés en décembre 2026. Ne rien ajouter sans source.
export type Dossier = {
  misAJour: string;
  intro: string[];
  /** Touche de couleur et décor derrière la photo. Sans ambiance, la page reste blanche. */
  ambiance?: "soleil" | "plage" | "briques" | "port" | "pignons" | "cathedrale" | "promenade" | "collines" | "peniche";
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
      "Entre Paris et Lyon, la route n'est pas la partie la plus délicate. Tout se joue aux deux portes : un escalier haussmannien au départ, une rue en pente ou une cour étroite à l'arrivée.",
      "Nous étudions les deux adresses avec vous, en visio, avant de fixer un prix.",
    ],
    photo: { nom: "couple-cartons-movindem", alt: "Un couple souriant, assis devant un mur de cartons MOVINDEM dans un appartement vide", largeur: 1400, hauteur: 934 },
    etapes: [
      { quand: "Six semaines avant", titre: "La visite en visio", texte: "Vous montrez les pièces, l'escalier, l'ascenseur et la rue. Le volume et les accès sont notés, puis le devis est établi." },
      { quand: "Quinze jours avant, au minimum", titre: "La place à Paris", texte: "La demande se fait en ligne auprès de la Ville. C'est le délai le plus long du trajet : il commande tout le calendrier." },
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
          ["Horaires autorisés", "De 7 h à 20 h"],
          ["Véhicule léger, hors bande payante", "25 € la demi-journée, 40 € la journée"],
          ["Poids lourd, hors bande payante", "50 € la demi-journée, 90 € la journée"],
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
          ["Tarif affiché", "69 € pour un ou deux jours"],
          ["Longueur réservée", "20 mètres"],
          ["Panneaux", "Posés par la Ville"],
          ["Le jour même", "Copie de l'arrêté derrière le pare-brise"],
        ],
        source: { label: "Ville de Lyon, relevé en décembre 2026", url: "https://www.lyon.fr/demarche/stationnement/reserver-un-emplacement-pour-le-stationnement-temporaire-de-vehicules" },
      },
    ],
    duree: {
      titre: "Un jour ou deux ?",
      textes: [
        "En voiture, comptez environ cinq heures sans trafic. Un camion roule moins vite. Au-dessus de 3,5 tonnes, son conducteur doit aussi s'arrêter 45 minutes après 4 h 30 de conduite, et ne pas dépasser en principe 9 heures de conduite par jour.",
        "Un studio aux accès faciles peut être livré le soir même. Pour un appartement familial, deux jours évitent de décharger dans la fatigue, à la nuit tombée.",
      ],
      source: { label: "Ministère de la Transition écologique, temps de conduite", url: "https://www.ecologie.gouv.fr/politiques-publiques/temps-travail-conducteurs-routiers-transport-marchandises" },
    },
    soin: {
      titre: "Livres, œuvres et instruments",
      intro: "Une bibliothèque, un tableau ou un piano ne se transportent pas comme un meuble ordinaire. Signalez-les pendant la visio : l'emballage et le temps nécessaires seront prévus dans le devis.",
      points: [
        { titre: "Les livres", texte: "Rangez-les debout ou à plat, dans de petits cartons. Un grand carton de livres devient impossible à porter et finit par céder." },
        { titre: "Les œuvres et les objets de valeur", texte: "Photographiez chaque pièce et déclarez sa valeur à part avant de signer. Gardez les factures et les certificats avec vous." },
        { titre: "Le piano", texte: "Droit ou à queue, il demande une étude des deux escaliers. Notez sa marque, son modèle et l'étage." },
      ],
    },
    liens: [["Transport de piano", "/pianos"], ["Emballage et formules", "/services/emballage"]],
    faq: [
      { q: "Peut-on charger à Paris et livrer à Lyon le même jour ?", r: "Pour un petit volume et des accès faciles, c'est envisageable. Pour un appartement familial, mieux vaut compter deux jours." },
      { q: "Combien coûte un déménagement de Paris à Lyon ?", r: "Le prix dépend du volume, des étages, de l'accès au camion, de la date et de la formule d'emballage. Il est fixé dans un devis gratuit, après la visio." },
      { q: "Quelle place réserver en premier ?", r: "Celle de Paris. La Ville demande au moins quinze jours, contre une semaine à Lyon." },
      { q: "Le groupage convient-il à ce trajet ?", r: "Oui, si vous avez peu de meubles et des dates souples. Votre volume partage alors le camion avec d'autres clients, et la livraison se fait sur une période plutôt qu'à une date précise." },
      { q: "Faut-il être présent aux deux adresses ?", r: "Oui, vous ou une personne de confiance. Il faut montrer les accès au départ, puis vérifier les meubles à l'arrivée et noter tout dégât sur le bon de livraison." },
    ],
  },
  "paris-marseille": {
    misAJour: "2026-12-30",
    intro: [
      "La lumière du Sud et la mer toute proche font rêver en vacances. Vous, vous allez y vivre.",
      "Il reste 775 km à organiser. Le camion charge à Paris et livre au plus tôt le lendemain. Avant de fixer un prix, nous regardons les deux adresses avec vous, en visio.",
    ],
    ambiance: "soleil",
    photo: { nom: "pause-cartons-movindem", alt: "Un couple souriant fait une pause et regarde un téléphone, entouré de cartons MOVINDEM", largeur: 1400, hauteur: 933 },
    etapes: [
      { quand: "Six semaines avant", titre: "La visite en visio", texte: "Vous montrez le logement de départ, puis l'accès à Marseille : pente, largeur de la rue, escalier, distance jusqu'à la porte." },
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
          "Préparez la veille un sac à garder avec vous : papiers, clés, médicaments, chargeurs et vêtements pour deux jours.",
        ],
        faits: [
          ["Horaires autorisés", "De 7 h à 20 h"],
          ["Poids lourd, hors bande payante", "50 € la demi-journée, 90 € la journée"],
          ["Sans autorisation", "Bande payante seulement, 6 heures au plus"],
          ["Monte-meuble", "Interdit sans autorisation"],
        ],
        source: { label: "Ville de Paris, page mise à jour le 3 décembre 2026", url: "https://www.paris.fr/pages/faq-demenagements-4404" },
      },
      {
        titre: "Arriver à Marseille",
        textes: [
          "Marseille est une ville de collines : la pente et la largeur de la rue comptent autant que l'étage. Au Panier, à la Plaine ou à Notre-Dame-du-Mont, le camion ne peut pas toujours s'arrêter devant la porte. Les immeubles « trois fenêtres » ont souvent un escalier étroit, sans ascenseur.",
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
        "En voiture, le trajet prend environ huit heures sans trafic. Au-dessus de 3,5 tonnes, le conducteur du camion s'arrête 45 minutes après 4 h 30 de conduite et ne dépasse pas, en principe, 9 heures de conduite par jour. La route remplit donc une journée à elle seule.",
        "Prévoyez où dormir entre les deux adresses. En été, l'A7 est très chargée le week-end : une date en milieu de semaine rend l'heure d'arrivée plus sûre.",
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
      { q: "Combien de temps dure un déménagement de Paris à Marseille ?", r: "Deux jours au moins : le chargement le premier, la livraison au plus tôt le deuxième. Un grand volume ou des accès difficiles peuvent demander un jour de plus." },
      { q: "Combien coûte un déménagement de Paris à Marseille ?", r: "Le prix dépend du volume, des étages, de l'accès aux deux adresses, de la date et de la formule d'emballage. Il est fixé dans un devis gratuit, après la visio." },
      { q: "Le stationnement du camion est-il payant à Marseille ?", r: "La Ville délivre ses autorisations gratuitement. La pose des panneaux et l'affichage restent à la charge du demandeur." },
      { q: "Quelle période éviter pour ce trajet ?", r: "Les week-ends de juillet et d'août, quand la vallée du Rhône est saturée. Les fins de mois sont aussi plus demandées." },
      { q: "Peut-on livrer dans une rue piétonne de Marseille ?", r: "Oui, avec une demande d'accès à part. La Ville étudie aussi le poids du véhicule, car certaines rues piétonnes ne supportent pas un camion lourd." },
    ],
  },
  "paris-bordeaux": {
    misAJour: "2026-12-30",
    ambiance: "plage",
    intro: [
      "La pierre blonde, les quais, l'océan tout près : Bordeaux donne envie de poser ses cartons. L'A10 y mène presque tout droit.",
      "Reste à choisir le bon camion et à préparer la bonne rue. Nous regardons les deux adresses avec vous, en visio, avant de fixer un prix.",
    ],
    photo: { nom: "deux-demenageurs-movindem", alt: "Deux déménageurs portent des cartons MOVINDEM dans une pièce lumineuse aux fenêtres arrondies", largeur: 1247, hauteur: 832 },
    etapes: [
      { quand: "Six semaines avant", titre: "La visite en visio", texte: "Vous montrez vos meubles et vos deux accès. C'est aussi le moment de choisir entre un camion pour vous seul et un transport partagé." },
      { quand: "Quinze jours avant, au minimum", titre: "La place à Paris", texte: "La demande se fait en ligne auprès de la Ville. Le camion peut ensuite charger entre 7 h et 20 h." },
      { quand: "Onze jours avant, au minimum", titre: "La place à Bordeaux", texte: "La demande est gratuite. Précisez si la rue est piétonne ou longée par le tramway : la démarche change." },
      { quand: "Jour du départ", titre: "Le chargement", texte: "Protection des parties communes, démontage, derniers cartons, puis l'A10 par Orléans, Tours et Poitiers." },
      { quand: "Lendemain, le plus souvent", titre: "La livraison", texte: "Avec un camion dédié, la date est fixée avec vous. En groupage, elle se situe dans une période convenue d'avance." },
    ],
    villes: [
      {
        titre: "Dire au revoir à Paris",
        textes: [
          "Un départ vers l'Atlantique est une bonne occasion de trier. La cave, le balcon et le haut des placards prennent plus de place qu'on ne le croit, et chaque mètre cube compte dans le devis.",
          "Signalez aussi ce qui ne passe pas par l'escalier. Un monte-meuble se prévoit en même temps que la place du camion.",
        ],
        faits: [
          ["Horaires autorisés", "De 7 h à 20 h"],
          ["Véhicule léger, hors bande payante", "25 € la demi-journée, 40 € la journée"],
          ["Poids lourd, hors bande payante", "50 € la demi-journée, 90 € la journée"],
          ["Monte-meuble", "Interdit sans autorisation"],
        ],
        source: { label: "Ville de Paris, page mise à jour le 3 décembre 2026", url: "https://www.paris.fr/pages/faq-demenagements-4404" },
      },
      {
        titre: "Poser ses cartons à Bordeaux",
        textes: [
          "Dans le centre, les immeubles en pierre ont de beaux escaliers, mais rarement de grands ascenseurs. Dans une échoppe, tout se passe de plain-pied : c'est le couloir qu'il faut mesurer.",
          "En secteur piéton, il faut une carte d'accès, à retirer à la Cité municipale. Si le tramway passe dans votre rue, le réseau TBM doit aussi être prévenu.",
        ],
        faits: [
          ["Demande de stationnement", "Gratuite"],
          ["Rue payante", "Le stationnement reste dû"],
          ["Panneaux", "Installés 24 à 48 heures avant"],
          ["Secteur piéton", "Carte d'accès obligatoire"],
        ],
        source: { label: "Ville de Bordeaux, relevé en décembre 2026", url: "https://www.bordeaux.fr/le-stationnement-pour-un-demenagement-a-bordeaux" },
      },
    ],
    duree: {
      titre: "Camion dédié ou transport partagé ?",
      textes: [
        "Paris – Bordeaux se prête bien au groupage : vos meubles voyagent avec ceux d'autres clients, et vous ne payez que votre part du camion. C'est intéressant pour un studio ou quelques meubles, si vos dates sont souples.",
        "Pour un logement entier ou une remise de clés à date fixe, choisissez un camion dédié. En voiture, la route prend environ six heures sans trafic. Un poids lourd met plus longtemps, avec une pause de 45 minutes après 4 h 30 de conduite.",
      ],
      source: { label: "Ministère de la Transition écologique, temps de conduite", url: "https://www.ecologie.gouv.fr/politiques-publiques/temps-travail-conducteurs-routiers-transport-marchandises" },
    },
    soin: {
      titre: "Vélos, jardin et bonnes bouteilles",
      intro: "Une nouvelle vie près de l'océan amène souvent un jardin, des vélos ou des planches. Dites-le pendant la visio : ces objets prennent plus de place qu'un carton.",
      points: [
        { titre: "Les vélos et les planches", texte: "Dégonflez un peu les pneus et tournez le guidon. Une planche voyage dans sa housse, à plat, sans rien posé dessus." },
        { titre: "Le mobilier de jardin", texte: "Nettoyez-le et démontez-le avant le départ. Videz les pots trop lourds, ou transportez-les à part." },
        { titre: "La cave à vin", texte: "Comptez les bouteilles et signalez celles qui ont de la valeur. Le vin craint la chaleur et les secousses : évitez les jours de forte chaleur." },
      ],
    },
    liens: [["Emballage et formules", "/services/emballage"], ["Transport de piano", "/pianos"]],
    faq: [
      { q: "Le groupage est-il intéressant entre Paris et Bordeaux ?", r: "Oui, si vous avez peu de meubles et des dates souples. Votre volume partage alors le camion avec d'autres clients." },
      { q: "Combien coûte un déménagement de Paris à Bordeaux ?", r: "Le prix dépend du volume, des étages, de l'accès aux deux adresses, de la date et du choix entre camion dédié et groupage. Il est fixé dans un devis gratuit, après la visio." },
      { q: "La place du camion est-elle payante à Bordeaux ?", r: "La demande est gratuite. Si la rue est payante, il faut tout de même régler le stationnement pendant l'opération." },
      { q: "Peut-on livrer dans le secteur piéton de Bordeaux ?", r: "Oui. Il faut le signaler dans la demande, puis retirer une carte d'accès à la Cité municipale." },
      { q: "Quand faut-il réserver ?", r: "Dès que votre date est connue, surtout pour l'été et les fins de mois. Gardez au moins quinze jours pour la demande à Paris et onze pour celle de Bordeaux." },
    ],
  },
  "paris-toulouse": {
    misAJour: "2026-12-30",
    ambiance: "briques",
    intro: [
      "La brique rose, la Garonne, le Pont-Neuf au soleil couchant : Toulouse a sa lumière à elle. Vos meubles, eux, ont 680 km à faire.",
      "Le point à régler en premier est la longueur du camion : plus de 9 mètres, il n'entre pas dans le centre. Nous regardons les deux adresses avec vous, en visio.",
    ],
    photo: { nom: "equipe-cartons-movindem", alt: "Deux déménageurs portent des cartons MOVINDEM dans une pièce au parquet clair", largeur: 1140, hauteur: 761 },
    etapes: [
      { quand: "Six semaines avant", titre: "La visite en visio", texte: "Vous montrez le logement et l'adresse d'arrivée. Si elle est à l'intérieur des boulevards, le véhicule est choisi en conséquence dès Paris." },
      { quand: "Quinze jours avant, au minimum", titre: "La place à Paris", texte: "La demande se fait en ligne auprès de la Ville. C'est le délai le plus long des deux." },
      { quand: "Cinq à dix jours ouvrés avant", titre: "La place à Toulouse", texte: "Comptez cinq jours ouvrés pour une place de stationnement, et jusqu'à dix si la circulation est gênée." },
      { quand: "Premier jour", titre: "Le chargement", texte: "Protection des parties communes, démontage, derniers cartons. La route passe ensuite par Orléans, Limoges et Cahors." },
      { quand: "Deuxième jour", titre: "La livraison", texte: "L'arrêté est placé derrière le pare-brise. Les meubles sont remontés, puis vous vérifiez tout avant de signer." },
    ],
    villes: [
      {
        titre: "Quitter Paris",
        textes: [
          "Le camion choisi pour Toulouse doit aussi convenir à votre rue parisienne. Un véhicule plus court se gare plus facilement, mais il contient moins : le volume doit être compté avec soin.",
          "Listez ce qui se démonte : lit, armoire, bibliothèque, table. C'est souvent là que l'on gagne la place qui manque.",
        ],
        faits: [
          ["Horaires autorisés", "De 7 h à 20 h"],
          ["Véhicule léger, hors bande payante", "25 € la demi-journée, 40 € la journée"],
          ["Poids lourd, hors bande payante", "50 € la demi-journée, 90 € la journée"],
          ["Monte-meuble", "Interdit sans autorisation"],
        ],
        source: { label: "Ville de Paris, page mise à jour le 3 décembre 2026", url: "https://www.paris.fr/pages/faq-demenagements-4404" },
      },
      {
        titre: "Emménager à Toulouse",
        textes: [
          "Dans le centre, les rues de brique sont étroites et la place est rare. Dans les faubourgs, les maisons toulousaines donnent directement sur la rue : la livraison est rapide si la place devant la porte est réservée.",
          "Les panneaux sont à la charge du demandeur. Leur pose doit être déclarée à la police municipale, avec des photos. Sinon, la fourrière n'enlève pas les voitures gênantes.",
        ],
        faits: [
          ["Centre, dans les boulevards", "Véhicules de 9 mètres au plus"],
          ["Place en zone payante", "5 € par place et par jour"],
          ["Panneaux", "Posés 24 heures avant, au minimum"],
          ["Rue barrée", "De 9 h à 16 h, sauf exception"],
        ],
        source: { label: "Toulouse Métropole, page mise à jour le 9 décembre 2026", url: "https://metropole.toulouse.fr/demarches/demenagement-demander-un-arrete-de-circulation-ou-stationnement" },
      },
    ],
    duree: {
      titre: "Une journée de route entre les deux",
      textes: [
        "En voiture, comptez environ sept heures sans trafic. Un camion met plus longtemps. Au-dessus de 3,5 tonnes, son conducteur s'arrête 45 minutes après 4 h 30 de conduite et ne dépasse pas, en principe, 9 heures de conduite par jour.",
        "Le chargement et la livraison se font donc sur deux jours. Si votre nouvelle rue doit être fermée, l'arrivée se cale sur le créneau de 9 h à 16 h imposé par la Ville.",
      ],
      source: { label: "Ministère de la Transition écologique, temps de conduite", url: "https://www.ecologie.gouv.fr/politiques-publiques/temps-travail-conducteurs-routiers-transport-marchandises" },
    },
    soin: {
      titre: "Un grand logement, un camion de 9 mètres",
      intro: "Pour une adresse dans le centre de Toulouse, chaque mètre cube compte. Trois habitudes évitent une mauvaise surprise le jour du départ.",
      points: [
        { titre: "Mesurer les grands meubles", texte: "Notez la longueur du canapé, de la bibliothèque et du plus grand miroir. Ce sont eux qui décident du rangement dans le camion." },
        { titre: "Démonter avant le jour du départ", texte: "Mettez les vis de chaque meuble dans un sachet à son nom, fixé au meuble. Le remontage ira beaucoup plus vite." },
        { titre: "Vider la cave et le balcon", texte: "Ce sont les oublis les plus fréquents. Montrez-les pendant la visio, même si vous pensez ne rien garder." },
      ],
    },
    liens: [["Emballage et formules", "/services/emballage"], ["Transport de piano", "/pianos"]],
    faq: [
      { q: "Quelle taille de camion peut entrer dans le centre de Toulouse ?", r: "À l'intérieur des boulevards, l'accès est interdit aux véhicules de plus de 9 mètres. Le camion doit donc être choisi avant le départ de Paris." },
      { q: "Que faire si le volume ne tient pas dans un camion de 9 mètres ?", r: "On peut prévoir deux véhicules, ou transférer les meubles dans un petit camion à l'arrivée. La solution est choisie avant le devis." },
      { q: "Combien coûte un déménagement de Paris à Toulouse ?", r: "Le prix dépend du volume, des étages, de l'accès aux deux adresses, de la date et de la taille du véhicule. Il est fixé dans un devis gratuit, après la visio." },
      { q: "Combien coûte la place du camion à Toulouse ?", r: "En zone payante, la Ville facture 5 € par place et par jour, hors dimanches et jours fériés. La location des panneaux est en plus." },
      { q: "Peut-on charger et livrer le même jour ?", r: "Ce n'est pas réaliste sur 680 km. Prévoyez deux jours, et une nuit sur place ou chez des proches." },
    ],
  },
  "paris-nantes": {
    misAJour: "2026-12-30",
    ambiance: "port",
    intro: [
      "La Loire, les anciens chantiers navals, l'océan à portée de week-end : Nantes a gardé son âme de port. Et Paris n'est qu'à 380 km.",
      "La route est courte, mais les démarches demandent de l'avance : deux semaines dans chaque ville. Nous regardons les deux adresses avec vous, en visio, avant de fixer un prix.",
    ],
    photo: { nom: "dans-les-cartons-movindem", alt: "Une personne plonge la tête dans un grand carton, au milieu de piles de cartons MOVINDEM", largeur: 832, hauteur: 1247 },
    etapes: [
      { quand: "Six semaines avant", titre: "La visite en visio", texte: "Vous montrez les pièces, les étages et la rue. Le volume dit tout de suite si une livraison le soir même peut s'étudier." },
      { quand: "Trois semaines avant", titre: "La date définitive", texte: "Fixez-la maintenant. Paris demande quinze jours et Nantes quatorze, sans délai raccourci possible." },
      { quand: "Deux jours avant", titre: "Les panneaux à Nantes", texte: "Ils sont en place au moins 48 heures avant, sans compter le dimanche ni les jours fériés. L'attestation de pose part ensuite à la police municipale." },
      { quand: "Jour du départ", titre: "Le chargement", texte: "Protection de l'immeuble, démontage, derniers cartons, puis l'A10 et l'A11." },
      { quand: "Le soir même ou le lendemain", titre: "La livraison", texte: "Cela dépend du volume et des accès. L'autorisation reste visible derrière le pare-brise pendant toute l'opération." },
    ],
    villes: [
      {
        titre: "Boucler Paris",
        textes: [
          "Pour livrer le soir même, tout se joue le matin. Les cartons doivent être fermés, l'ascenseur réservé et la place du camion libre dès l'ouverture du créneau.",
          "Gardez les clés, les papiers et le nécessaire pour une nuit avec vous. Si la livraison glisse au lendemain, vous serez tranquille.",
        ],
        faits: [
          ["Horaires autorisés", "De 7 h à 20 h"],
          ["Véhicule léger, hors bande payante", "25 € la demi-journée, 40 € la journée"],
          ["Poids lourd, hors bande payante", "50 € la demi-journée, 90 € la journée"],
          ["Monte-meuble", "Interdit sans autorisation"],
        ],
        source: { label: "Ville de Paris, page mise à jour le 3 décembre 2026", url: "https://www.paris.fr/pages/faq-demenagements-4404" },
      },
      {
        titre: "Jeter l'ancre à Nantes",
        textes: [
          "Les immeubles anciens du centre et de l'île Feydeau, les maisons de Chantenay et les résidences de l'île de Nantes n'ont pas les mêmes accès. Un tour en visio évite les mauvaises surprises.",
          "Dans une rue piétonne, les panneaux ne sont pas nécessaires. Le chauffeur appelle l'agent à la borne d'entrée et donne le numéro de l'autorisation.",
        ],
        faits: [
          ["Délai de la demande", "14 jours, au minimum"],
          ["Prix de la place", "Selon la rue, la surface et la durée"],
          ["Panneaux", "Posés 48 heures avant, au minimum"],
          ["Plaque du camion", "À enregistrer le jour même"],
        ],
        source: { label: "Nantes Métropole, page mise à jour le 20 août 2026", url: "https://metropole.nantes.fr/stationnement-demenagement" },
      },
    ],
    duree: {
      titre: "Livré le soir même ?",
      textes: [
        "C'est l'un des trajets longue distance les plus courts : environ quatre heures en voiture sans trafic. Pour un studio chargé tôt le matin, avec des accès faciles aux deux adresses, une livraison le soir même peut s'étudier.",
        "Pour un logement familial, deux jours restent plus sûrs. Un poids lourd roule moins vite, et son conducteur doit s'arrêter 45 minutes après 4 h 30 de conduite.",
      ],
      source: { label: "Ministère de la Transition écologique, temps de conduite", url: "https://www.ecologie.gouv.fr/politiques-publiques/temps-travail-conducteurs-routiers-transport-marchandises" },
    },
    soin: {
      titre: "Des cartons bien remplis",
      intro: "Un bon carton se ferme à plat, se porte sans effort et se retrouve facilement. C'est ce qui fait gagner le plus de temps le jour du départ.",
      points: [
        { titre: "Lourd en bas, léger en haut", texte: "Les livres et la vaisselle vont dans de petits cartons. Les grands sont pour le linge, les coussins et les abat-jour." },
        { titre: "Aucun vide", texte: "Comblez les espaces avec du papier ou des serviettes. Un carton à moitié vide s'écrase sous les autres." },
        { titre: "La pièce écrite sur le côté", texte: "Notez la pièce d'arrivée sur deux côtés, pas sur le dessus. On doit pouvoir la lire quand les cartons sont empilés." },
      ],
    },
    liens: [["Emballage et formules", "/services/emballage"], ["Trier avant de déménager", "/conseils/trier-avant-de-demenager"]],
    faq: [
      { q: "Peut-on charger à Paris et livrer à Nantes le même jour ?", r: "Pour un petit volume, un départ tôt et des accès faciles, cela peut s'étudier. Pour un logement familial, prévoyez deux jours." },
      { q: "Combien coûte un déménagement de Paris à Nantes ?", r: "Le prix dépend du volume, des étages, de l'accès aux deux adresses, de la date et de la formule d'emballage. Il est fixé dans un devis gratuit, après la visio." },
      { q: "Peut-on réserver une place à Nantes en moins de deux semaines ?", r: "Non, la métropole indique que le délai de 14 jours ne peut pas être raccourci. Une cour ou un parking privé peut alors dépanner." },
      { q: "Que faire si je déménage un lundi ?", r: "Le dimanche ne compte pas dans les 48 heures : les panneaux doivent être posés dès le vendredi." },
      { q: "Comment entrer dans une rue piétonne à Nantes ?", r: "Avec l'autorisation. À la borne, le chauffeur appelle l'agent et donne le numéro inscrit en haut du document." },
    ],
  },
  "paris-lille": {
    misAJour: "2026-12-30",
    ambiance: "pignons",
    intro: [
      "Des façades flamandes, des rues pavées et une vie étudiante qui ne dort jamais : Lille est une ville chaleureuse. Elle n'est qu'à 220 km de Paris, par l'A1.",
      "La route est si courte que tout peut souvent se faire en une journée. À une condition : que les meubles passent dans l'escalier. Nous le vérifions avec vous, en visio.",
    ],
    photo: { nom: "couple-emballage-movindem", alt: "Un couple prépare ses cartons et ses plantes dans un appartement vide, sous le logo MOVINDEM", largeur: 1240, hauteur: 827 },
    etapes: [
      { quand: "Un mois avant", titre: "La visite en visio", texte: "Vous montrez vos meubles et, si possible, l'escalier de Lille. Sa largeur et son virage décident de ce qui sera démonté." },
      { quand: "Quinze jours avant, au minimum", titre: "Les deux demandes", texte: "Paris demande quinze jours. Lille demande dix jours ouvrés, soit deux semaines complètes : lancez les deux en même temps." },
      { quand: "Dans les 48 heures avant", titre: "Les panneaux à Lille", texte: "Ils sont posés aux frais du demandeur. La police peut venir constater la pose, si on le lui demande." },
      { quand: "Le matin", titre: "Le chargement à Paris", texte: "Le camion peut commencer dès 7 h. Les cartons sont fermés la veille pour ne pas perdre de temps." },
      { quand: "L'après-midi", titre: "La livraison à Lille", texte: "Pour un studio ou un deux-pièces, tout peut tenir dans la journée. Vous vérifiez vos meubles avant de signer." },
    ],
    villes: [
      {
        titre: "Partir tôt de Paris",
        textes: [
          "Quand tout se fait en un jour, une heure perdue le matin se paie le soir. Réservez l'ascenseur, prévenez le gardien et gardez le passage libre dans l'entrée.",
          "Évitez aussi les grandes rentrées. En fin d'été, beaucoup d'étudiants emménagent à Lille en même temps, et les dates partent vite.",
        ],
        faits: [
          ["Horaires autorisés", "De 7 h à 20 h"],
          ["Véhicule léger, hors bande payante", "25 € la demi-journée, 40 € la journée"],
          ["Poids lourd, hors bande payante", "50 € la demi-journée, 90 € la journée"],
          ["Monte-meuble", "Interdit sans autorisation"],
        ],
        source: { label: "Ville de Paris, page mise à jour le 3 décembre 2026", url: "https://www.paris.fr/pages/faq-demenagements-4404" },
      },
      {
        titre: "S'installer à Lille",
        textes: [
          "La maison lilloise typique est étroite et haute : une pièce de large, deux ou trois étages et un escalier raide. Les gros meubles y montent souvent en morceaux, ou par la fenêtre.",
          "Dans le Vieux-Lille, les rues pavées sont étroites. Le véhicule et l'heure d'arrivée se choisissent avec soin.",
        ],
        faits: [
          ["Délai de la demande", "10 jours ouvrés, au minimum"],
          ["Qui fait la demande", "La société de déménagement"],
          ["Panneaux", "Dans les 48 heures avant"],
          ["Dossier incomplet ou en retard", "Renvoyé sans être traité"],
        ],
        source: { label: "Ville de Lille, relevé en décembre 2026", url: "https://www.lille.fr/Mes-demarches-et-services/Stationnement-et-occupation-de-l-espace-public/Occupation-temporaire-de-l-espace-public-bennes-echafaudages-clotures-de-chantier-demenagements-etc" },
      },
    ],
    duree: {
      titre: "Tout faire en une journée",
      textes: [
        "En voiture, comptez environ 2 h 30 sans trafic. Avec un chargement le matin et une livraison l'après-midi, un studio ou un deux-pièces tient souvent dans la journée.",
        "Pour une maison sur plusieurs étages, deux jours sont plus prudents. Le conducteur d'un poids lourd doit aussi respecter ses temps de repos : une journée trop chargée ne se rattrape pas sur la route.",
      ],
      source: { label: "Ministère de la Transition écologique, temps de conduite", url: "https://www.ecologie.gouv.fr/politiques-publiques/temps-travail-conducteurs-routiers-transport-marchandises" },
    },
    soin: {
      titre: "Un escalier étroit, de gros meubles",
      intro: "À Lille, l'escalier est souvent le vrai obstacle. Trois mesures prises à temps évitent de laisser une armoire sur le trottoir.",
      points: [
        { titre: "Mesurer l'escalier", texte: "Notez la largeur, la hauteur sous plafond et l'espace dans le virage. Une photo de chaque palier aide beaucoup." },
        { titre: "Repérer la bonne fenêtre", texte: "Si l'escalier est trop serré, un monte-meuble peut passer par la façade. Il faut une fenêtre assez large et de la place sur le trottoir." },
        { titre: "Penser à la cave et au grenier", texte: "Les maisons du Nord en ont souvent. Décidez avant le départ de ce qui ira tout en haut ou tout en bas." },
      ],
    },
    liens: [["Mon canapé va-t-il passer ?", "/conseils/mon-canape-va-t-il-passer"], ["Premier déménagement", "/conseils/premier-demenagement"]],
    faq: [
      { q: "Peut-on déménager de Paris à Lille en une journée ?", r: "Souvent, oui, pour un studio ou un deux-pièces avec des accès faciles. Pour une maison, prévoyez plutôt deux jours." },
      { q: "Combien coûte un déménagement de Paris à Lille ?", r: "Le prix dépend du volume, des étages, de l'accès aux deux adresses, de la date et de la formule d'emballage. Il est fixé dans un devis gratuit, après la visio." },
      { q: "Qui demande l'autorisation de stationnement à Lille ?", r: "La Ville précise que toute société qui réalise un déménagement doit faire elle-même la demande." },
      { q: "Peut-on passer les meubles par la fenêtre ?", r: "Souvent, oui, avec un monte-meuble, si la façade et le trottoir le permettent. Cela se vérifie pendant la visio." },
      { q: "Quand réserver pour une rentrée étudiante ?", r: "Dès que le logement est trouvé. La fin de l'été est très demandée, et il faut de toute façon deux semaines pour les autorisations." },
    ],
  },
  "paris-strasbourg": {
    misAJour: "2026-12-30",
    ambiance: "cathedrale",
    intro: [
      "Une flèche de grès rose, des maisons à colombages, les vastes immeubles de la Neustadt : à Strasbourg, on habite l'architecture.",
      "Ces beaux quartiers ont leurs règles, et surtout leurs horaires. Nous regardons les deux adresses avec vous, en visio, avant de fixer un prix.",
    ],
    photo: { nom: "danse-cartons-movindem", alt: "Un couple danse joyeusement au milieu de cartons MOVINDEM dans un appartement blanc", largeur: 1400, hauteur: 933 },
    etapes: [
      { quand: "Six semaines avant", titre: "La visite en visio", texte: "Vous montrez le volume, les étages et la rue d'arrivée. Une adresse en zone piétonne change toute l'organisation." },
      { quand: "Quinze jours avant, au minimum", titre: "La place à Paris", texte: "La demande se fait en ligne auprès de la Ville. Demandez Strasbourg en même temps : une autorisation délivrée ne se modifie plus." },
      { quand: "Sept jours avant, au minimum", titre: "La place à Strasbourg", texte: "Ce sont sept jours calendaires. Quand un professionnel intervient, c'est lui qui remplit la demande." },
      { quand: "Premier jour", titre: "Le chargement", texte: "Protection de l'immeuble, démontage, derniers cartons, puis l'A4 par Reims et Metz." },
      { quand: "Deuxième jour, le matin", titre: "La livraison", texte: "Un camion arrivé la veille peut livrer dès l'ouverture des rues piétonnes. Vous vérifiez vos meubles avant de signer." },
    ],
    villes: [
      {
        titre: "Quitter Paris",
        textes: [
          "Pour livrer tôt le lendemain, le camion doit partir de Paris dans l'après-midi. Le chargement commence donc le matin, avec des cartons fermés et des meubles déjà vidés.",
          "Séparez ce qui est fragile ou précieux : miroirs, tableaux, lustres, vaisselle ancienne. L'équipe les emballe en premier et les charge en dernier.",
        ],
        faits: [
          ["Horaires autorisés", "De 7 h à 20 h"],
          ["Véhicule léger, hors bande payante", "25 € la demi-journée, 40 € la journée"],
          ["Poids lourd, hors bande payante", "50 € la demi-journée, 90 € la journée"],
          ["Monte-meuble", "Interdit sans autorisation"],
        ],
        source: { label: "Ville de Paris, page mise à jour le 3 décembre 2026", url: "https://www.paris.fr/pages/faq-demenagements-4404" },
      },
      {
        titre: "Habiter Strasbourg",
        textes: [
          "Sur la Grande-Île, l'accès aux rues piétonnes est limité à la matinée. Un gros volume peut demander deux matinées, ou un portage plus long.",
          "À la Neustadt, les pièces sont grandes et hautes de plafond. Les bibliothèques et les armoires y trouvent leur place, mais l'escalier et les étages doivent être vus avant.",
        ],
        faits: [
          ["Rues piétonnes de la Grande-Île", "De 6 h à 11 h"],
          ["Panneaux", "72 heures avant, au plus tard"],
          ["Contrôle", "Par la police municipale"],
          ["Monte-meuble ou rue bloquée", "Demande à part"],
        ],
        source: { label: "Ville de Strasbourg, relevé en décembre 2026", url: "https://www.strasbourg.eu/demenagement-autorisation-stationnement" },
      },
    ],
    duree: {
      titre: "Pourquoi livrer le matin",
      textes: [
        "En voiture, le trajet prend environ cinq heures sans trafic. Un poids lourd met plus longtemps, avec une pause de 45 minutes après 4 h 30 de conduite. Arriver le soir n'aiderait pas : les rues piétonnes du centre sont déjà fermées aux camions.",
        "Le plus simple est de charger le premier jour, de rouler dans l'après-midi et de livrer le lendemain à l'ouverture. Hors zone piétonne, l'horaire est plus libre.",
      ],
      source: { label: "Ministère de la Transition écologique, temps de conduite", url: "https://www.ecologie.gouv.fr/politiques-publiques/temps-travail-conducteurs-routiers-transport-marchandises" },
    },
    soin: {
      titre: "De beaux meubles pour de beaux volumes",
      intro: "Un meuble ancien, un lustre ou un grand miroir demandent du temps et le bon emballage. Dites-le pendant la visio : rien ne doit être improvisé le jour du départ.",
      points: [
        { titre: "Les meubles anciens", texte: "Videz-les, retirez les clés et les étagères, puis photographiez-les sous tous les angles. Signalez un pied fragile ou un placage qui se décolle." },
        { titre: "Les miroirs et les tableaux", texte: "Ils voyagent debout, protégés sur les deux faces et aux quatre coins. Un très grand format peut demander une caisse sur mesure." },
        { titre: "Les lustres", texte: "Faites couper et débrancher le lustre par une personne compétente avant l'arrivée de l'équipe. Les pampilles s'emballent à part." },
      ],
    },
    liens: [["Emballage et formules", "/services/emballage"], ["Transport de piano", "/pianos"]],
    faq: [
      { q: "À quelle heure peut-on livrer dans le centre de Strasbourg ?", r: "Dans les rues piétonnes de la Grande-Île, l'accès est limité à la tranche de 6 h à 11 h. Ailleurs, l'horaire est plus libre." },
      { q: "Combien coûte un déménagement de Paris à Strasbourg ?", r: "Le prix dépend du volume, des étages, de l'accès aux deux adresses, de la date et de la formule d'emballage. Il est fixé dans un devis gratuit, après la visio." },
      { q: "Qui demande l'autorisation de stationnement à Strasbourg ?", r: "La société de déménagement, quand un professionnel intervient. La demande doit arriver au moins sept jours avant la date." },
      { q: "Peut-on modifier l'autorisation une fois reçue ?", r: "Non. Un véhicule ou un jour de plus demande une nouvelle demande. Mieux vaut prévoir large dès le départ." },
      { q: "Les règles sont-elles les mêmes à Schiltigheim ou à Illkirch ?", r: "Non. Cette procédure concerne la ville de Strasbourg. Chaque commune voisine a ses propres règles." },
    ],
  },
  "paris-nice": {
    misAJour: "2026-12-30",
    ambiance: "promenade",
    intro: [
      "Les palmiers, les chaises bleues, la mer au bout de l'avenue : à Nice, la Promenade des Anglais devient votre trajet du matin.",
      "Pour y arriver, il y a 930 km. Sur une telle distance, chaque mètre cube compte et chaque virage se prépare. Nous regardons les deux adresses avec vous, en visio.",
    ],
    photo: { nom: "famille-cartons-movindem", alt: "Une petite fille sourit, assise dans un carton MOVINDEM, pendant que ses parents déballent la vaisselle", largeur: 1400, hauteur: 1025 },
    etapes: [
      { quand: "Deux mois avant", titre: "La visite en visio", texte: "Vous montrez vos meubles et le chemin d'accès à Nice. C'est aussi le moment de décider ce qui ne fera pas le voyage." },
      { quand: "Quinze jours avant, au minimum", titre: "La place à Paris", texte: "La demande se fait en ligne auprès de la Ville. Le chargement est possible de 7 h à 20 h." },
      { quand: "Cinq à sept jours ouvrés avant", titre: "La place à Nice", texte: "Cinq jours pour une vraie place de stationnement. Sept jours pour la chaussée, un trottoir ou une rue piétonne, car un contrôleur se déplace." },
      { quand: "Premier jour", titre: "Le chargement", texte: "Protection de l'immeuble, démontage, derniers cartons. Le camion descend ensuite par l'A6, l'A7 et l'A8." },
      { quand: "Le lendemain ou le surlendemain", titre: "La livraison", texte: "Une arrivée tôt le matin fait gagner beaucoup de temps, surtout en été. Vous vérifiez vos meubles avant de signer." },
    ],
    villes: [
      {
        titre: "Partir léger de Paris",
        textes: [
          "Sur 930 km, le transport pèse lourd dans le prix. Trier avant de partir est le moyen le plus simple de réduire la facture : vieux matelas, meubles abîmés, cartons jamais ouverts.",
          "Pensez aussi à la vie au soleil. Certains rideaux, tapis ou manteaux ne serviront peut-être plus. Donnez-les ou vendez-les avant la visio.",
        ],
        faits: [
          ["Horaires autorisés", "De 7 h à 20 h"],
          ["Véhicule léger, hors bande payante", "25 € la demi-journée, 40 € la journée"],
          ["Poids lourd, hors bande payante", "50 € la demi-journée, 90 € la journée"],
          ["Monte-meuble", "Interdit sans autorisation"],
        ],
        source: { label: "Ville de Paris, page mise à jour le 3 décembre 2026", url: "https://www.paris.fr/pages/faq-demenagements-4404" },
      },
      {
        titre: "Arriver à Nice",
        textes: [
          "Dans les ruelles du Vieux-Nice, le camion reste souvent à l'extérieur : la distance à pied doit figurer dans le devis. Dans une rue piétonne, on sonne à la borne avec l'autorisation pour faire baisser les plots.",
          "Sur les collines, une épingle ou un portail bas peut bloquer un grand camion. Une courte vidéo du chemin suffit pour le savoir.",
        ],
        faits: [
          ["Place de stationnement", "5 jours ouvrés avant"],
          ["Chaussée, trottoir, rue piétonne", "7 jours ouvrés avant"],
          ["Panneaux", "À louer, non fournis par la Ville"],
          ["Camion trop lourd pour la rue", "Dérogation à demander"],
        ],
        source: { label: "Ville de Nice, relevé en décembre 2026", url: "https://www.nice.fr/demarches/demander-un-stationnement-pour-un-demenagement/" },
      },
    ],
    duree: {
      titre: "Deux à trois jours, sans se presser",
      textes: [
        "En voiture, le trajet prend environ dix heures sans trafic. Au-dessus de 3,5 tonnes, un conducteur ne dépasse pas, en principe, 9 heures de conduite par jour, avec une pause de 45 minutes après 4 h 30. Un seul conducteur ne fait donc pas cette route en une journée.",
        "Prévoyez deux à trois jours entre le départ et la fin de la livraison. Si vos dates sont souples et votre volume réduit, le groupage permet de partager le camion et son coût.",
      ],
      source: { label: "Ministère de la Transition écologique, temps de conduite", url: "https://www.ecologie.gouv.fr/politiques-publiques/temps-travail-conducteurs-routiers-transport-marchandises" },
    },
    soin: {
      titre: "Déménager loin, en famille",
      intro: "Quand la route dure plus d'une journée, la famille voyage souvent sans ses meubles. Un peu d'organisation rend l'attente plus douce.",
      points: [
        { titre: "Un sac par personne", texte: "Vêtements pour trois jours, médicaments, chargeurs et papiers. Ces sacs restent avec vous, jamais dans le camion." },
        { titre: "Le carton des enfants", texte: "Doudous, livres et jeux préférés voyagent en voiture. Leur chambre peut ensuite être montée en premier." },
        { titre: "La première nuit", texte: "Réservez un logement si le camion arrive le surlendemain. Gardez aussi un carton « ouvrir d'abord » avec draps, savon et vaisselle simple." },
      ],
    },
    liens: [["Déménager avec des enfants", "/conseils/demenager-avec-enfants"], ["Trier avant de déménager", "/conseils/trier-avant-de-demenager"]],
    faq: [
      { q: "Combien de temps dure un déménagement de Paris à Nice ?", r: "Deux à trois jours : le chargement le premier, la livraison le lendemain ou le surlendemain, selon le volume et le planning." },
      { q: "Combien coûte un déménagement de Paris à Nice ?", r: "Le prix dépend du volume, des étages, de l'accès aux deux adresses, de la date et de la formule choisie. Il est fixé dans un devis gratuit, après la visio." },
      { q: "Comment réduire le coût d'un Paris – Nice ?", r: "En réduisant le volume, en acceptant des dates souples pour le groupage et en évitant l'été et les fins de mois." },
      { q: "Faut-il une autorisation pour le Vieux-Nice ?", r: "Oui, l'accès à une rue piétonne demande une autorisation. Le délai est de sept jours ouvrés au minimum, avec le passage d'un contrôleur." },
      { q: "Un grand camion peut-il monter sur les collines de Nice ?", r: "Pas toujours. Les virages, les portails et les limites de poids se vérifient avant. Un véhicule plus petit peut finir le trajet." },
    ],
  },
  "lyon-marseille": {
    misAJour: "2026-12-30",
    ambiance: "collines",
    intro: [
      "De Fourvière à la Bonne Mère, deux villes de collines que le Rhône rapproche. Entre elles, 315 km d'autoroute A7, et un vrai changement de lumière.",
      "La route est simple. Les pentes, elles, se préparent aux deux bouts. Nous regardons les deux adresses avec vous, en visio, avant de fixer un prix.",
    ],
    photo: { nom: "entre-les-cartons-movindem", alt: "Une jeune femme debout au milieu de hautes piles de cartons MOVINDEM, certaines prêtes à tomber", largeur: 1240, hauteur: 827 },
    etapes: [
      { quand: "Un mois avant", titre: "La visite en visio", texte: "Vous montrez les deux rues autant que les deux logements : pente, largeur, marches et distance jusqu'à la porte." },
      { quand: "Quinze jours avant, au minimum", titre: "La place à Marseille", texte: "C'est la démarche la plus longue du trajet. Elle est gratuite, mais les panneaux restent à la charge du demandeur." },
      { quand: "Une semaine avant, au minimum", titre: "La place à Lyon", texte: "La réservation et le paiement se font en ligne. La Ville installe elle-même le panneau d'interdiction de stationner." },
      { quand: "Le matin", titre: "Le chargement à Lyon", texte: "Protection de l'immeuble, démontage des mezzanines et des grands meubles, puis départ par l'A7." },
      { quand: "Le soir même ou le lendemain", titre: "La livraison à Marseille", texte: "Pour un volume moyen et hors été, la fin de journée est souvent possible. Pour une maison, prévoyez deux jours." },
    ],
    villes: [
      {
        titre: "Descendre de Lyon",
        textes: [
          "À la Croix-Rousse, les anciens ateliers ont de hauts plafonds et souvent une mezzanine. Démonter un lit en hauteur prend du temps : il doit figurer dans le devis.",
          "Dans le Vieux-Lyon, la rue est parfois trop étroite pour le camion. Un véhicule plus petit ou un portage depuis la rue voisine se décide à l'avance.",
        ],
        faits: [
          ["Tarif affiché", "69 € pour un ou deux jours"],
          ["Longueur réservée", "20 mètres"],
          ["Panneaux", "Posés par la Ville"],
          ["Le jour même", "Copie de l'arrêté derrière le pare-brise"],
        ],
        source: { label: "Ville de Lyon, relevé en décembre 2026", url: "https://www.lyon.fr/demarche/stationnement/reserver-un-emplacement-pour-le-stationnement-temporaire-de-vehicules" },
      },
      {
        titre: "Monter à Marseille",
        textes: [
          "Du Panier à Notre-Dame-du-Mont, les rues montent et se resserrent. La Ville demande que le camion soit bien calé quand la chaussée est en forte pente.",
          "Les immeubles « trois fenêtres » ont souvent un escalier étroit. Un monte-meuble aide, sauf les jours de fort mistral, où il peut devoir rester à l'arrêt.",
        ],
        faits: [
          ["Autorisation de la Ville", "Gratuite"],
          ["Panneaux et affichage", "24 heures avant, à votre charge"],
          ["Monte-meuble", "Autorisation préalable obligatoire"],
          ["Rue piétonne", "Demande à part"],
        ],
        source: { label: "Ville de Marseille, relevé en décembre 2026", url: "https://formulaires.mes-demarches.marseille.fr/autorisation-sur-la-voie-publique/demenagement/" },
      },
    ],
    duree: {
      titre: "Le bon jour pour prendre l'A7",
      textes: [
        "En voiture, comptez environ 3 h 30 sans trafic. Mais l'A7 change de visage les jours de grands départs : en été, le week-end, le trajet peut durer plusieurs heures de plus.",
        "Choisissez un mardi, un mercredi ou un jeudi, et chargez tôt. Le conducteur d'un poids lourd doit aussi respecter ses pauses : 45 minutes après 4 h 30 de conduite, bouchons compris.",
      ],
      source: { label: "Ministère de la Transition écologique, temps de conduite", url: "https://www.ecologie.gouv.fr/politiques-publiques/temps-travail-conducteurs-routiers-transport-marchandises" },
    },
    soin: {
      titre: "Des cartons qui tiennent debout",
      intro: "Une pile trop haute finit toujours par pencher, surtout dans une rue en pente. Quelques règles simples protègent vos affaires et votre dos.",
      points: [
        { titre: "Le plus lourd au sol", texte: "Faites des piles de cartons de même taille, les plus lourds en bas. Arrêtez-vous à hauteur d'épaule." },
        { titre: "Un passage libre", texte: "Laissez un couloir jusqu'à la porte. L'équipe charge plus vite et personne ne trébuche sur un carton ouvert." },
        { titre: "Un fond bien fermé", texte: "Collez le dessous avec deux bandes croisées. Un fond simplement replié s'ouvre au premier escalier." },
      ],
    },
    liens: [["Les erreurs à éviter", "/conseils/erreurs-a-eviter"], ["Emballage et formules", "/services/emballage"]],
    faq: [
      { q: "Peut-on déménager de Lyon à Marseille en une journée ?", r: "Souvent, pour un petit ou moyen volume et avec des places réservées aux deux adresses. Pour une maison, prévoyez deux jours." },
      { q: "Combien coûte un déménagement de Lyon à Marseille ?", r: "Le prix dépend du volume, des étages, de l'accès aux deux adresses, de la date et de la formule d'emballage. Il est fixé dans un devis gratuit, après la visio." },
      { q: "Quelle place réserver en premier ?", r: "Celle de Marseille. La Ville demande quinze jours, contre une semaine à Lyon." },
      { q: "Le mistral peut-il gêner le déménagement ?", r: "Oui, surtout si un monte-meuble est prévu. Par vent fort, il peut devoir rester à l'arrêt. Gardez un peu de souplesse sur la date." },
      { q: "Que faire si la rue est trop étroite pour le camion ?", r: "On peut choisir un véhicule plus petit, ou porter les meubles depuis une rue voisine. La distance est alors indiquée dans le devis." },
    ],
  },
  "bordeaux-toulouse": {
    misAJour: "2026-12-30",
    ambiance: "peniche",
    intro: [
      "La même Garonne coule dans les deux villes. De la pierre blonde à la brique rose, il n'y a que 245 km par l'A62, via Agen et Montauban.",
      "Le trajet tient souvent dans la journée. Les règles, elles, changent d'une ville à l'autre. Nous regardons les deux adresses avec vous, en visio, avant de fixer un prix.",
    ],
    photo: { nom: "jeune-couple-cartons-movindem", alt: "Un jeune couple souriant ouvre un carton MOVINDEM, assis sur un tapis au pied du canapé", largeur: 1240, hauteur: 827 },
    etapes: [
      { quand: "Un mois avant", titre: "La visite en visio", texte: "Vous montrez vos meubles et l'adresse de Toulouse. Si elle est dans les boulevards, le camion ne doit pas dépasser 9 mètres." },
      { quand: "Onze jours avant, au minimum", titre: "La place à Bordeaux", texte: "La demande est gratuite. Signalez une rue piétonne ou une ligne de tramway dès le départ." },
      { quand: "Cinq à dix jours ouvrés avant", titre: "La place à Toulouse", texte: "Cinq jours ouvrés pour une place, jusqu'à dix si la circulation est gênée. Les panneaux sont posés 24 heures avant." },
      { quand: "Le matin", titre: "Le chargement à Bordeaux", texte: "Protection de l'entrée et du couloir, démontage, derniers cartons, puis départ par l'A62." },
      { quand: "L'après-midi", titre: "La livraison à Toulouse", texte: "Les meubles sont remontés et placés. Vous vérifiez leur état avec l'équipe avant de signer." },
    ],
    villes: [
      {
        titre: "Partir de Bordeaux",
        textes: [
          "Dans une échoppe, tout sort de plain-pied, mais le couloir est souvent le point le plus étroit. Dans un immeuble en pierre du centre, c'est l'escalier qu'il faut regarder.",
          "En secteur piéton, une carte d'accès est à retirer à la Cité municipale avant le jour du départ.",
        ],
        faits: [
          ["Demande de stationnement", "Gratuite"],
          ["Rue payante", "Le stationnement reste dû"],
          ["Panneaux", "Installés 24 à 48 heures avant"],
          ["Secteur piéton", "Carte d'accès obligatoire"],
        ],
        source: { label: "Ville de Bordeaux, relevé en décembre 2026", url: "https://www.bordeaux.fr/le-stationnement-pour-un-demenagement-a-bordeaux" },
      },
      {
        titre: "Arriver à Toulouse",
        textes: [
          "Ici, les panneaux sont à la charge du demandeur, et leur pose doit être déclarée à la police municipale avec des photos. Sans cela, la fourrière n'enlève pas les voitures gênantes.",
          "Dans les faubourgs, les maisons toulousaines donnent directement sur la rue : la livraison est rapide quand la place devant la porte est libre.",
        ],
        faits: [
          ["Centre, dans les boulevards", "Véhicules de 9 mètres au plus"],
          ["Place en zone payante", "5 € par place et par jour"],
          ["Panneaux", "Posés 24 heures avant, au minimum"],
          ["Rue barrée", "De 9 h à 16 h, sauf exception"],
        ],
        source: { label: "Toulouse Métropole, page mise à jour le 9 décembre 2026", url: "https://metropole.toulouse.fr/demarches/demenagement-demander-un-arrete-de-circulation-ou-stationnement" },
      },
    ],
    duree: {
      titre: "Le matin ici, le soir là-bas",
      textes: [
        "En voiture, la route prend environ 2 h 40 sans trafic. Un appartement chargé le matin à Bordeaux peut donc être livré l'après-midi à Toulouse.",
        "Attention si votre rue toulousaine doit être fermée : le créneau s'arrête à 16 h. Dans ce cas, ou pour une grande maison, livrer le lendemain matin est plus sûr. Le conducteur d'un poids lourd doit aussi garder du temps pour ses pauses.",
      ],
      source: { label: "Ministère de la Transition écologique, temps de conduite", url: "https://www.ecologie.gouv.fr/politiques-publiques/temps-travail-conducteurs-routiers-transport-marchandises" },
    },
    soin: {
      titre: "Le premier soir dans le nouveau logement",
      intro: "Quand tout se fait en un jour, on arrive fatigué, au milieu des cartons. Quelques affaires bien rangées changent la soirée.",
      points: [
        { titre: "Le carton « ouvrir d'abord »", texte: "Draps, serviettes, savon, chargeurs, café et deux assiettes. Écrivez-le en gros et chargez-le en dernier." },
        { titre: "Le lit en premier", texte: "Demandez à l'équipe de remonter le lit avant le reste. Gardez les vis dans un sachet fixé au sommier." },
        { titre: "Les compteurs", texte: "Relevez l'eau, l'électricité et le gaz dans les deux logements, avec une photo. C'est vite fait et cela évite bien des discussions." },
      ],
    },
    liens: [["Les démarches après l'arrivée", "/conseils/apres-demenagement-demarches"], ["Emballage et formules", "/services/emballage"]],
    faq: [
      { q: "Peut-on déménager de Bordeaux à Toulouse en une journée ?", r: "Le plus souvent, oui, pour un appartement avec des places réservées aux deux adresses. Pour une grande maison, prévoyez deux jours." },
      { q: "Combien coûte un déménagement de Bordeaux à Toulouse ?", r: "Le prix dépend du volume, des étages, de l'accès aux deux adresses, de la date et de la taille du véhicule. Il est fixé dans un devis gratuit, après la visio." },
      { q: "Quelle démarche faire en premier ?", r: "Celle de Bordeaux, dont le délai est de 11 jours. Toulouse demande 5 jours ouvrés, ou 10 jours si la circulation est gênée." },
      { q: "Un grand camion peut-il entrer dans le centre de Toulouse ?", r: "Non, au-delà de 9 mètres, l'accès est interdit à l'intérieur des boulevards. Le véhicule est donc choisi avant le départ de Bordeaux." },
      { q: "Qui s'occupe des panneaux de stationnement ?", r: "À Toulouse, c'est au demandeur de les poser et de les déclarer. Demandez dans votre devis si cette démarche est comprise." },
    ],
  },
};
