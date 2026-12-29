/**
 * Quinze villes avec une université ou des études supérieures. Chiffres officiels relevés le 29 décembre 2026 :
 * - chaud : jours par an à 30 °C ou plus, normales Météo-France 1991-2020, station la plus proche (fiches éditées le 6 juin 2025) ;
 * - loyer : euros par m², charges comprises, appartements, loyers d'annonce estimés, carte des loyers 2025 du ministère du Logement ;
 * - etudiants : inscrits dans la commune en 2025-2026, ministère de l'Enseignement supérieur.
 * Ce n'est pas un classement : l'ordre est alphabétique.
 */
export const VILLES_CLIMAT = [
  { nom: "Amiens", lon: 2.3, lat: 49.89, chaud: 7.5, loyer: 13.4, etudiants: 30035 },
  { nom: "Angers", lon: -0.55, lat: 47.47, chaud: 14.2, loyer: 14.6, etudiants: 46961 },
  { nom: "Besançon", lon: 6.02, lat: 47.24, chaud: 14.5, loyer: 12.9, etudiants: 24875 },
  { nom: "Brest", lon: -4.49, lat: 48.39, chaud: 0.8, loyer: 12.2, etudiants: 28122 },
  { nom: "Caen", lon: -0.36, lat: 49.18, chaud: 3.9, loyer: 13.8, etudiants: 38976 },
  { nom: "Clermont-Ferrand", lon: 3.08, lat: 45.78, chaud: 22.3, loyer: 12.5, etudiants: 29987 },
  { nom: "Le Havre", lon: 0.13, lat: 49.49, chaud: 3.1, loyer: 12.4, etudiants: 12329 },
  { nom: "Le Mans", lon: 0.2, lat: 48.0, chaud: 15.3, loyer: 11.8, etudiants: 15626 },
  { nom: "Lille", lon: 3.06, lat: 50.63, chaud: 6.8, loyer: 15.8, etudiants: 59886 },
  { nom: "Limoges", lon: 1.26, lat: 45.83, chaud: 9.1, loyer: 10.4, etudiants: 21247 },
  { nom: "Nîmes", lon: 4.36, lat: 43.84, chaud: 59, loyer: 14.6, etudiants: 14673 },
  { nom: "Poitiers", lon: 0.34, lat: 46.58, chaud: 16.2, loyer: 12.2, etudiants: 28918 },
  { nom: "Rennes", lon: -1.68, lat: 48.11, chaud: 8.9, loyer: 14.9, etudiants: 74079 },
  { nom: "Saint-Étienne", lon: 4.39, lat: 45.44, chaud: 24, loyer: 9.9, etudiants: 24107 },
  { nom: "Toulouse", lon: 1.44, lat: 43.6, chaud: 33.1, loyer: 14, etudiants: 117093 },
];

const CONTOUR = [[2.4, 51.07], [1.85, 50.97], [1.58, 50.4], [1.1, 49.93], [0.1, 49.5], [-0.3, 49.3], [-1.1, 49.36], [-1.27, 49.7], [-1.95, 49.72], [-1.6, 49.2], [-1.5, 48.65], [-2, 48.68], [-2.75, 48.53], [-3.1, 48.87], [-4, 48.72], [-4.75, 48.55], [-4.75, 48.33], [-4.3, 48.3], [-4.7, 48.04], [-4.35, 47.8], [-3.4, 47.7], [-2.8, 47.5], [-2.1, 47.1], [-1.8, 46.5], [-1.2, 46.2], [-1.2, 45.7], [-1.1, 45.3], [-1.2, 44.6], [-1.45, 43.6], [-1.78, 43.36], [-0.75, 42.95], [0.7, 42.7], [1.7, 42.5], [3.1, 42.43], [3.05, 43], [3.6, 43.4], [4.6, 43.37], [5.35, 43.25], [6.2, 43.05], [6.7, 43.35], [7.5, 43.78], [7, 44.2], [7, 44.7], [6.65, 45.1], [7.1, 45.4], [6.85, 45.85], [6.8, 46.35], [6.1, 46.2], [6.1, 46.6], [6.95, 47.3], [7.55, 47.55], [7.6, 48.1], [8.2, 48.97], [6.5, 49.4], [5.8, 49.53], [4.85, 49.9], [4.2, 49.97], [3.6, 50.45], [2.6, 50.82]];
const CORSE = [[8.6, 42.35], [9.35, 43], [9.55, 42.1], [9.2, 41.4], [8.7, 41.8]];
/** Position sur un dessin de 500 × 480. */
export const place = (lon: number, lat: number) => [Math.round((lon + 5) * 34 + 14), Math.round((51.3 - lat) * 48 + 8)];
const tracer = (p: number[][]) => `M${p.map(([a, b]) => place(a, b).join(" ")).join("L")}Z`;
export const CARTE = tracer(CONTOUR) + tracer(CORSE);
