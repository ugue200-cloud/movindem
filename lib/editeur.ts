// Identité affichée dans les mentions légales. « null » = pas encore fourni par le propriétaire : ne jamais inventer.
// Une ligne à « null » n'est pas affichée. Ne jamais mettre d'adresse personnelle, ni le nom du propriétaire sans son accord.
export const EMAIL = "contactmovindem.fr@gmail.com";

/** Adresse professionnelle déjà donnée sur les devis pour les réclamations. Jamais une adresse personnelle. */
export const COURRIER = "MOVINDEM, Tour Ariane, 5 place de la Pyramide, 92800 Puteaux";

type Ligne = [libelle: string, valeur: string | null];

export const EDITEUR: Ligne[] = [
  ["Nom commercial", "MOVINDEM"],
  ["Nom de l'entrepreneur", null],
  ["Activité", "Entreprise de services"],
  ["Adresse", null],
  ["SIRET", "939 063 152 00010"],
  ["Immatriculation (RCS ou RNE)", null],
  ["Numéro de TVA, s'il y en a un", null],
  ["Directeur de la publication", null],
];

export const HEBERGEUR: Ligne[] = [
  ["Nom", "Vercel Inc."],
  ["Adresse", "440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis"],
  ["Téléphone", null],
];

/**
 * Médiateur de la consommation. Demande d'adhésion envoyée par le propriétaire le 30/12/2026.
 * Passer « adherent » à true seulement quand l'ANM a confirmé l'adhésion : elle interdit d'afficher ses coordonnées avant.
 */
export const MEDIATEUR = {
  adherent: false as boolean,
  nom: "ANM Consommation",
  adresse: "25 allée Rose Dieng Kuntz, 75019 Paris",
  site: "https://www.anm-conso.com",
};

/** Durée de conservation d'une demande restée sans suite : décidée par le propriétaire le 28/12/2026. */
export const CONSERVATION = "un an après notre dernier échange, puis elle est supprimée.";
