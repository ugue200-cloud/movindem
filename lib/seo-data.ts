export { GRANDES_VILLES, VILLES, ville, villeHref } from "./villes";
export { TRAJETS, trajet } from "./trajets";
export const SITE_URL = "https://movindem.fr";
/** Vrai numéro à mettre ici plus tard, par exemple "tel:+33…". null = pas encore de ligne : aucune icône n'appelle. */
export const TELEPHONE_LIEN: string | null = null;
export const CORE_SERVICES = [
  { href: "/services/longue-distance", label: "Déménagement longue distance" },
  { href: "/services/transfert-administratif", label: "Transfert de bureaux" },
  { href: "/services/monte-meubles", label: "Monte-meubles" },
  { href: "/services/emballage", label: "Emballage et formules" },
  { href: "/pianos", label: "Transport de piano" },
  { href: "/calculateur-volume", label: "Calculateur de volume" },
];
