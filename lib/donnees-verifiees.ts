/** Chiffres officiels cités sur le site. Chaque valeur a été relue sur sa page d'origine à la date « lastChecked ». */
export type VerifiedDataset = {
  id: string;
  label: string;
  value: number | string | null;
  unit?: string;
  source: string;
  sourceUrl?: string;
  year: number | null;
  verified: boolean;
  lastChecked?: string;
  note?: string;
};
export type Publiable = VerifiedDataset & { value: number | string; year: number; sourceUrl: string };

const INSEE = { source: "Insee Première n° 1959, juillet 2023", sourceUrl: "https://www.insee.fr/fr/statistiques/7649921", year: 2022, verified: true, lastChecked: "2026-12-29" };
const F3076 = { source: "Service Public, page vérifiée le 10 avril 2026", sourceUrl: "https://www.service-public.gouv.fr/particuliers/vosdroits/F3076", year: 2026, verified: true, lastChecked: "2026-12-29" };

export const DONNEES: VerifiedDataset[] = [
  { id: "prix-loyers", label: "Loyers, à logement comparable", value: 40, unit: "%", ...INSEE },
  { id: "prix-ensemble", label: "Ensemble des prix, loyers compris", value: 7, unit: "%", ...INSEE },
  { id: "prix-alimentation", label: "Alimentation", value: 7, unit: "%", ...INSEE },
  { id: "prix-hors-loyers", label: "Ensemble des prix, sans les loyers", value: 5, unit: "%", ...INSEE },
  { id: "prix-transport-individuel", label: "Transport individuel", value: -2, unit: "%", ...INSEE },
  { id: "inondation-population", label: "de la population vit dans une zone qui peut être inondée par un cours d'eau", value: "26,7", unit: "%", source: "Géorisques, chiffres clés", sourceUrl: "https://www.georisques.gouv.fr/minformer-sur-la-prevention-des-risques/les-risques-naturels-en-france-chiffres-cles", year: 2022, verified: true, lastChecked: "2026-12-29" },
  { id: "catnat-declaration", label: "au plus tard après la publication de l'arrêté, pour déclarer les dégâts à l'assureur", value: 30, unit: "jours", ...F3076 },
  { id: "catnat-franchise", label: "restent à votre charge pour une habitation : c'est la franchise", value: 380, unit: "€", ...F3076, note: "1 520 € pour les mouvements de terrain dus à la sécheresse." },
  { id: "catnat-provision", label: "pour recevoir une première somme, après la liste des pertes ou l'arrêté", value: 2, unit: "mois", ...F3076 },
  // Inventaire : non vérifié, donc jamais affiché.
  { id: "inflation-recente", label: "Inflation sur un an", value: null, unit: "%", source: "Insee", year: null, verified: false, note: "Valeur récente non retrouvée sur la page lue le 29 décembre 2026." },
  { id: "bct-refus", label: "Nombre de refus avant de saisir le Bureau central de tarification", value: null, source: "Légifrance, code des assurances, art. L125-6", year: null, verified: false, note: "Sources contradictoires : deux ou trois refus." },
];

/** Renvoie seulement les chiffres complets, vérifiés, sourcés et datés. */
export const publiables = (...ids: string[]): Publiable[] =>
  ids.map((id) => DONNEES.find((d) => d.id === id)).filter((d): d is Publiable => !!d && d.verified && d.value !== null && d.year !== null && !!d.sourceUrl);
