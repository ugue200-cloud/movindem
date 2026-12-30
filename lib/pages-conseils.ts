/** Couleurs d'une page, dérivées du bleu et de l'orange de la marque. Contraste vérifié : au moins 4,5 pour les textes et les boutons. */
export type Theme = { fond: string; texte: string; accent: string; bouton: string };
export type PageConseil = {
  href: string;
  titre: string;
  /** Balise title, sans le nom du site. */
  titreGoogle: string;
  description: string;
  resume: string;
  /** Recherche principale visée : une seule page par recherche. */
  recherche: string;
  /** Largeur de la grande version : 1240, sauf photo plus petite. */
  photo: { nom: string; largeur?: number; hauteur: number; alt: string; /** Photo pas encore fournie : cadre d'attente, et page cachée de Google. */ manquante?: true };
  theme: Theme;
  misAJour: string;
  faq: { q: string; r: string }[];
};

export const PAGES_CONSEILS = {
  devis: {
    href: "/conseils/devis-demenagement-en-ligne",
    titre: "Votre devis de déménagement en ligne, étape par étape",
    titreGoogle: "Devis de déménagement en ligne : les étapes",
    description: "Comment obtenir un devis de déménagement en ligne : le formulaire, l'appel en visio pour le volume, le document à relire, puis la signature.",
    resume: "Du formulaire à la signature : ce que l'on vous demande, et ce qu'il faut relire avant de dire oui.",
    recherche: "devis déménagement en ligne",
    photo: { nom: "devis-demenagement-en-ligne", hauteur: 827, alt: "Un couple assis entre des cartons MOVINDEM regarde un téléphone" },
    theme: { fond: "#EEF3FF", texte: "#06245A", accent: "#FF6200", bouton: "#06245A" },
    misAJour: "2026-12-29",
    faq: [
      { q: "La demande de devis m'engage-t-elle ?", r: "Non. Remplir le formulaire est gratuit et ne vous engage à rien. Vous êtes engagé seulement si vous signez le devis." },
      { q: "Je ne connais pas mon volume. Puis-je faire la demande ?", r: "Oui. Le volume est facultatif dans le formulaire. Un conseiller le calcule avec vous pendant l'appel en visio." },
      { q: "Ma date n'est pas encore fixée. Que faire ?", r: "Laissez la date vide ou indiquez la plus probable. Précisez ensuite au conseiller si vous pouvez avancer ou reculer de quelques jours." },
      { q: "Et si j'ajoute un meuble après avoir signé ?", r: "Prévenez-nous tout de suite. Un meuble en plus peut changer le volume, donc le camion et le prix. Mieux vaut le savoir avant le jour du départ." },
    ],
  },
  camion: {
    href: "/conseils/quel-camion-pour-demenager",
    titre: "Quel camion pour déménager ?",
    titreGoogle: "Quel camion pour déménager un T2, T3 ou T4 ?",
    description: "12, 14 ou 20 m³ : quel camion choisir pour déménager un studio, un T2, un T3 ou un T4, et pourquoi le poids compte autant que la place.",
    resume: "Du studio à la maison : la bonne taille de camion, et le piège du poids que beaucoup découvrent trop tard.",
    recherche: "quel camion pour déménager",
    photo: { nom: "quel-camion-pour-demenager", hauteur: 827, alt: "Deux déménageurs portent des cartons MOVINDEM dans un logement vide" },
    theme: { fond: "#FF6200", texte: "#06245A", accent: "#06245A", bouton: "#FFFFFF" },
    misAJour: "2026-12-29",
    faq: [
      { q: "Quel camion pour déménager un T2 ?", r: "Un fourgon de 12 à 14 m³ suffit souvent. Si vous avez une cave pleine, un grand canapé d'angle ou beaucoup de cartons, regardez plutôt un 20 m³." },
      { q: "Quel camion pour déménager un T3 ?", r: "Un T3 peu meublé peut entrer dans un 14 m³. Pour un T3 familial, un 20 m³ est plus sûr. Vérifiez aussi le poids, pas seulement la place." },
      { q: "Peut-on conduire un 20 m³ avec le permis B ?", r: "Oui, si son poids maximum autorisé, camion chargé, ne dépasse pas 3,5 tonnes. Les loueurs demandent souvent plusieurs années de permis en plus." },
      { q: "Faut-il un camion avec hayon ?", r: "Il aide beaucoup pour un frigo, un lave-linge ou un gros meuble. Le hayon ajoute du poids au camion : vérifiez la charge qu'il vous reste." },
    ],
  },
  preavis: {
    href: "/conseils/preavis-et-etat-des-lieux",
    titre: "Préavis et état des lieux : quitter son logement sans mauvaise surprise",
    titreGoogle: "Préavis et état des lieux de sortie : le guide",
    description: "Préavis d'un ou trois mois, lettre au propriétaire, état des lieux de sortie et retour du dépôt de garantie : les règles à connaître avant de partir.",
    resume: "Un mois ou trois ? Quand part le délai ? Et comment récupérer son dépôt de garantie.",
    recherche: "préavis et état des lieux de sortie",
    photo: { nom: "preavis-et-etat-des-lieux", hauteur: 827, alt: "Un couple assis par terre discute devant un mur de cartons MOVINDEM" },
    theme: { fond: "#FFFFFF", texte: "#06245A", accent: "#FF6200", bouton: "#06245A" },
    misAJour: "2026-12-29",
    faq: [
      { q: "Le préavis part-il du jour où j'envoie la lettre ?", r: "Non. Avec une lettre recommandée, il part du jour où le propriétaire la reçoit. Remise en main propre contre signature, elle compte dès ce jour-là." },
      { q: "Puis-je donner mon préavis par e-mail ?", r: "Un simple e-mail ne suffit pas. Il faut une lettre recommandée avec avis de réception, une remise en main propre contre signature ou un acte de commissaire de justice." },
      { q: "Dois-je payer le loyer si je pars avant la fin ?", r: "Oui, jusqu'à la fin du préavis. L'exception : un nouveau locataire s'installe avant, avec l'accord du propriétaire." },
      { q: "Puis-je utiliser le dépôt de garantie pour payer le dernier loyer ?", r: "Non. Le dernier loyer se paie normalement, et le dépôt est rendu après la remise des clés." },
      { q: "Que faire si le propriétaire ne vient pas à l'état des lieux ?", r: "Un commissaire de justice peut établir le constat. Son coût est alors partagé en deux entre vous et le propriétaire." },
    ],
  },
  enfants: {
    href: "/conseils/demenager-avec-enfants",
    titre: "Déménager avec des enfants, sans larmes ni oubli",
    titreGoogle: "Déménager avec des enfants : conseils et école",
    description: "Préparer un enfant au déménagement selon son âge, changer d'école en trois étapes et organiser le jour J : les conseils et les démarches officielles.",
    resume: "Les bons mots selon l'âge, le changement d'école en trois étapes et le jour J.",
    recherche: "déménager avec des enfants",
    photo: { nom: "demenager-avec-enfants", hauteur: 908, alt: "Une petite fille sourit dans un carton MOVINDEM pendant que ses parents emballent la vaisselle" },
    theme: { fond: "#FFF1E3", texte: "#1B3A73", accent: "#FF6200", bouton: "#06245A" },
    misAJour: "2026-12-29",
    faq: [
      { q: "Quand annoncer le déménagement à un enfant ?", r: "Dès que c'est sûr. Pour un petit, reliez la date à un repère simple, comme un anniversaire ou les vacances. Un adolescent préfère le savoir tout de suite." },
      { q: "Vaut-il mieux déménager pendant les vacances scolaires ?", r: "C'est plus simple pour l'école, mais ces dates sont très demandées. En cours d'année, l'enfant rencontre tout de suite sa nouvelle classe." },
      { q: "Peut-il rester dans son école actuelle ?", r: "Parfois, en maternelle et en élémentaire, après un déménagement dans une autre commune. Demandez les conditions à la mairie avant de l'inscrire ailleurs." },
      { q: "Faut-il le faire garder le jour J ?", r: "Pour un jeune enfant, c'est le plus sûr. Sinon, un adulte s'occupe de lui, dans une pièce déjà vide et loin du passage." },
    ],
  },
  trier: {
    href: "/conseils/trier-avant-de-demenager",
    titre: "Trier avant de déménager : garder, donner, vendre ou jeter",
    titreGoogle: "Trier avant de déménager : garder, donner, jeter",
    description: "Trier avant un déménagement sans y passer des semaines : trois questions par objet, l'ordre des pièces, et qui reprend meubles et appareils.",
    resume: "Trois questions pour décider, l'ordre des pièces, et qui reprend vos vieux meubles.",
    recherche: "trier avant de déménager",
    photo: { nom: "trier-avant-de-demenager", largeur: 832, hauteur: 1247, alt: "Une personne penchée dans une pile de cartons MOVINDEM cherche un objet" },
    theme: { fond: "#E9EEF8", texte: "#0E2A5E", accent: "#FF7417", bouton: "#06245A" },
    misAJour: "2026-12-29",
    faq: [
      { q: "Combien de temps avant faut-il commencer à trier ?", r: "Deux mois avant, c'est confortable : une pièce par week-end. Si vous avez moins de temps, commencez par la cave et les gros meubles." },
      { q: "Peut-on laisser des meubles sur le trottoir ?", r: "Pas sans l'accord de la commune. Demandez à la mairie s'il existe un service des encombrants, et à quelle date il passe." },
      { q: "Faut-il trier avant de demander un devis ?", r: "Non, demandez-le sans attendre. Dites simplement au conseiller ce que vous n'emportez pas, pour qu'il ne le compte pas." },
      { q: "Que faire des produits dangereux ?", r: "Peinture, solvants, piles ou bouteilles de gaz ne vont ni à la poubelle ni dans un carton. Demandez à votre déchèterie ce qu'elle accepte." },
    ],
  },
  erreurs: {
    href: "/conseils/erreurs-a-eviter",
    titre: "10 erreurs à éviter pour son déménagement",
    titreGoogle: "Déménagement : les 10 erreurs à éviter",
    description: "Volume deviné, place du camion oubliée, cartons trop lourds, livraison signée trop vite : dix erreurs de déménagement, et quoi faire à la place.",
    resume: "Dix pièges qui coûtent du temps ou de l'argent, avec la bonne solution à chaque fois.",
    recherche: "erreurs à éviter déménagement",
    photo: { nom: "erreurs-a-eviter", hauteur: 827, alt: "Une femme au milieu de cartons MOVINDEM renversés" },
    theme: { fond: "#FFF0E0", texte: "#06245A", accent: "#FF6200", bouton: "#06245A" },
    misAJour: "2026-12-29",
    faq: [
      { q: "Quelle est l'erreur qui coûte le plus de temps ?", r: "Souvent, la place du camion. S'il se gare loin, chaque carton fait un trajet en plus, à l'aller comme au retour." },
      { q: "Faut-il vider les commodes avant le départ ?", r: "Oui pour le lourd et le fragile. Pour du linge léger, demandez à l'équipe : cela dépend du meuble et de l'escalier." },
      { q: "Que faire si je découvre un dégât à la livraison ?", r: "Écrivez-le sur le bon de livraison avant de signer : quel objet, quel dégât, à quel endroit. Ajoutez des photos et prévenez l'entreprise tout de suite." },
      { q: "Quel jour choisir pour déménager ?", r: "Un jour de semaine en milieu de mois est souvent plus facile à réserver qu'un samedi ou une fin de mois." },
    ],
  },
  canape: {
    href: "/conseils/mon-canape-va-t-il-passer",
    titre: "Mon canapé va-t-il passer ?",
    titreGoogle: "Mon canapé va-t-il passer la porte ? Le test",
    description: "Canapé, porte, couloir : entrez vos mesures et voyez si le meuble tourne ou se bloque. Où mesurer, quoi démonter, et quand passer par la fenêtre.",
    resume: "Entrez vos mesures : le meuble tourne dans le couloir sous vos yeux, ou se bloque.",
    recherche: "canapé passe pas la porte",
    photo: { nom: "mon-canape-va-t-il-passer", largeur: 1200, hauteur: 800, alt: "Deux déménageurs MOVINDEM font passer un fauteuil du camion vers l'entrée d'une maison" },
    theme: { fond: "#E4ECFF", texte: "#0B1E4F", accent: "#FF7A1A", bouton: "#06183F" },
    misAJour: "2026-12-29",
    faq: [
      { q: "Quelle largeur de porte faut-il pour un canapé ?", r: "Il n'y a pas une seule réponse. Comparez la plus petite face du canapé avec le passage libre, porte ouverte. Gardez quelques centimètres pour les mains et les protections." },
      { q: "Le test est-il fiable à 100 % ?", r: "Non, c'est une estimation. Il compte un virage à angle droit au bout du couloir et un plafond à 2,50 m. Il ne connaît ni la rampe, ni le radiateur, ni l'escalier." },
      { q: "Peut-on démonter un canapé ?", r: "Souvent les pieds, parfois les accoudoirs ou le dossier. Regardez dessous et cherchez la notice avant de forcer : certains modèles sont collés et agrafés." },
      { q: "Comment mesurer un canapé d'angle ?", r: "Séparez d'abord les modules, puis mesurez chacun comme un meuble à part. C'est le plus grand module qui décide." },
      { q: "Et si le meuble ne passe pas non plus par la fenêtre ?", r: "Il reste le démontage par un professionnel, ou la vente avant le départ. Mieux vaut le savoir avant le jour J qu'avec le camion devant la porte." },
    ],
  },
  apres: {
    href: "/conseils/apres-demenagement-demarches",
    titre: "Après le déménagement : les démarches à ne pas oublier",
    titreGoogle: "Après un déménagement : démarches et délais",
    description: "Carte grise, assurance, école, impôts, courrier : les démarches après un déménagement, avec vos dates limites et les sources officielles.",
    resume: "Qui prévenir, dans quel délai, et ce qui se règle en une seule fois en ligne.",
    recherche: "démarches après déménagement",
    photo: { nom: "apres-demenagement-demarches", hauteur: 827, alt: "Un couple souriant ouvre un carton MOVINDEM dans son nouveau salon" },
    theme: { fond: "#FFF4EC", texte: "#06245A", accent: "#FF6200", bouton: "#06245A" },
    misAJour: "2026-12-29",
    faq: [
      { q: "Le changement d'adresse sur la carte grise est-il payant ?", r: "Non pour les trois premiers changements sur la même carte : vous recevez une étiquette à coller. Au quatrième, une nouvelle carte est faite et l'envoi coûte 2,76 €. Un professionnel peut ajouter son tarif." },
      { q: "Dois-je refaire ma carte d'identité ou mon permis ?", r: "Non. Changer l'adresse sur la carte d'identité, le passeport ou le permis de conduire n'est pas obligatoire." },
      { q: "Jusqu'à quand s'inscrire pour voter à la présidentielle de 2027 ?", r: "Si vous déménagez avant le 12 mars 2027, inscrivez-vous dans votre nouvelle commune au plus tard ce jour-là. Des cas particuliers existent, comme une mutation." },
      { q: "Le service en ligne prévient-il tout le monde ?", r: "Non. Il ne prévient ni la mairie, ni La Poste, ni votre assureur, ni votre banque. Ces démarches restent à faire à part." },
    ],
  },
  premier: {
    href: "/conseils/premier-demenagement",
    titre: "Premier déménagement : réussir son premier chez-soi",
    titreGoogle: "Premier déménagement : guide du premier logement",
    description: "Premier appartement : garantie Visale, dépôt, assurance, état des lieux et APL dans le bon ordre, et un studio à meubler pour estimer le volume.",
    resume: "Les étapes dans le bon ordre, et un studio à meubler pour voir ce que vous emportez vraiment.",
    recherche: "premier déménagement",
    photo: { nom: "premier-demenagement", hauteur: 827, alt: "Deux jeunes assis au milieu de cartons MOVINDEM déballent leurs affaires" },
    theme: { fond: "#F0F7FF", texte: "#12326B", accent: "#FF8F33", bouton: "#06245A" },
    misAJour: "2026-12-29",
    faq: [
      { q: "La garantie Visale est-elle gratuite ?", r: "Oui. C'est une caution accordée par Action Logement. Il y a des conditions de loyer et de revenus : faites le test officiel, puis la demande avant de signer le bail." },
      { q: "Un propriétaire peut-il demander de l'argent avant le bail ?", r: "Non. Aucune somme ne peut être réclamée avant la signature du bail. Méfiez-vous d'une annonce qui demande un virement pour réserver une visite." },
      { q: "Quand demander l'APL ?", r: "Dès votre entrée dans le logement. Le droit s'ouvre le mois qui suit la demande : pour une demande en octobre, il commence en novembre et le versement arrive début décembre." },
      { q: "Faut-il un déménageur pour un studio ?", r: "Pas toujours. Avec peu de meubles et des amis, un utilitaire suffit. Un déménageur devient utile avec des étages, de gros meubles ou un long trajet." },
    ],
  },
  budget: {
    href: "/conseils/demenager-pour-reduire-son-cout-de-vie",
    titre: "Déménager pour vivre moins cher : est-ce vraiment rentable ?",
    titreGoogle: "Déménager pour vivre moins cher : le calcul",
    description: "Loyer, transport, travail, prix du déménagement : un petit dessin animé vous explique si changer de ville fait gagner de l'argent.",
    resume: "Un petit dessin animé pour comprendre si on y gagne vraiment.",
    recherche: "déménager pour réduire son coût de la vie",
    photo: { nom: "movindem-demenagement-pouvoir-achat", hauteur: 992, alt: "Immeuble en pierre d'une grande ville au crépuscule, quelques fenêtres allumées" },
    theme: { fond: "#FFF1E6", texte: "#06245A", accent: "#FF6200", bouton: "#06245A" },
    misAJour: "2026-12-29",
    faq: [
      { q: "La vie est-elle vraiment moins chère en province ?", r: "En moyenne, oui. En 2022, l'Insee mesurait des prix 7 % plus élevés en région parisienne qu'en province, surtout à cause des loyers. Une moyenne ne dit rien de votre future ville : comparez les loyers de la commune." },
      { q: "Quelles dépenses augmentent souvent après un départ ?", r: "La voiture, le carburant et le chauffage d'un logement plus grand. Pensez aussi aux trajets pour revoir la famille ou retourner au travail." },
      { q: "Où trouver les loyers d'une commune ?", r: "Le ministère du Logement publie une carte des loyers par commune. Ce sont des estimations tirées d'annonces, charges comprises. Complétez avec les annonces du moment." },
      { q: "Combien coûte un déménagement vers une autre région ?", r: "Cela dépend du volume, de la distance et des accès. Notre page sur les prix donne des moyennes du marché. Seul un devis donne votre prix." },
    ],
  },
  inondations: {
    href: "/conseils/demenager-apres-des-inondations",
    titre: "Inondations à répétition : rester, réparer ou déménager ?",
    titreGoogle: "Déménager après une inondation : le guide",
    description: "Assurance, délais, état des risques : quoi faire après une inondation, et comment vérifier un logement avant de louer ou d'acheter.",
    resume: "Les démarches dans l'ordre, et comment vérifier une adresse avant de s'engager.",
    recherche: "déménager après une inondation",
    photo: { nom: "movindem-demenagement-inondation-france", hauteur: 827, alt: "Maisons colorées alignées au bord d'une rivière calme" },
    theme: { fond: "#E6F3FA", texte: "#06245A", accent: "#FF6200", bouton: "#06245A" },
    misAJour: "2026-12-29",
    faq: [
      { q: "Combien de temps ai-je pour déclarer les dégâts ?", r: "Prévenez votre assureur dès que possible. Pour une catastrophe naturelle, la limite est de 30 jours après la publication de l'arrêté au Journal officiel." },
      { q: "Le propriétaire doit-il me dire que le logement est exposé ?", r: "Dans les zones concernées, oui. Il remet un état des risques dès la première visite, puis l'ajoute au bail. Le document doit avoir moins de 6 mois." },
      { q: "Et si l'état des risques n'a pas été donné ?", r: "Le locataire peut demander au tribunal judiciaire l'annulation du bail ou une baisse de loyer. Commencez par le réclamer par écrit." },
      { q: "Puis-je jeter les meubles abîmés ?", r: "Pas tout de suite. Conservez-les, prenez des photos et faites la liste. Demandez l'accord écrit de l'assureur avant de vous en séparer." },
      { q: "Peut-on déménager des meubles encore humides ?", r: "Mieux vaut les laisser sécher d'abord : l'humidité abîme le reste du chargement. Signalez-les au déménageur pour qu'il les sépare." },
    ],
  },
  chaleur: {
    href: "/conseils/demenager-pour-fuir-la-chaleur",
    titre: "Déménager pour fuir la chaleur : que vérifier avant ?",
    titreGoogle: "Déménager pour fuir la chaleur : que vérifier ?",
    description: "Trop chaud chez vous l'été ? Comparez 15 villes sur la chaleur, le loyer et les études, et sachez quoi vérifier dans un logement avant de partir.",
    resume: "Un dessin animé et une carte qui s'allume pour comparer la chaleur, les loyers et les études.",
    recherche: "déménager à cause de la chaleur",
    photo: { nom: "movindem-demenagement-canicule-france", hauteur: 992, alt: "Façade blanche au volet bleu en plein soleil, avec des plantes sur le rebord" },
    theme: { fond: "#FFF1E6", texte: "#06245A", accent: "#FF6200", bouton: "#06245A" },
    misAJour: "2026-12-29",
    faq: [
      { q: "Existe-t-il une région sans canicule en France ?", r: "Non. Météo-France écrit qu'aucune région n'échappe à la multiplication des vagues de chaleur. Les hausses les plus fortes sont attendues dans le sud. On peut choisir un endroit moins exposé, pas un endroit à l'abri." },
      { q: "Peut-on trouver moins chaud, moins cher et avec une université ?", r: "Certaines villes réunissent les trois, par exemple Brest, Limoges ou Le Havre dans notre comparaison. Il reste à vérifier l'emploi, les écoles, les soins et les risques de l'adresse exacte." },
      { q: "Que regarder dans un logement contre la chaleur ?", r: "Les volets extérieurs, l'isolation du toit, les fenêtres de deux côtés et l'ombre autour. Méfiez-vous des derniers étages mal isolés." },
      { q: "Quel moment choisir pour déménager l'été ?", r: "Tôt le matin, hors alerte de chaleur si vous pouvez. Prévoyez de l'eau et des pauses à l'ombre. Le printemps et l'automne sont plus confortables." },
    ],
  },
  secheresse: {
    href: "/conseils/demenager-face-a-la-secheresse",
    titre: "Sécheresse et maison fissurée : rester ou partir ?",
    titreGoogle: "Sécheresse, fissures : faut-il déménager ?",
    description: "Une fissure après un été sec ? Un dessin animé pour comprendre, les démarches dans l'ordre, l'aide possible et comment vérifier le sol d'une maison.",
    resume: "Pourquoi l'argile fissure les maisons, quoi faire, et comment vérifier un sol avant d'acheter.",
    recherche: "maison fissurée sécheresse déménager",
    photo: { nom: "movindem-demenagement-secheresse-france", hauteur: 992, alt: "Terre dorée craquelée par la sécheresse" },
    theme: { fond: "#FBF1E3", texte: "#06245A", accent: "#FF6200", bouton: "#06245A" },
    misAJour: "2026-12-29",
    faq: [
      { q: "La sécheresse est-elle couverte par l'assurance ?", r: "Oui, avec une assurance habitation multirisque, mais seulement si un arrêté reconnaît la catastrophe naturelle dans votre commune. La franchise est alors de 1 520 €." },
      { q: "Quand faut-il déclarer les fissures ?", r: "Prévenez votre assureur et la mairie dès que vous les voyez. Après la publication de l'arrêté, vous avez au plus 30 jours pour déclarer." },
      { q: "Peut-on vendre une maison fissurée ?", r: "Oui, mais il ne faut rien cacher. L'état des risques est remis dès la première visite et doit avoir moins de 6 mois. Demandez conseil à un notaire." },
      { q: "Une fissure vient-elle toujours de la sécheresse ?", r: "Non. Elle peut venir d'un défaut de construction, d'une fuite ou d'un autre mouvement du sol. Seul un professionnel peut trouver la cause." },
      { q: "Comment savoir si un terrain est argileux ?", r: "Cherchez l'adresse sur Géorisques. Pour un achat, une étude de sol donne une réponse plus précise." },
    ],
  },
  assurances: {
    href: "/conseils/demenager-face-a-la-hausse-des-assurances",
    titre: "Assurance habitation en hausse : l'adresse compte-t-elle ?",
    titreGoogle: "Assurance habitation en hausse : déménager ?",
    description: "Pourquoi l'assurance habitation augmente, ce que l'adresse change, et les questions à poser à l'assureur avant de signer un nouveau logement.",
    resume: "Pourquoi le prix monte, et quoi demander à l'assureur avant de signer un logement.",
    recherche: "hausse assurance habitation déménagement",
    photo: { nom: "movindem-demenagement-assurance-climatique", hauteur: 992, alt: "Maison blanche à volets au bord d'une rivière" },
    theme: { fond: "#F1EDFF", texte: "#06245A", accent: "#FF6200", bouton: "#06245A" },
    misAJour: "2026-12-29",
    faq: [
      { q: "Mon assurance va-t-elle baisser si je déménage ?", r: "Personne ne peut le promettre. Si le risque change, l'assureur peut augmenter ou baisser le prix. Demandez-lui un prix avec la nouvelle adresse avant de signer." },
      { q: "Pourquoi l'assurance habitation augmente-t-elle ?", r: "Entre autres parce que les dégâts du climat augmentent. La part « catastrophes naturelles » est passée de 12 à 20 % du contrat habitation le 1er janvier 2025." },
      { q: "Quand prévenir son assureur d'un déménagement ?", r: "Le plus tôt est le mieux. Un locataire doit le faire au plus tard 15 jours après avoir quitté le logement, par courrier recommandé, papier ou électronique." },
      { q: "Peut-on garder le même contrat ?", r: "Oui, si vous le voulez et si l'assureur accepte. Il ajoute alors un avenant au contrat, avec la nouvelle adresse." },
      { q: "Que faire si un assureur refuse à cause des risques naturels ?", r: "Demandez un refus écrit et interrogez d'autres assureurs. Si le refus vient du risque de catastrophe naturelle, le Bureau central de tarification peut être saisi. Demandez-lui les conditions et le délai." },
    ],
  },
} satisfies Record<string, PageConseil>;

