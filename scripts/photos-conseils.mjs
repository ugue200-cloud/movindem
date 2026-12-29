// Prépare les photos des pages conseils : deux tailles, WebP, netteté légère. Les originaux ne sont pas modifiés.
import sharp from "sharp";
import { statSync } from "node:fs";
const SOURCE = process.argv[2];
const PHOTOS = {
  "devis-demenagement-en-ligne": "Pause déménagement parmi les cartons MOVINDEM.png",
  "quel-camion-pour-demenager": "movindeme plusieurs demenagements.jpeg",
  "demenagement-puteaux": "Danse parmi les cartons Movindem.png",
  "demenagement-rueil-malmaison": "monte-meubles-logo-corrige.jpg",
  "demenagement-clichy": "../movindem-reparation/public/web/step-loading.webp",
  "demenager-avec-enfants": "Déménagement familial avec Movindem.png",
  "trier-avant-de-demenager": "movindem livraisen de cartons.png",
  "erreurs-a-eviter": "movindem embalage.png",
  "preavis-et-etat-des-lieux": "movindem preparation.jpeg",
};
// Largeur de la photo d'origine quand elle est plus petite : on n'agrandit jamais.
const GRANDE = { "demenagement-clichy": 900, "trier-avant-de-demenager": 832 };
for (const [nom, fichier] of Object.entries(PHOTOS)) {
  for (const largeur of [GRANDE[nom] ?? (nom.startsWith("demenagement-") ? 1140 : 1240), 720]) {
    const sortie = `public/images/conseils/${nom}-${largeur}.webp`;
    const r = await sharp(`${SOURCE}/${fichier}`).rotate().resize(largeur).sharpen({ sigma: 0.6 }).webp({ quality: 80 }).toFile(sortie);
    console.log(sortie, `${r.width}x${r.height}`, `${Math.round(statSync(sortie).size / 1024)} Ko`);
  }
}
