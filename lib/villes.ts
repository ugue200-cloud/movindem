// Règles de stationnement relevées sur les sites des mairies en décembre 2026.
export type Ville = {
  dept: string;
  city: string;
  nom: string;
  a: string;
  region: string;
  description: string;
  intro: string[];
  delai: string;
  regles: string[];
  source: { label: string; url: string };
  conseils: { titre: string; texte: string }[];
  faq: { q: string; r: string }[];
  voisines: string[];
};

export const VILLES: Ville[] = [
  {
    dept: "75", city: "paris", nom: "Paris", a: "à Paris", region: "Île-de-France",
    description: "Déménagement à Paris : autorisation de stationnement, monte-meuble, cours et escaliers étroits. Volume estimé en visio et devis gratuit.",
    intro: [
      "À Paris, un déménagement se joue souvent avant le premier carton : où garer le camion, et comment sortir les meubles. Un escalier tournant, un ascenseur de deux personnes ou une cour à traverser changent le temps de travail bien plus que la distance.",
      "C'est pourquoi nous regardons les deux adresses avec vous en visioconférence : étage, largeur des passages, taille de l'ascenseur, accès par la cour ou par la rue.",
    ],
    delai: "15 jours avant, au minimum",
    regles: [
      "La demande d'autorisation se fait en ligne sur le site de la Ville, au moins 15 jours avant la date.",
      "Il faut une demande pour l'adresse de départ et une autre pour l'adresse d'arrivée.",
      "Le déménagement est autorisé de 7 h à 20 h.",
      "Un monte-meuble ne peut pas être installé sans autorisation.",
      "L'autorisation est payante. Le tarif dépend du véhicule, de la durée et de l'emplacement.",
    ],
    source: { label: "Ville de Paris", url: "https://www.paris.fr/pages/faq-demenagements-4404" },
    conseils: [
      { titre: "Mesurez l'ascenseur", texte: "Notez la largeur de la porte et la profondeur de la cabine. Un canapé ou un sommier qui n'entre pas devra passer par l'escalier ou par la fenêtre." },
      { titre: "Prévenez le gardien ou le syndic", texte: "Certains immeubles imposent des horaires ou la protection de l'ascenseur et des parties communes." },
    ],
    faq: [
      { q: "Peut-on déménager à Paris sans autorisation de stationnement ?", r: "C'est possible seulement dans certains cas : la Ville limite alors le stationnement à la bande payante et à six heures au même endroit. Pour un gros volume ou un monte-meuble, l'autorisation est nécessaire." },
      { q: "Je déménage d'un arrondissement à un autre : que faut-il prévoir ?", r: "Deux demandes de stationnement, une par adresse. Le trajet est court, mais le chargement et le déchargement prennent autant de temps que pour un départ en province." },
    ],
    voisines: ["versailles", "senlis", "creil"],
  },
  {
    dept: "69", city: "lyon", nom: "Lyon", a: "à Lyon", region: "Auvergne-Rhône-Alpes",
    description: "Déménagement à Lyon : réserver l'emplacement du camion, accès en Presqu'île et à la Croix-Rousse. Volume estimé en visio et devis gratuit.",
    intro: [
      "À Lyon, l'accès varie beaucoup d'un quartier à l'autre. Les immeubles de canuts de la Croix-Rousse ont de beaux volumes, mais aussi des escaliers et des rues en pente. Dans le Vieux-Lyon, les rues étroites peuvent obliger à garer le camion plus loin.",
      "À la Part-Dieu, à Gerland ou à Confluence, l'accès est souvent plus simple, mais l'emplacement du camion doit quand même être réservé.",
    ],
    delai: "1 semaine avant, au minimum",
    regles: [
      "La réservation et le paiement se font en ligne, au moins une semaine avant la date.",
      "Le tarif affiché par la Ville est de 69 € pour un ou deux jours et un emplacement de 20 mètres.",
      "La Ville installe le panneau d'interdiction de stationner.",
      "Une copie de l'arrêté doit être placée derrière le pare-brise.",
    ],
    source: { label: "Ville de Lyon", url: "https://www.lyon.fr/demarche/stationnement/reserver-un-emplacement-pour-le-stationnement-temporaire-de-vehicules" },
    conseils: [
      { titre: "Regardez au-dessus de la place", texte: "La Ville demande de vérifier que le véhicule peut s'y garer : dimensions, arbres et mobilier urbain compris." },
      { titre: "Signalez les mezzanines", texte: "Elles sont fréquentes dans les anciens ateliers. Démonter un lit ou une armoire en hauteur demande du temps et doit figurer dans le devis." },
    ],
    faq: [
      { q: "Combien coûte la réservation de la place à Lyon ?", r: "La Ville affiche 69 € pour un ou deux jours, pour 20 mètres de longueur. Ce montant a été relevé en décembre 2026 : vérifiez-le avant de réserver." },
      { q: "Le camion peut-il entrer dans le Vieux-Lyon ?", r: "Cela dépend de la rue et de l'heure. Montrez-nous l'accès pendant la visio : nous pourrons prévoir un véhicule plus petit ou un portage depuis une rue voisine." },
    ],
    voisines: ["marseille", "paris", "nice"],
  },
  {
    dept: "13", city: "marseille", nom: "Marseille", a: "à Marseille", region: "Provence-Alpes-Côte d'Azur",
    description: "Déménagement à Marseille : rues en pente, immeubles anciens et stationnement du camion. Volume estimé en visio et devis gratuit.",
    intro: [
      "Marseille est une ville de collines. Entre le Panier, la Plaine ou Notre-Dame-du-Mont, le camion ne peut pas toujours s'arrêter devant la porte, et les immeubles anciens « trois fenêtres » ont souvent un escalier étroit sans ascenseur.",
      "Dans les quartiers sud et les résidences, la difficulté est ailleurs : portails, barrières de copropriété et distance entre le parking et l'entrée.",
    ],
    delai: "À confirmer avec la mairie",
    regles: [
      "La Ville ne publie pas de délai propre aux déménagements. Pour des travaux sur la voie publique, elle demande un dossier complet 20 jours avant : c'est un repère prudent.",
      "Elle indique que ses arrêtés et autorisations sont gratuits.",
      "L'affichage de l'arrêté et la mise en place de l'emplacement sont à la charge du demandeur.",
    ],
    source: { label: "Ville de Marseille", url: "https://formulaires.mes-demarches.marseille.fr/autorisation-sur-la-voie-publique/travaux/" },
    conseils: [
      { titre: "Comptez les marches", texte: "Dans un immeuble sans ascenseur, le nombre d'étages et la largeur du palier décident de la taille de l'équipe." },
      { titre: "Vérifiez le vent", texte: "Les jours de fort mistral, un monte-meuble peut devoir rester à l'arrêt. Mieux vaut garder un peu de souplesse sur la date." },
    ],
    faq: [
      { q: "Comment réserver une place pour le camion à Marseille ?", r: "Contactez la mairie dès que la date est connue, car aucun délai précis n'est publié pour les déménagements." },
      { q: "Mon immeuble n'a pas d'ascenseur, est-ce un problème ?", r: "Non, mais il faut le dire dès la demande de devis. Selon l'étage et la façade, on choisit entre le portage par l'escalier et le monte-meuble." },
    ],
    voisines: ["nice", "lyon", "toulouse"],
  },
  {
    dept: "33", city: "bordeaux", nom: "Bordeaux", a: "à Bordeaux", region: "Nouvelle-Aquitaine",
    description: "Déménagement à Bordeaux : demande gratuite 11 jours avant, secteur piéton et tramway. Volume estimé en visio et devis gratuit.",
    intro: [
      "Bordeaux mélange deux types de logements : les immeubles en pierre du centre, avec leurs escaliers, et les échoppes, ces maisons basses où tout se passe de plain-pied mais où le couloir est parfois étroit.",
      "Dans l'hypercentre, le secteur piéton et le tramway demandent un peu de préparation. Rien de compliqué, à condition de le savoir avant.",
    ],
    delai: "11 jours avant, au minimum",
    regles: [
      "La demande doit être faite au moins 11 jours avant la date du déménagement.",
      "Elle est gratuite. Dans une rue payante, il faut tout de même régler le stationnement pendant l'opération.",
      "Pour un déménagement dans Bordeaux, il faut une demande par adresse.",
      "Les panneaux sont installés 24 à 48 heures avant.",
      "En secteur piéton, une carte d'accès est à retirer à la Cité municipale.",
    ],
    source: { label: "Ville de Bordeaux", url: "https://www.bordeaux.fr/le-stationnement-pour-un-demenagement-a-bordeaux" },
    conseils: [
      { titre: "Une ligne de tram dans la rue ?", texte: "La Ville demande de prévenir aussi le réseau de transport, TBM. Signalez-le dès la demande de devis." },
      { titre: "Mesurez le couloir de l'échoppe", texte: "C'est souvent le point le plus étroit, surtout pour un buffet, un réfrigérateur large ou un piano." },
    ],
    faq: [
      { q: "La réservation de stationnement est-elle payante à Bordeaux ?", r: "La demande est gratuite. Seul le stationnement reste dû si la rue est payante." },
      { q: "Que faire si la date change ?", r: "Prévenez la mairie dès que possible. Si l'arrêté a déjà été délivré, il faut l'annuler puis refaire une demande." },
    ],
    voisines: ["toulouse", "nantes", "paris"],
  },
  {
    dept: "31", city: "toulouse", nom: "Toulouse", a: "à Toulouse", region: "Occitanie",
    description: "Déménagement à Toulouse : arrêté de stationnement, limite de 9 mètres au centre. Volume estimé en visio et devis gratuit.",
    intro: [
      "À Toulouse, la taille du camion compte autant que le volume. À l'intérieur des boulevards, les véhicules de plus de 9 mètres ne sont pas admis. Pour un grand logement au centre, il faut donc parfois deux véhicules ou plusieurs trajets.",
      "Dans les faubourgs, les maisons toulousaines donnent directement sur la rue : le chargement est rapide si la place devant la porte a été réservée.",
    ],
    delai: "5 jours ouvrés avant, 10 si la circulation est gênée",
    regles: [
      "La demande se fait 5 jours ouvrés à l'avance pour une place, et jusqu'à 10 jours en cas de gêne à la circulation.",
      "En zone payante, la Ville facture 5 € par place et par jour, hors dimanches et jours fériés.",
      "Les panneaux sont à votre charge et doivent être posés au moins 24 heures avant.",
      "La pose doit être déclarée à la police municipale, photos à l'appui.",
    ],
    source: { label: "Toulouse Métropole", url: "https://metropole.toulouse.fr/demarches/demenagement-demander-un-arrete-de-circulation-ou-stationnement" },
    conseils: [
      { titre: "N'oubliez pas les photos", texte: "Sans déclaration de la signalisation, la fourrière n'enlèvera pas un véhicule garé sur l'emplacement." },
      { titre: "Rue à fermer ?", texte: "La fermeture n'est possible que de 9 h à 16 h, sauf exception. Le chargement doit tenir dans ce créneau." },
    ],
    faq: [
      { q: "Quelle taille de camion peut entrer au centre de Toulouse ?", r: "À l'intérieur des boulevards, la limite est de 9 mètres. Nous en tenons compte en choisissant le véhicule." },
      { q: "Qui pose les panneaux d'interdiction de stationner ?", r: "Le demandeur, à ses frais et sous sa responsabilité. Demandez dans votre devis si cette démarche est comprise." },
    ],
    voisines: ["bordeaux", "marseille", "lyon"],
  },
  {
    dept: "44", city: "nantes", nom: "Nantes", a: "à Nantes", region: "Pays de la Loire",
    description: "Déménagement à Nantes : stationnement à réserver 14 jours avant, panneaux 48 heures avant. Volume estimé en visio et devis gratuit.",
    intro: [
      "À Nantes, la règle la plus importante tient en un chiffre : 14 jours. C'est le délai minimum pour réserver l'emplacement du camion, et la mairie précise qu'il ne peut pas être raccourci.",
      "Entre les immeubles anciens du centre et de l'île Feydeau, les maisons de Chantenay et les résidences récentes de l'île de Nantes, les accès n'ont rien en commun. Un tour du logement en visio évite les mauvaises surprises.",
    ],
    delai: "14 jours avant, au minimum",
    regles: [
      "La demande se fait au moins 14 jours à l'avance.",
      "L'autorisation est payante. Le prix dépend de la rue, de la surface et du nombre de jours.",
      "Les panneaux doivent être en place 48 heures avant, sans compter les dimanches et jours fériés.",
      "Une attestation de pose est à envoyer à la police municipale.",
      "L'autorisation doit rester visible derrière le pare-brise.",
    ],
    source: { label: "Nantes Métropole", url: "https://metropole.nantes.fr/stationnement-demenagement" },
    conseils: [
      { titre: "Déménagement un lundi", texte: "Le dimanche ne compte pas dans les 48 heures : posez les panneaux dès le vendredi." },
      { titre: "Adresse en zone piétonne", texte: "Les panneaux ne sont pas nécessaires, mais l'accès du véhicule doit être prévu dans la demande." },
    ],
    faq: [
      { q: "Peut-on déménager à Nantes dans l'urgence ?", r: "Oui si le camion peut stationner sans réservation, par exemple dans une cour ou un parking privé. Pour réserver sur la rue, le délai de 14 jours s'applique." },
      { q: "Combien de temps faut-il pour aller de Nantes à Paris ?", r: "Environ 380 km, soit un peu plus de quatre heures en voiture sans bouchon. Un camion roule moins vite et doit faire des pauses." },
    ],
    voisines: ["bordeaux", "paris", "toulouse"],
  },
  {
    dept: "59", city: "lille", nom: "Lille", a: "à Lille", region: "Hauts-de-France",
    description: "Déménagement à Lille : permis de stationnement 10 jours ouvrés avant, maisons étroites et Vieux-Lille. Devis gratuit après visio.",
    intro: [
      "La maison lilloise typique est étroite et haute : une pièce de large, deux ou trois étages, et un escalier raide. Les gros meubles y sont souvent montés en morceaux, ou par la fenêtre.",
      "Dans le Vieux-Lille, les rues pavées et étroites obligent à bien choisir le véhicule et l'heure d'arrivée.",
    ],
    delai: "10 jours ouvrés avant, au minimum",
    regles: [
      "Le permis de stationnement se demande au plus tard 10 jours ouvrés avant la date.",
      "Quand une société réalise le déménagement, c'est elle qui doit faire la demande.",
      "Les panneaux sont posés aux frais du demandeur, dans les 48 heures qui précèdent.",
      "La police peut constater la pose sur demande.",
      "Un dossier incomplet ou en retard n'est pas pris en compte.",
    ],
    source: { label: "Ville de Lille", url: "https://www.lille.fr/content/download/29172/425485/file/demande_occupation_espace_public_initial-notice.pdf" },
    conseils: [
      { titre: "Mesurez la cage d'escalier", texte: "Largeur, hauteur sous plafond et virage : ces trois mesures disent si l'armoire passe montée ou démontée." },
      { titre: "Pensez à la cave et au grenier", texte: "Ils sont fréquents dans les maisons du Nord et souvent oubliés dans l'estimation du volume." },
    ],
    faq: [
      { q: "Qui demande l'autorisation à Lille, le client ou le déménageur ?", r: "La Ville précise que toute société qui réalise un déménagement doit faire elle-même la demande." },
      { q: "Peut-on passer les meubles par la fenêtre ?", r: "Souvent, oui, avec un monte-meuble, si la façade et le trottoir le permettent. Cela se vérifie pendant la visio." },
    ],
    voisines: ["paris", "compiegne", "senlis"],
  },
  {
    dept: "67", city: "strasbourg", nom: "Strasbourg", a: "à Strasbourg", region: "Grand Est",
    description: "Déménagement à Strasbourg : autorisation 7 jours avant, accès à la Grande-Île et aux rues piétonnes. Volume estimé en visio, devis gratuit.",
    intro: [
      "Au centre de Strasbourg, tout dépend de l'horaire. Sur la Grande-Île, l'accès aux rues piétonnes est limité à la tranche 6 h – 11 h : le camion doit être chargé, ou déchargé, dans la matinée.",
      "À la Neustadt, les immeubles sont vastes et hauts de plafond. Les volumes y sont souvent plus importants qu'on ne le croit.",
    ],
    delai: "7 jours avant, au minimum",
    regles: [
      "La demande doit arriver au moins 7 jours avant la date.",
      "Quand un professionnel intervient, c'est lui qui remplit la demande.",
      "Trois véhicules au maximum, de moins de 19 tonnes.",
      "Les panneaux sont à poser 72 heures avant, puis à faire vérifier par la police municipale.",
      "L'autorisation donne lieu à une redevance.",
    ],
    source: { label: "Ville de Strasbourg", url: "https://www.strasbourg.eu/demenagement-autorisation-stationnement" },
    conseils: [
      { titre: "Prévoyez large dans la demande", texte: "Une autorisation délivrée ne se modifie pas. Un véhicule ou un jour de plus demande un nouveau dossier." },
      { titre: "Tram ou voie de bus devant chez vous", texte: "La procédure simplifiée ne suffit plus : il faut une demande d'occupation du domaine public." },
    ],
    faq: [
      { q: "À quelle heure peut-on accéder aux rues piétonnes ?", r: "La Ville indique un accès limité de 6 h à 11 h. Un gros volume peut donc demander deux matinées ou un portage plus long." },
      { q: "La règle est-elle la même à Schiltigheim ou Illkirch ?", r: "Non. Cette procédure ne concerne que la ville de Strasbourg. Chaque commune voisine a ses propres règles." },
    ],
    voisines: ["paris", "lyon", "lille"],
  },
  {
    dept: "06", city: "nice", nom: "Nice", a: "à Nice", region: "Provence-Alpes-Côte d'Azur",
    description: "Déménagement à Nice : 5 à 7 jours ouvrés pour le stationnement, Vieux-Nice et collines. Volume estimé en visio et devis gratuit.",
    intro: [
      "Nice réunit trois situations bien différentes : les ruelles du Vieux-Nice, où aucun camion n'entre facilement, les grands immeubles du centre, et les collines, avec leurs virages serrés et leurs accès privés.",
      "La saison compte aussi. En été, la circulation et le stationnement compliquent tout : une arrivée tôt le matin fait gagner beaucoup de temps.",
    ],
    delai: "5 à 7 jours ouvrés avant, selon l'emplacement",
    regles: [
      "Sur une place de stationnement autorisée, le délai minimum est de 5 jours ouvrés.",
      "Sur la chaussée, un trottoir ou en zone piétonne, il est de 7 jours ouvrés, avec la visite d'un contrôleur.",
      "La signalisation est à la charge de l'entreprise ou du particulier. La Ville ne la fournit pas.",
    ],
    source: { label: "Ville de Nice", url: "https://www.nice.fr/demarches/demander-un-stationnement-pour-un-demenagement/" },
    conseils: [
      { titre: "Filmez le chemin d'accès", texte: "Dans les collines, une épingle ou un portail bas peut bloquer un grand camion. Une courte vidéo suffit pour le savoir." },
      { titre: "Vieux-Nice : prévoyez le portage", texte: "Le camion reste souvent à l'extérieur. La distance à pied doit être indiquée dans le devis." },
    ],
    faq: [
      { q: "Faut-il une autorisation pour le Vieux-Nice ?", r: "Oui, l'accès à une zone piétonne demande une autorisation, avec un délai minimum de 7 jours ouvrés." },
      { q: "Combien de temps dure un déménagement de Paris à Nice ?", r: "La route fait environ 930 km. Comptez en général deux jours : le chargement le premier, la livraison le lendemain ou plus tard selon le planning." },
    ],
    voisines: ["marseille", "lyon", "toulouse"],
  },
  {
    dept: "78", city: "versailles", nom: "Versailles", a: "à Versailles", region: "Île-de-France",
    description: "Déménagement à Versailles : réservation en ligne 15 jours avant, quartiers Notre-Dame et Saint-Louis. Volume en visio et devis gratuit.",
    intro: [
      "À Versailles, les quartiers Notre-Dame et Saint-Louis gardent des immeubles anciens, avec cours, porches et escaliers d'époque. La hauteur du porche décide souvent si le camion entre dans la cour ou reste dans la rue.",
      "Les logements familiaux y sont fréquents. Meubles anciens, bibliothèques et pianos demandent une protection et un temps de manutention à prévoir dès le devis.",
    ],
    delai: "15 jours avant, au minimum",
    regles: [
      "La réservation se fait en ligne, au minimum 15 jours avant le déménagement.",
      "Le tarif se calcule selon les dates choisies. Dimanches et jours fériés sont comptés à part.",
      "Le paiement valide la demande. Elle est remboursée si la Ville la refuse.",
    ],
    source: { label: "Ville de Versailles", url: "https://paiementenligne.versailles.fr/demenagement/" },
    conseils: [
      { titre: "Mesurez le porche", texte: "Hauteur et largeur : si le camion passe, la réservation sur la rue n'est peut-être pas nécessaire." },
      { titre: "Évitez les jours de grande affluence", texte: "Autour du château, la circulation est plus dense les week-ends et pendant les vacances." },
    ],
    faq: [
      { q: "Versailles et Paris ont-ils les mêmes règles ?", r: "Le délai est le même, 15 jours, mais ce sont deux démarches séparées. Pour aller de l'une à l'autre, il faut une demande dans chaque ville." },
      { q: "Pouvez-vous déménager un piano à Versailles ?", r: "Oui. Précisez le type de piano, l'étage et l'accès dès la demande, car le matériel n'est pas le même pour un piano droit et un piano à queue." },
    ],
    voisines: ["paris", "senlis", "creil"],
  },
  {
    dept: "60", city: "senlis", nom: "Senlis", a: "à Senlis", region: "Hauts-de-France",
    description: "Déménagement à Senlis : arrêté municipal 15 jours avant, centre médiéval et rues pavées. Volume estimé en visio et devis gratuit.",
    intro: [
      "Le centre de Senlis est un vrai centre médiéval : rues pavées, étroites et parfois en courbe. Un grand camion n'y passe pas partout, et le trajet jusqu'à la porte se prépare.",
      "Hors du centre, dans les maisons et les résidences, l'accès est plus simple. Beaucoup de déménagements relient Senlis à Paris, à une cinquantaine de kilomètres par l'autoroute A1.",
    ],
    delai: "15 jours ouvrables avant",
    regles: [
      "La demande d'arrêté est à envoyer aux services techniques 15 jours ouvrables avant la date.",
      "La mairie annonce une réponse sous 8 jours.",
      "Les services municipaux posent la signalisation : au moins 48 heures avant en zone payante, 7 jours avant en zone gratuite.",
    ],
    source: { label: "Ville de Senlis", url: "https://www.ville-senlis.fr/app/uploads/2025/03/Ville-de-Senlis_Demande-darrete-municipal.pdf" },
    conseils: [
      { titre: "Repérez l'itinéraire du camion", texte: "Dans la vieille ville, un petit véhicule qui fait la navette est parfois plus rapide qu'un grand camion garé loin." },
      { titre: "Protégez les meubles des pavés", texte: "Les secousses d'un chariot sur les pavés abîment les objets fragiles. Vaisselle et miroirs se portent à la main." },
    ],
    faq: [
      { q: "Quand faut-il demander l'arrêté à Senlis ?", r: "Quinze jours ouvrables avant, soit environ trois semaines. Le plus simple est de le faire dès que la date est fixée." },
      { q: "Un déménagement de Senlis à Paris peut-il se faire en une journée ?", r: "Souvent, oui, pour un appartement : la route fait environ 50 km. Le volume et les étages comptent plus que la distance." },
    ],
    voisines: ["creil", "compiegne", "paris"],
  },
  {
    dept: "60", city: "compiegne", nom: "Compiègne", a: "à Compiègne", region: "Hauts-de-France",
    description: "Déménagement à Compiègne : demande 10 jours ouvrés avant, pièces à fournir et accès au centre. Volume en visio et devis gratuit.",
    intro: [
      "À Compiègne, le centre ancien autour de l'hôtel de ville demande de réserver la place du camion. Dans les quartiers résidentiels et près de la forêt, les maisons ont souvent un garage, une cave ou un jardin, donc un volume plus grand que prévu.",
      "La ville se trouve à environ 85 km de Paris et 150 km de Lille : un départ dans l'une ou l'autre direction s'organise facilement.",
    ],
    delai: "10 jours ouvrés avant, au minimum",
    regles: [
      "La demande se dépose en ligne au moins 10 jours ouvrés avant la date.",
      "Un dossier en retard ou incomplet n'est pas accepté.",
      "En cas d'annulation, il faut prévenir par écrit au moins 72 heures avant, sinon l'arrêté est facturé.",
    ],
    source: { label: "Ville de Compiègne", url: "https://demarches.agglo-compiegne.fr/demenagement-emmenagement" },
    conseils: [
      { titre: "Comptez le jardin et le garage", texte: "Tondeuse, vélos, établi et salon de jardin prennent vite plusieurs mètres cubes." },
      { titre: "Vérifiez la commune", texte: "Margny-lès-Compiègne, de l'autre côté de l'Oise, est une autre commune : la demande se fait auprès de sa mairie." },
    ],
    faq: [
      { q: "Que se passe-t-il si j'annule mon déménagement ?", r: "Prévenez la mairie par écrit au moins 72 heures avant. Passé ce délai, l'arrêté vous est facturé." },
      { q: "Organisez-vous les départs vers Lille ou Paris ?", r: "Oui. Lille est à environ 150 km et Paris à 85 km. Indiquez les deux adresses dans le formulaire pour recevoir un devis complet." },
    ],
    voisines: ["senlis", "creil", "lille"],
  },
  {
    dept: "60", city: "creil", nom: "Creil", a: "à Creil", region: "Hauts-de-France",
    description: "Déménagement à Creil : demande 10 jours avant, place avec ou sans barrières, appartements et maisons. Volume en visio et devis gratuit.",
    intro: [
      "Creil s'étend entre la vallée de l'Oise et le plateau. En bas, près de la gare et du centre, les rues sont plus serrées. Sur les hauteurs, les résidences ont des parkings, mais aussi des étages et des ascenseurs à vérifier.",
      "Beaucoup d'habitants travaillent à Paris, à une soixantaine de kilomètres. Un déménagement entre les deux se fait souvent dans la journée.",
    ],
    delai: "10 jours avant, au minimum",
    regles: [
      "Le formulaire d'occupation du domaine public est à envoyer à la mairie au moins 10 jours avant.",
      "On peut demander une place avec ou sans barrières. Ce service est payant.",
      "L'immatriculation du camion ou le nom de la société est à indiquer.",
    ],
    source: { label: "Ville de Creil", url: "https://www.creil.fr/files/creil-pratique/FORMULAIRE-ODP.pdf" },
    conseils: [
      { titre: "Prévenez le bailleur", texte: "Dans une résidence, demandez si l'ascenseur peut être réservé et où le camion a le droit de se garer." },
      { titre: "Vérifiez la commune", texte: "Nogent-sur-Oise, Montataire et Saint-Maximin touchent Creil, mais chaque mairie a sa propre démarche." },
    ],
    faq: [
      { q: "Peut-on avoir des barrières pour garder la place ?", r: "Oui, le formulaire de la Ville le propose. Le service est payant : demandez le tarif à la mairie." },
      { q: "Quel volume prévoir pour un appartement à Creil ?", r: "Cela dépend de vos meubles plus que de la surface. Donnez une première estimation dans le formulaire : elle est vérifiée ensuite en visio." },
    ],
    voisines: ["senlis", "compiegne", "paris"],
  },
  {"dept": "34", "city": "montpellier", "nom": "Montpellier", "a": "à Montpellier", "region": "Occitanie", "description": "Déménagement à Montpellier : demande 12 jours avant, accès à l'Écusson piéton. Volume estimé en visio et devis gratuit.", "intro": ["Le centre de Montpellier, l'Écusson, est en grande partie piéton. Ses ruelles médiévales et ses hôtels particuliers sont superbes, mais un camion n'y circule pas librement.", "À Antigone, à Port Marianne ou aux Beaux-Arts, l'accès est plus facile. Beaucoup d'étudiants changent de logement entre juin et septembre : réservez tôt pour cette période."], "delai": "12 jours avant, au minimum", "regles": ["Le formulaire en ligne doit être rempli au moins 12 jours avant la date.", "Le déménagement ne peut pas dépasser trois jours de suite.", "La Ville ne pose pas les panneaux et ne garde pas la place : c'est au demandeur de le faire.", "L'autorisation ne dispense pas de payer le stationnement."], "source": {"label": "Ville de Montpellier", "url": "https://montpellier.eservices.montpellier3m.fr/occupation-du-domaine-public/autorisation-de-stationnement/"}, "conseils": [{"titre": "Adresse dans l'Écusson", "texte": "L'accès aux rues piétonnes fait l'objet d'un autre formulaire, réservé aux véhicules de moins de 7,5 tonnes."}, {"titre": "Appartement étudiant", "texte": "Pour un studio, un petit volume en groupage peut suffire. Donnez vos dates possibles plutôt qu'un seul jour."}], "faq": [{"q": "Un camion peut-il entrer dans l'Écusson ?", "r": "Oui avec une autorisation, s'il pèse moins de 7,5 tonnes. Au-delà, il faut prévoir un véhicule plus petit ou un portage."}, {"q": "Quand déménager à Montpellier ?", "r": "Évitez si possible la fin août et le début septembre, au moment de la rentrée étudiante."}], "voisines": ["nimes", "marseille", "toulouse"]},
  {"dept": "06", "city": "cannes", "nom": "Cannes", "a": "à Cannes", "region": "Provence-Alpes-Côte d'Azur", "description": "Déménagement à Cannes : demande 15 jours avant, pas d'intervention le dimanche, accès au centre et au Suquet. Devis gratuit après visio.", "intro": ["À Cannes, c'est le calendrier qui commande. Pendant les festivals et les congrès, circuler et stationner dans le centre devient difficile. Vérifiez les dates des grands événements avant de fixer la vôtre.", "Le Suquet a des rues étroites et en pente. Sur la Croisette et dans les résidences, il faut souvent s'accorder avec le gardien ou le syndic."], "delai": "15 jours calendaires avant, au minimum", "regles": ["La demande se fait en ligne, au moins 15 jours avant, week-ends et jours fériés compris.", "Une demande tardive ou incomplète vaut refus.", "Les interventions sont interdites les dimanches et jours fériés, et pendant certaines périodes fixées par arrêté.", "Un véhicule de plus de 3,5 tonnes est toujours concerné par la demande."], "source": {"label": "Ville de Cannes", "url": "https://demarches-vosdemarches.cannes.com/mes-travaux/circulation-occupation-du-domaine-public-stationnement-1/"}, "conseils": [{"titre": "Consultez l'agenda des événements", "texte": "Le Festival, en mai, et les grands congrès changent les règles de circulation dans le centre."}, {"titre": "Résidence avec gardien", "texte": "Demandez les heures autorisées, l'accès au parking et la hauteur maximale de l'entrée."}], "faq": [{"q": "Peut-on déménager un dimanche à Cannes ?", "r": "Non si vous avez besoin de la voie publique : la Ville n'autorise pas les interventions les dimanches et jours fériés."}, {"q": "Faut-il éviter la période du Festival ?", "r": "Oui, si vous avez le choix. Le centre est très fréquenté et les autorisations peuvent être suspendues."}], "voisines": ["nice", "toulon", "marseille"]},
  {"dept": "35", "city": "rennes", "nom": "Rennes", "a": "à Rennes", "region": "Bretagne", "description": "Déménagement à Rennes : demande 5 jours ouvrés avant, panneaux 48 heures avant, centre ancien. Volume estimé en visio et devis gratuit.", "intro": ["Rennes a gardé un centre ancien avec des maisons à pans de bois. Escaliers penchés, plafonds bas et planchers irréguliers : les grands meubles y passent rarement sans être démontés.", "À Villejean, à Beauregard ou à la Courrouze, les immeubles plus récents ont des ascenseurs et des accès plus simples."], "delai": "5 jours ouvrés avant, au minimum", "regles": ["La demande se fait en ligne, 5 jours ouvrés avant la date. Samedi, dimanche et jours fériés ne comptent pas.", "Il faut poser les panneaux d'interdiction de stationner au moins 48 heures avant.", "Prévoyez autant de panneaux que de places demandées."], "source": {"label": "Rennes, Ville et Métropole", "url": "https://demarches.metropole.rennes.fr/sinstaller-a-rennes/"}, "conseils": [{"titre": "Repérez les bornes et potelets", "texte": "S'ils bloquent l'accès, demandez à la mairie comment les faire retirer avant le jour J."}, {"titre": "Montrez l'escalier en vidéo", "texte": "Dans une maison à pans de bois, c'est lui qui décide de ce qui passe ou non."}], "faq": [{"q": "Le délai est court à Rennes, peut-on s'y prendre au dernier moment ?", "r": "Pour la mairie, une semaine peut suffire. Mais les équipes et les camions se réservent plus tôt, surtout l'été et en fin de mois."}, {"q": "Faut-il un panneau par place ?", "r": "Oui, la Ville demande autant de panneaux que de places réservées."}], "voisines": ["nantes", "angers", "paris"]},
  {"dept": "83", "city": "toulon", "nom": "Toulon", "a": "à Toulon", "region": "Provence-Alpes-Côte d'Azur", "description": "Déménagement à Toulon : arrêté à demander 10 à 15 jours ouvrés avant, panneaux à votre charge. Volume estimé en visio et devis gratuit.", "intro": ["Toulon s'étire entre la mer et le mont Faron. En basse ville, les rues sont étroites et en partie piétonnes. Au Mourillon, le stationnement est difficile dès les beaux jours. Sur les pentes du Faron, ce sont les virages et les portails qui posent question.", "La ville accueille aussi beaucoup de familles de la Marine, avec des mutations souvent fixées à date précise. Mieux vaut lancer la demande dès que la date est connue."], "delai": "10 à 15 jours ouvrés avant", "regles": ["L'arrêté municipal demande un délai de 10 à 15 jours ouvrés.", "Les panneaux sont à poser 48 heures avant, avec l'arrêté collé dessus.", "La police municipale doit constater la pose.", "La Ville ne fournit pas les panneaux. En zone payante, elle indique 2,50 € par jour et par place."], "source": {"label": "Ville de Toulon", "url": "https://demarches.toulon.fr/infos_demarches/deplacement/utilisation-daires-de-stationnement-publiques-lors-de-travaux-ou-de-demenagements/"}, "conseils": [{"titre": "Allez chercher l'arrêté", "texte": "La Ville ne l'envoie pas toujours : il faut le demander au moins 72 heures avant."}, {"titre": "Mutation professionnelle", "texte": "Demandez à votre employeur s'il exige plusieurs devis, et sous quelle forme."}], "faq": [{"q": "Où trouver les panneaux à Toulon ?", "r": "Chez un loueur de matériel ou auprès de votre déménageur. La Ville n'en fournit pas."}, {"q": "La basse ville est-elle accessible en camion ?", "r": "Une partie est piétonne et suit une démarche à part. Donnez l'adresse exacte pour que l'accès soit vérifié."}], "voisines": ["marseille", "cannes", "nice"]},
  {"dept": "42", "city": "saint-etienne", "nom": "Saint-Étienne", "a": "à Saint-Étienne", "region": "Auvergne-Rhône-Alpes", "description": "Déménagement à Saint-Étienne : demande 12 jours avant, panneaux posés par la Ville pour 45 €. Volume en visio et devis gratuit.", "intro": ["Saint-Étienne est bâtie sur des collines, et cela se sent le jour du déménagement : rues en pente, entrées en contrebas et immeubles anciens sans ascenseur.", "La ville propose un service pratique et rare : elle peut poser elle-même les panneaux et garantir que la place sera libre."], "delai": "12 jours avant, au minimum", "regles": ["La demande se fait en ligne, 12 jours avant la date.", "Pour 45 €, la Ville pose les panneaux sur 20 mètres et neutralise les places.", "Sans cette option, elle prête un panneau en carton, mais ne garantit pas la place.", "Départ et arrivée dans la ville : il faut deux demandes."], "source": {"label": "Ville de Saint-Étienne", "url": "https://connect.saint-etienne.fr/demarche/137/4"}, "conseils": [{"titre": "Rue en pente", "texte": "Le hayon du camion doit pouvoir s'ouvrir à plat. Signalez la pente pour choisir le bon emplacement."}, {"titre": "Comparez les 45 €", "texte": "Une place occupée le matin du départ coûte vite plus cher en temps d'attente."}], "faq": [{"q": "L'option à 45 € est-elle utile ?", "r": "Oui dans une rue où il est difficile de se garer : c'est la seule qui permet à la police municipale d'intervenir."}, {"q": "Déménagez-vous entre Saint-Étienne et Lyon ?", "r": "Oui. Les deux villes sont proches : l'essentiel du temps est consacré au chargement et au déchargement."}], "voisines": ["lyon", "clermont-ferrand", "grenoble"]},
  {"dept": "76", "city": "le-havre", "nom": "Le Havre", "a": "au Havre", "region": "Normandie", "description": "Déménagement au Havre : demande 3 semaines avant, immeubles Perret et ville haute. Volume estimé en visio et devis gratuit.", "intro": ["Le centre reconstruit par Auguste Perret a un avantage : de larges avenues et des immeubles réguliers. L'accès du camion y est plus simple que dans beaucoup de centres anciens.", "La ville haute et Sainte-Adresse, elles, sont en pente, avec des escaliers extérieurs et des jardins en terrasse. Et partout, le vent de mer peut gêner un monte-meuble."], "delai": "3 semaines avant, au minimum", "regles": ["La demande d'occupation du domaine public se fait en ligne, au moins trois semaines avant la date.", "Elle concerne les travaux, mais aussi les déménagements."], "source": {"label": "Ville du Havre", "url": "https://lehavre.fr/services-au-quotidien/commerces-entreprises/demande-doccupation-du-domaine-public"}, "conseils": [{"titre": "Prévoyez le vent", "texte": "Avec un monte-meuble, gardez une solution de repli par l'escalier ou une autre date possible."}, {"titre": "Escaliers extérieurs", "texte": "Comptez les marches entre la rue et la porte : elles sont souvent oubliées dans la demande de devis."}], "faq": [{"q": "Pourquoi s'y prendre trois semaines avant ?", "r": "C'est le délai minimum annoncé par la Ville. C'est l'un des plus longs parmi les grandes villes : faites cette démarche en premier."}, {"q": "Le Havre – Paris se fait-il en une journée ?", "r": "Souvent, oui, pour un appartement. Les deux villes sont à un peu plus de deux heures de route."}], "voisines": ["paris", "rennes", "lille"]},
  {"dept": "38", "city": "grenoble", "nom": "Grenoble", "a": "à Grenoble", "region": "Auvergne-Rhône-Alpes", "description": "Déménagement à Grenoble : demande 15 jours ouvrés avant, panneaux posés par la Ville. Volume estimé en visio et devis gratuit.", "intro": ["Grenoble est une ville plate au milieu des montagnes. En ville, la difficulté vient surtout de la densité et des zones à circulation limitée. Dès qu'on monte vers les communes voisines, les routes et la météo entrent en jeu.", "En hiver, une adresse en altitude demande une marge sur la date : une route enneigée peut arrêter un camion."], "delai": "15 jours ouvrés avant, au minimum", "regles": ["La demande est obligatoire au plus tard 15 jours ouvrés avant la date.", "L'autorisation est payante. Elle comprend le stationnement et la pose des panneaux par la Ville.", "Un changement ou une annulation se signale au moins 8 jours ouvrés avant, sinon l'autorisation est facturée.", "Les zones piétonnes suivent une autre démarche."], "source": {"label": "Ville de Grenoble", "url": "https://www.grenoble.fr/demarche/1270/659-demander-une-autorisation-de-stationnement-pour-travaux-ou-demenagement.htm"}, "conseils": [{"titre": "Ne posez pas vos propres panneaux", "texte": "La Ville s'en charge. Une pose sans autorisation est verbalisée."}, {"titre": "Adresse en montagne", "texte": "Indiquez l'altitude, l'état de la route et la place disponible pour manœuvrer."}], "faq": [{"q": "Quand faire la demande à Grenoble ?", "r": "Quinze jours ouvrés, soit trois semaines pleines. Ajoutez une marge autour des fêtes et des ponts."}, {"q": "Peut-on déménager en montagne l'hiver ?", "r": "Oui, avec une date souple et un véhicule adapté. L'accès doit être vérifié la veille."}], "voisines": ["lyon", "saint-etienne", "nice"]},
  {"dept": "21", "city": "dijon", "nom": "Dijon", "a": "à Dijon", "region": "Bourgogne-Franche-Comté", "description": "Déménagement à Dijon : demande en ligne 15 jours avant, centre piéton et cours intérieures. Volume estimé en visio et devis gratuit.", "intro": ["Le cœur de Dijon est largement piéton, avec des hôtels particuliers organisés autour d'une cour. Le camion reste donc souvent à l'extérieur, et les meubles traversent le porche à la main.", "La ville est bien placée, sur l'axe entre Paris et Lyon. C'est une étape naturelle pour les transports partagés."], "delai": "15 jours avant, au minimum", "regles": ["Toute demande se fait au moins 15 jours avant.", "La démarche en ligne couvre les départs de Dijon et les arrivées à Dijon.", "Elle concerne les particuliers comme les entreprises."], "source": {"label": "Ville de Dijon", "url": "https://eservices.dijon.fr/Pages/ODP/moving"}, "conseils": [{"titre": "Mesurez la distance de portage", "texte": "De la porte au camion, en passant par la cour : au-delà de quelques dizaines de mètres, cela change le devis."}, {"titre": "Profitez de l'axe Paris – Lyon", "texte": "Avec des dates souples, le groupage est plus facile à organiser sur cette route."}], "faq": [{"q": "Comment accéder au centre piéton de Dijon ?", "r": "L'accès aux rues piétonnes demande une autorisation. Précisez-le dans votre demande à la mairie."}, {"q": "Le groupage est-il possible depuis Dijon ?", "r": "Oui, si un transport passe par la ville à vos dates. Donnez une période plutôt qu'un jour fixe."}], "voisines": ["lyon", "paris", "strasbourg"]},
  {"dept": "49", "city": "angers", "nom": "Angers", "a": "à Angers", "region": "Pays de la Loire", "description": "Déménagement à Angers : demande au moins 15 jours avant, 3 à 4 semaines conseillées, tramway. Volume en visio et devis gratuit.", "intro": ["À Angers, la mairie donne un conseil simple : ne pas attendre le délai minimum. Quinze jours sont obligatoires, mais trois à quatre semaines sont recommandées.", "Du centre ancien autour du château à la Doutre, les maisons d'ardoise et de tuffeau ont souvent des escaliers à vis. Dans les quartiers récents, le tramway est le principal point à vérifier."], "delai": "15 jours avant, 3 à 4 semaines conseillées", "regles": ["La réservation se demande en ligne au moins 15 jours avant.", "Les panneaux se posent 7 jours avant en secteur gratuit, 48 heures avant en secteur payant.", "Près du tramway, une autorisation supplémentaire est à demander au moins 14 jours avant.", "Certaines dates sont impossibles, par exemple pendant la braderie."], "source": {"label": "Ville d'Angers", "url": "https://www.angers.fr/services-demarches/demarches-pour-les-particuliers/demenagement/index.html"}, "conseils": [{"titre": "Escalier à vis", "texte": "Mesurez sa largeur au point le plus serré. Un matelas se plie un peu, une armoire non."}, {"titre": "Tramway devant l'immeuble", "texte": "Signalez-le dès le premier contact : un monte-meuble près de la ligne demande un accord à part."}], "faq": [{"q": "Quand poser les panneaux à Angers ?", "r": "Sept jours avant si la rue est gratuite, 48 heures avant si elle est payante."}, {"q": "Angers – Paris se fait-il en une journée ?", "r": "C'est possible pour un petit volume, avec environ trois heures de route. Pour une maison, prévoyez deux jours."}], "voisines": ["nantes", "rennes", "paris"]},
  {"dept": "30", "city": "nimes", "nom": "Nîmes", "a": "à Nîmes", "region": "Occitanie", "description": "Déménagement à Nîmes : demande 10 jours ouvrés avant, accès à l'Écusson et dates de féria. Volume estimé en visio et devis gratuit.", "intro": ["Le centre de Nîmes, autour des arènes, est un secteur à accès réglementé. Les rues y sont étroites et les façades anciennes ne permettent pas toujours d'installer un monte-meuble.", "Deux choses sont à surveiller sur le calendrier : les férias, qui ferment une partie du centre, et les fortes chaleurs d'été, qui obligent à commencer tôt."], "delai": "10 jours ouvrés avant, parfois 15", "regles": ["La demande se fait au moins 10 jours ouvrés avant. Le délai passe à 15 jours si un contrôleur doit se déplacer.", "Quand une entreprise réalise le déménagement, c'est elle qui fait la demande.", "L'arrêté doit être affiché au moins 48 heures avant."], "source": {"label": "Ville de Nîmes", "url": "https://mes-demarches.nimes.fr/fiche/122/"}, "conseils": [{"titre": "Vérifiez les dates de féria", "texte": "À la Pentecôte et en septembre, le centre est très difficile d'accès."}, {"titre": "Commencez tôt l'été", "texte": "Bougies, plantes et appareils électroniques supportent mal un camion en plein soleil."}], "faq": [{"q": "Qui fait la demande à la mairie de Nîmes ?", "r": "L'entreprise de déménagement, si vous en choisissez une. C'est la règle indiquée par la Ville."}, {"q": "Peut-on déménager pendant la féria ?", "r": "Hors du centre, oui. Dans le centre, choisissez une autre date."}], "voisines": ["montpellier", "marseille", "aix-en-provence"]},
  {"dept": "13", "city": "aix-en-provence", "nom": "Aix-en-Provence", "a": "à Aix-en-Provence", "region": "Provence-Alpes-Côte d'Azur", "description": "Déménagement à Aix-en-Provence : demande 5 jours ouvrables avant, centre ancien et quartier Mazarin. Visio et devis gratuit.", "intro": ["Le vieil Aix et le quartier Mazarin ont peu changé depuis des siècles : rues étroites, portes hautes, escaliers en pierre. C'est magnifique à habiter, plus délicat à meubler.", "Autour de la ville, les maisons et les bastides posent la question inverse : beaucoup de place, mais des chemins privés où un grand camion ne passe pas toujours."], "delai": "5 jours ouvrables avant, au minimum", "regles": ["La demande se fait en ligne, 5 jours ouvrables avant la date.", "Un dossier incomplet est rejeté.", "La Ville indique une redevance de 33 € par jour et par véhicule ou emplacement de 5 mètres.", "Les panneaux se posent 24 heures avant. Pour un gros déménagement, la Ville peut parfois s'en charger."], "source": {"label": "Ville d'Aix-en-Provence", "url": "https://www.aixenprovence.fr/Demenager-Emmenager"}, "conseils": [{"titre": "Comptez la longueur du camion", "texte": "La redevance se calcule par tranche de 5 mètres : un camion plus court coûte moins cher à garer."}, {"titre": "Chemin privé", "texte": "Mesurez le portail et signalez les branches basses et les demi-tours impossibles."}], "faq": [{"q": "Combien coûte le stationnement d'un camion à Aix ?", "r": "La Ville indique 33 € par jour pour 5 mètres. Un camion de 10 mètres compte donc pour deux emplacements. Tarif relevé en décembre 2026."}, {"q": "Marseille et Aix ont-elles les mêmes démarches ?", "r": "Non. Ce sont deux communes, avec des règles et des formulaires différents."}], "voisines": ["marseille", "toulon", "nimes"]},
  {"dept": "63", "city": "clermont-ferrand", "nom": "Clermont-Ferrand", "a": "à Clermont-Ferrand", "region": "Auvergne-Rhône-Alpes", "description": "Déménagement à Clermont-Ferrand : demande 10 jours ouvrés avant, centre piéton le matin. Volume en visio et devis gratuit.", "intro": ["Le vieux Clermont est construit sur une butte, en pierre de lave. Les rues montent, les escaliers sont anciens, et le secteur piéton s'ouvre surtout le matin.", "La position centrale de la ville aide pour un départ lointain : les autoroutes A71, A75 et A89 mènent vers Paris, Montpellier, Bordeaux et Lyon."], "delai": "10 jours ouvrés avant, au minimum", "regles": ["Le permis de stationnement se demande au moins 10 jours ouvrés avant.", "La signalisation est à la charge du demandeur.", "En zone piétonne, un code d'accès se demande au moins 7 jours ouvrés avant. L'accès se fait de 5 h à 11 h."], "source": {"label": "Ville de Clermont-Ferrand", "url": "https://clermont-ferrand.fr/autorisation-pour-demenagement-et-travaux-sur-la-voie-publique-0"}, "conseils": [{"titre": "Arrivez tôt au centre", "texte": "Avec un accès fermé à 11 h, le camion doit être en place dès le début de la matinée."}, {"titre": "Hiver sur les hauteurs", "texte": "Vers les communes de montagne, vérifiez l'état des routes avant le départ."}], "faq": [{"q": "À quelle heure accéder au centre piéton ?", "r": "La Ville indique un accès de 5 h à 11 h, avec un code à demander à l'avance."}, {"q": "Organisez-vous des départs de Clermont vers Paris ?", "r": "Oui. L'A71 relie directement les deux villes, à environ quatre heures de route."}], "voisines": ["lyon", "saint-etienne", "montpellier"]},
];

export const ville = (city: string) => VILLES.find((v) => v.city === city);
export const villeHref = (v: Ville) => `/demenagement/${v.dept}/${v.city}`;

// Grandes villes affichées en bas de l'accueil, de la plus à la moins peuplée. Un lien apparaît quand la page existe.
export const GRANDES_VILLES = ["Paris", "Marseille", "Lyon", "Toulouse", "Nice", "Nantes", "Montpellier", "Strasbourg", "Bordeaux", "Lille", "Rennes", "Toulon", "Reims", "Saint-Étienne", "Le Havre", "Grenoble", "Dijon", "Angers", "Nîmes", "Clermont-Ferrand", "Aix-en-Provence", "Cannes", "Le Mans", "Brest", "Tours", "Amiens", "Metz", "Perpignan", "Besançon", "Orléans", "Rouen", "Caen", "Nancy", "Limoges"];