/** Pages construites, pas encore validées ou sans leur photo : absentes de la page Conseils et du plan du site. */
export const PAGES_EN_ATTENTE = {} satisfies Record<string, PageConseil>;

/** Texte final commun aux pages « climat et coût de vie ». */
export const APPEL_NOUVEAU_DEPART = {
  titre: "Un nouveau départ commence par un bon déménagement.",
  texte: "Que vous changiez de région pour des raisons climatiques, économiques ou personnelles, MOVINDEM vous accompagne dans l'organisation de votre changement de domicile.",
  bouton: "Obtenir mon devis de déménagement",
};

const CLIMAT = ["demenager-pour-reduire-son-cout-de-vie", "demenager-apres-des-inondations", "demenager-pour-fuir-la-chaleur", "demenager-face-a-la-secheresse", "demenager-face-a-la-hausse-des-assurances"];
const SUITES: Record<string, string[]> = {
  ...Object.fromEntries(CLIMAT.map((c) => [c, CLIMAT.filter((x) => x !== c)])),
  "quel-camion-pour-demenager": ["premier-demenagement", "mon-canape-va-t-il-passer"],
  "preavis-et-etat-des-lieux": ["premier-demenagement", "demenager-avec-enfants"],
  "trier-avant-de-demenager": ["mon-canape-va-t-il-passer", "demenager-avec-enfants"],
  "erreurs-a-eviter": ["premier-demenagement", "mon-canape-va-t-il-passer"],
  "apres-demenagement-demarches": ["demenager-avec-enfants", "demenager-face-a-la-hausse-des-assurances"],
};
/** Liens « À lire aussi » ajoutés à ceux de la page : même sujet, sans doublon. */
export function suites(page: PageConseil, liens: { href: string; label: string }[]) {
  const cibles = (SUITES[page.href.split("/").pop()!] ?? []).map((c) => `/conseils/${c}`);
  return cibles
    .filter((h) => !liens.some((l) => l.href === h))
    .flatMap((h) => Object.values(PAGES_CONSEILS).filter((p) => p.href === h).map((p) => ({ href: h, label: p.titre })));
}
