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
  photo: { nom: string; largeur?: number; hauteur: number; alt: string };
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
} satisfies Record<string, PageConseil>;
