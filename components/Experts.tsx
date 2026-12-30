import Image from "next/image";
import { EMAIL } from "../lib/editeur";

const ecrire = (motif: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(motif)}`;

// Chaque portrait mène au bon endroit pour son pôle. Le formulaire de devis n'est pas modifié.
const EXPERTS = [
  { nom: "Marc", role: "Responsable Relation Pros (Déménageurs)", lien: "https://pro.movindem.fr/devenir-partenaire" },
  { nom: "Camille", role: "Secrétaire généraliste", lien: ecrire("Question générale") },
  { nom: "Thomas", role: "Commercial Île-de-France & Paris", lien: "#devis" },
  { nom: "Inès", role: "Qualité, Devis & Relances", lien: ecrire("Suivi de mon devis") },
  { nom: "David", role: "Informaticien / Web & SEO", lien: ecrire("Question sur le site internet") },
  { nom: "Lucas", role: "Commercial National", lien: "#devis" },
  { nom: "Antoine", role: "Exploitation & Affrètement", lien: ecrire("Exploitation et affrètement") },
];

/** Vignettes créées par scripts/photos-experts.mjs. */
export function Experts() {
  return (
    <section className="bg-[#0038A8] py-12 text-white sm:py-14">
      <div className="mx-auto max-w-6xl px-4">
      <h2 className="max-w-3xl text-2xl font-extrabold sm:text-4xl"><span className="text-[#FF8A4C]">7 experts</span> dédiés au déménagement et au transfert administratif</h2>
      <ul className="-mx-4 mt-8 flex snap-x gap-2 overflow-x-auto px-4 pb-2 pt-1 lg:mx-0 lg:grid lg:grid-cols-7 lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0">
        {EXPERTS.map((e) => (
          <li key={e.nom} className="w-24 shrink-0 snap-start scroll-ml-4 lg:w-auto">
            <a href={e.lien} className="group block text-center">
              <Image src={`/images/experts/Movindem-${e.nom.replace("è", "e")}.webp`} alt={`${e.nom} — ${e.nom === "Camille" || e.nom === "Inès" ? "Experte" : "Expert"} Movindem`} width={76} height={101} sizes="(max-width: 768px) 76px, 96px" quality={75} loading="lazy" className="mx-auto aspect-[3/4] w-[76px] rounded-xl object-cover object-top ring-2 ring-white/80 transition lg:w-24 group-hover:ring-[#FF8A4C]" />
              <span className="mt-2 block text-sm font-extrabold lg:text-base">{e.nom}</span>
              <span className="mt-0.5 block text-xs leading-snug text-white/90">{e.role}</span>
            </a>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}
