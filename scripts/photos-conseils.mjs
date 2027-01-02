// Prépare les photos des pages conseils : deux tailles, WebP, netteté légère. Les originaux ne sont pas modifiés.
import sharp from "sharp";
import { readFileSync, statSync } from "node:fs";
const SOURCE = process.argv[2], SEULE = process.argv[3];
const PHOTOS = {
  "devis-demenagement-en-ligne": "Pause déménagement parmi les cartons MOVINDEM.png",
  "quel-camion-pour-demenager": "movindeme plusieurs demenagements.jpeg",
  "demenagement-puteaux": "Danse parmi les cartons Movindem.png",
  "demenagement-rueil-malmaison": "monte-meubles-logo-corrige.jpg",
  "demenagement-clichy": "../movindem-reparation/public/web/step-loading.webp",
  "demenagement-clermont-ferrand": "movindem preparation.jpeg",
  "demenager-avec-enfants": "Déménagement familial avec Movindem.png",
  "trier-avant-de-demenager": "movindem livraisen de cartons.png",
  "erreurs-a-eviter": "movindem embalage.png",
  "preavis-et-etat-des-lieux": "movindem preparation.jpeg",
  "mon-canape-va-t-il-passer": "../movindem-reparation/public/web/demenagement-maison.webp",
  "apres-demenagement-demarches": "movindem soutiens aux jeunes.jpeg",
  "premier-demenagement": "movindem demenagements economique.png",
  "demenagement-saint-germain-en-laye": "movindem demenagements le mailleur partenair.png",
  "demenagement-saint-maur-des-fosses": "movideme demenagements a petit pris.jpeg",
  "movindem-demenagement-pouvoir-achat": "48274.jpg",
  "movindem-demenagement-inondation-france": "pexels-jolimaison-1144570.jpg",
  "movindem-demenagement-canicule-france": "pexels-mlkbnl-8442001.jpg",
  "movindem-demenagement-secheresse-france": "pexels-shndgd-37173203.jpg",
  "movindem-demenagement-assurance-climatique": "pexels-merve-aktas-yalman-2160736635-37574734.jpg",
};
// Largeur de la photo d'origine quand elle est plus petite : on n'agrandit jamais.
const GRANDE = { "demenagement-clichy": 900, "trier-avant-de-demenager": 832, "mon-canape-va-t-il-passer": 1200, "demenagement-saint-germain-en-laye": 863 };
/** Retouches sur la copie seulement : plaque rendue illisible, phrase publicitaire non prouvée retirée du mur. */
const RETOUCHES = {
  // Médaillon dessiné, posé sur le sol vide : le Puy de Dôme et la cathédrale. Ce n'est pas le blason officiel de la Ville.
  "demenagement-clermont-ferrand": (f) => sharp(f).composite([{ input: Buffer.from(readFileSync("scripts/emblemes/clermont-ferrand.svg")), left: 62, top: 560 }]).png().toBuffer(),
  // La terre seule, sans les jambes de la personne qui photographie.
  "movindem-demenagement-secheresse-france": (f) => sharp(f).rotate().extract({ left: 0, top: 200, width: 6048, height: 4838 }).resize(2480).png().toBuffer(),
  "movindem-demenagement-assurance-climatique": (f) => sharp(f).rotate().extract({ left: 0, top: 660, width: 3072, height: 2458 }).png().toBuffer(),
  // On garde le mur au soleil, le volet et les plantes, sans la lampe ni les chaises.
  "movindem-demenagement-canicule-france": (f) => sharp(f).extract({ left: 600, top: 1230, width: 2776, height: 2220 }).png().toBuffer(),
  // On garde le toit et les fenêtres allumées, sans la rue ni la personne visible plus bas.
  "movindem-demenagement-pouvoir-achat": (f) => sharp(f).extract({ left: 0, top: 230, width: 1335, height: 1068 }).png().toBuffer(),
  "demenagement-saint-germain-en-laye": async (f) => {
    const zone = { left: 383, top: 985, width: 87, height: 29 };
    // Le fond gris de la plaque recouvre les lettres, avec la même légère inclinaison.
    const cache = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="87" height="29"><path d="M0 4L86 2V25L0 27Z" fill="#a9afae"/></svg>');
    return sharp(f).composite([{ input: cache, left: zone.left, top: zone.top }]).png().toBuffer();
  },
  "demenagement-saint-maur-des-fosses": async (f) => {
    // Chaque colonne du mur est recomposée entre le haut et le bas de la phrase.
    const { data, info } = await sharp(f).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: L, channels: C } = info, [x0, x1, y0, y1] = [66, 602, 166, 290];
    const moyenne = (x, y, c) => { let t = 0; for (let k = -2; k <= 2; k++) for (let j = 0; j < 4; j++) t += data[((y + j) * L + x + k) * C + c]; return t / 20; };
    for (let x = x0; x < x1; x++) for (let c = 0; c < C; c++) {
      const a = moyenne(x, y0 - 5, c), b = moyenne(x, y1 + 1, c);
      for (let y = y0; y < y1; y++) data[(y * L + x) * C + c] = Math.round(a + ((b - a) * (y - y0)) / (y1 - y0) + (Math.random() - 0.5) * 3);
    }
    return sharp(data, { raw: info }).png().toBuffer();
  },
};
// Terre craquelée : beaucoup de détails, donc un fichier lourd. On compresse un peu plus.
const QUALITE = { "movindem-demenagement-secheresse-france": 58 };
for (const [nom, fichier] of Object.entries(PHOTOS)) {
  if (SEULE && SEULE !== nom) continue;
  const chemin = `${SOURCE}/${fichier}`, source = RETOUCHES[nom] ? await RETOUCHES[nom](chemin) : chemin;
  for (const largeur of [GRANDE[nom] ?? (nom.startsWith("demenagement-") ? 1140 : 1240), 720]) {
    const sortie = `public/images/conseils/${nom}-${largeur}.webp`;
    const r = await sharp(source).rotate().resize(largeur).sharpen({ sigma: 0.6 }).webp({ quality: QUALITE[nom] ?? 80 }).toFile(sortie);
    console.log(sortie, `${r.width}x${r.height}`, `${Math.round(statSync(sortie).size / 1024)} Ko`);
  }
}
