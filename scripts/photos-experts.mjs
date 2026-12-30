// Vignettes des experts de l'accueil : node scripts/photos-experts.mjs [dossier des photos]
// Cadrage 2:3 sur le visage, 240 px de large, WebP sans métadonnées, 25 Ko au plus.
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = process.argv[2] ?? path.join(process.env.USERPROFILE ?? "", "Documents", "Photos-Movindem");
const sortie = path.join("public", "images", "experts");
// Zone gardée, en part de la largeur de la photo : milieu du visage, haut, largeur.
const EXPERTS = [
  ["Marc", 0.5, 0.12, 0.58], ["Camille", 0.51, 0.12, 0.58], ["Thomas", 0.46, 0.2, 0.56], ["David", 0.51, 0.06, 0.72],
  ["Lucas", 0.54, 0.14, 0.54], ["Antoine", 0.5, 0, 0.88], ["Inès", 0.48, 0, 0.88],
];

await mkdir(sortie, { recursive: true });
const fichiers = await readdir(source);
for (const [nom, milieu, haut, part] of EXPERTS) {
  const fichier = fichiers.find((f) => path.parse(f.normalize("NFC")).name === `Movindem-${nom}`);
  if (!fichier) throw new Error(`Photo introuvable : Movindem-${nom}`);
  const image = sharp(path.join(source, fichier)).rotate();
  const { width: l, height: h } = await image.metadata();
  const width = Math.round(l * part), height = Math.min(h, Math.round(width * 1.5));
  const left = Math.max(0, Math.min(l - width, Math.round(l * milieu - width / 2)));
  const top = Math.min(h - height, Math.round(l * haut));
  const cible = path.join(sortie, `Movindem-${nom.normalize("NFD").replace(/[\u0300-\u036f]/g, "")}.webp`);
  const { size } = await image.extract({ left, top, width, height }).resize(240, 360).webp({ quality: 80, effort: 6 }).toFile(cible);
  if (size > 25 * 1024) throw new Error(`${cible} dépasse 25 Ko`);
  console.log(cible, `${(size / 1024).toFixed(1)} Ko`);
}
