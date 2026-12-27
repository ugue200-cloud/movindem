// Crée public/codes-postaux/XX.json : les communes de chaque code postal, d'après la liste officielle (geo.api.gouv.fr).
// À relancer une fois par an : node scripts/codes-postaux.mjs
import { mkdir, writeFile } from "node:fs/promises";
const base = "https://geo.api.gouv.fr/communes?fields=nom,codesPostaux,population&format=json&type=commune-actuelle";
const communes = await (await fetch(base)).json();
if (!Array.isArray(communes) || communes.length < 30000) throw new Error("Liste officielle incomplète : rien n'est modifié.");
const groupes = {};
for (const c of communes.sort((a, b) => (b.population ?? 0) - (a.population ?? 0)))
  for (const cp of c.codesPostaux ?? []) ((groupes[cp.slice(0, 2)] ??= {})[cp] ??= []).push(c.nom);
const dossier = new URL("../public/codes-postaux/", import.meta.url);
await mkdir(dossier, { recursive: true });
for (const [d, codes] of Object.entries(groupes)) await writeFile(new URL(`${d}.json`, dossier), JSON.stringify(codes));
console.log(communes.length, "communes,", Object.values(groupes).reduce((n, g) => n + Object.keys(g).length, 0), "codes postaux,", Object.keys(groupes).length, "fichiers");
