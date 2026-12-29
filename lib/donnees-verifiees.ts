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
  { id: "chaleur-logement", label: "des ménages disent avoir eu trop chaud chez eux pendant l'été 2026", value: 65, unit: "%", source: "ADEME, ONPE, novembre 2026", sourceUrl: "https://librairie.ademe.fr/batiment/9766-onpe-tableau-de-bord-de-la-precarite-energetique-2026.html", year: 2026, verified: true, lastChecked: "2026-12-29" },
  { id: "chaleur-vagues", label: "des 54 vagues de chaleur relevées en France depuis 1947 ont eu lieu depuis le début du 21e siècle", value: 37, unit: "", source: "Météo-France, octobre 2026", sourceUrl: "https://meteofrance.com/actualites/retour-sur-la-3e-vague-de-chaleur-de-lete-du-28-juillet-au-19-aout-2026", year: 2026, verified: true, lastChecked: "2026-12-29" },
  { id: "argile-maisons", label: "de maisons individuelles sont sur un sol argileux à risque moyen ou fort", value: "12,1", unit: "millions", source: "Géorisques, nouvelle carte de janvier 2026", sourceUrl: "https://www.georisques.gouv.fr/articles-risques/retrait-gonflement-des-argiles/exposition-du-territoire-au-phenomene", year: 2026, verified: true, lastChecked: "2026-12-29" },
  { id: "argile-territoire", label: "de la France hexagonale est concernée", value: 55, unit: "%", source: "Géorisques, nouvelle carte de janvier 2026", sourceUrl: "https://www.georisques.gouv.fr/articles-risques/retrait-gonflement-des-argiles/exposition-du-territoire-au-phenomene", year: 2026, verified: true, lastChecked: "2026-12-29" },
  { id: "catnat-franchise-secheresse", label: "restent à votre charge si le sol a bougé à cause de la sécheresse", value: "1 520", unit: "€", ...F3076 },
  { id: "assurance-hausse", label: "C'est la hausse des prix de l'assurance du logement en un an, entre novembre 2025 et novembre 2026", value: "+ 4", unit: "%", source: "Insee, indice des prix de l'assurance liée aux logements", sourceUrl: "https://www.insee.fr/fr/statistiques/serie/011817852", year: 2026, verified: true, lastChecked: "2026-12-29", note: "Indice 99,56 puis 103,59, base 2025." },
  { id: "surprime-catnat", label: "C'est la part « catastrophes naturelles » ajoutée au contrat habitation depuis le 1er janvier 2025. Avant, c'était 12 %", value: 20, unit: "%", source: "réponse du Gouvernement, Journal officiel du 4 février 2025", sourceUrl: "https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE1613.pdf", year: 2025, verified: true, lastChecked: "2026-12-29" },
  // Inventaire : non vérifié, donc jamais affiché.
  { id: "inflation-recente", label: "Inflation sur un an", value: null, unit: "%", source: "Insee", year: null, verified: false, note: "Valeur récente non retrouvée sur la page lue le 29 décembre 2026." },
  { id: "dpe-confort-ete", label: "Indication de confort d'été dans le diagnostic du logement", value: null, source: "Ministère de la Transition écologique", year: null, verified: false, note: "Trois niveaux cités par une recherche, texte officiel non relu." },
  { id: "bct-refus", label: "Nombre de refus avant de saisir le Bureau central de tarification", value: null, source: "Légifrance, code des assurances, art. L125-6", year: null, verified: false, note: "Sources contradictoires : deux ou trois refus." },
];

/** Renvoie seulement les chiffres complets, vérifiés, sourcés et datés. */
export const publiables = (...ids: string[]): Publiable[] =>
  ids.map((id) => DONNEES.find((d) => d.id === id)).filter((d): d is Publiable => !!d && d.verified && d.value !== null && d.year !== null && !!d.sourceUrl);
