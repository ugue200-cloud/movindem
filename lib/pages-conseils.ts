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
  photo: { nom: string; hauteur: number; alt: string };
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
} satisfies Record<string, PageConseil>;
