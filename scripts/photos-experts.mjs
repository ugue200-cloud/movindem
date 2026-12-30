// Vignettes des experts de l'accueil : node scripts/photos-experts.mjs [dossier des photos]
// Portraits sur fond bleu clair, choisi par le propriétaire le 30/12/2026, 240 px de large, WebP sans métadonnées, 25 Ko au plus.
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = process.argv[2] ?? path.join(process.env.USERPROFILE ?? "", "Documents", "Photos-Movindem", "Experts-fond-bleu");
const sortie = path.join("public", "images", "experts");

await mkdir(sortie, { recursive: true });
const fichiers = await readdir(source);
for (const nom of ["Marc", "Camille", "Thomas", "David", "Lucas", "Antoine", "Inès"]) {
  const fichier = fichiers.find((f) => path.parse(f.normalize("NFC")).name === `Movindem-${nom}`);
  if (!fichier) throw new Error(`Photo introuvable : Movindem-${nom}`);
  const cible = path.join(sortie, `Movindem-${nom.normalize("NFD").replace(/[\u0300-\u036f]/g, "")}.webp`);
  const { size } = await sharp(path.join(source, fichier)).rotate().resize(240).webp({ quality: 80, effort: 6 }).toFile(cible);
  if (size > 25 * 1024) throw new Error(`${cible} dépasse 25 Ko`);
  console.log(cible, `${(size / 1024).toFixed(1)} Ko`);
}
