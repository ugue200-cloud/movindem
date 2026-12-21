export interface VilleIdf {
  slug: string;
  nom: string;
  departement: string;
  codesPostaux: string[];
  contraintesAcces: string;
  stationnement: string;
  volumesIndicatifs: string;
  voisins: string[];
}

export const VILLES_IDF: VilleIdf[] = [
  {
    slug: "paris",
    nom: "Paris",
    departement: "75",
    codesPostaux: [
      "75001", "75002", "75003", "75004", "75005", "75006", "75007", "75008",
      "75009", "75010", "75011", "75012", "75013", "75014", "75015", "75016",
      "75017", "75018", "75019", "75020",
    ],
    contraintesAcces:
      "Immeubles haussmanniens, cages d'escalier étroites, monte-meubles fréquent.",
    stationnement:
      "Demande d'autorisation de stationnement en mairie à anticiper.",
    volumesIndicatifs: "Studio 12-18 m³, T2/T3 25-40 m³, grand appartement 50 m³+.",
    voisins: [
      "puteaux-la-defense",
      "neuilly-sur-seine",
      "boulogne-billancourt",
      "vincennes",
    ],
  },
  {
    slug: "puteaux-la-defense",
    nom: "Puteaux / La Défense",
    departement: "92",
    codesPostaux: ["92800"],
    contraintesAcces:
      "Dalles piétonnes, créneaux de livraison encadrés, accès tours et résidences.",
    stationnement:
      "Coordination avec régie / gestionnaire de site et mairie de Puteaux.",
    volumesIndicatifs: "Appartements 15-45 m³, plateaux et bureaux sur devis.",
    voisins: ["paris", "neuilly-sur-seine", "boulogne-billancourt"],
  },
  {
    slug: "neuilly-sur-seine",
    nom: "Neuilly-sur-Seine",
    departement: "92",
    codesPostaux: ["92200"],
    contraintesAcces:
      "Résidences de standing, pièces volumineuses, pianos et objets d'art.",
    stationnement: "Arrêté municipal recommandé sur axes passants.",
    volumesIndicatifs: "T3/T4 35-60 m³, maisons et duplex 70 m³+.",
    voisins: ["paris", "puteaux-la-defense", "boulogne-billancourt"],
  },
  {
    slug: "boulogne-billancourt",
    nom: "Boulogne-Billancourt",
    departement: "92",
    codesPostaux: ["92100"],
    contraintesAcces:
      "Copropriétés récentes avec ascenseur et zones piétonnes ponctuelles.",
    stationnement: "Réservation d'emplacement conseillée selon rue.",
    volumesIndicatifs: "Studio à T4 : 15 à 55 m³.",
    voisins: ["paris", "puteaux-la-defense", "neuilly-sur-seine"],
  },
  {
    slug: "vincennes",
    nom: "Vincennes",
    departement: "94",
    codesPostaux: ["94300"],
    contraintesAcces:
      "Voies étroites en centre-ville et accès à proximité du bois.",
    stationnement: "Demande d'arrêté de stationnement auprès de la mairie.",
    volumesIndicatifs: "Appartements 20-50 m³, maisons sur estimation.",
    voisins: ["paris", "puteaux-la-defense"],
  },
  {
    slug: "versailles",
    nom: "Versailles",
    departement: "78",
    codesPostaux: ["78000"],
    contraintesAcces: "Quartiers historiques, rues étroites et accès réglementés autour du château.",
    stationnement: "Autorisation de stationnement à anticiper auprès de la mairie.",
    volumesIndicatifs: "Studio 15-20 m³, T2/T3 30-45 m³, maison 60-110 m³+.",
    voisins: ["boulogne-billancourt", "puteaux-la-defense", "neuilly-sur-seine"],
  },
];