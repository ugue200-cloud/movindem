"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Un clic ouvre une petite fenêtre sur la page. Aucun lien ne sort du site et le formulaire de devis n'est pas modifié.
// Prénoms d'usage et visuels d'illustration : ne pas les déclarer comme des personnes dans les données pour Google.
const DEVIS = { lien: "/#devis", bouton: "Demander mon devis" };
const EXPERTS = [
  { nom: "Marc", role: "Responsable Relation Pros (Déménageurs)", alt: "Pôle partenaires déménageurs Movindem", lien: "/bourse", bouton: "Devenir partenaire" },
  { nom: "Camille", role: "Secrétaire généraliste", alt: "Secrétariat Movindem", ...DEVIS },
  { nom: "Thomas", role: "Commercial Île-de-France & Paris", alt: "Pôle commercial Île-de-France Movindem", ...DEVIS },
  { nom: "Inès", role: "Qualité, Devis & Relances", alt: "Pôle qualité et devis Movindem", ...DEVIS },
  { nom: "David", role: "Informaticien / Web & SEO", alt: "Pôle informatique Movindem", ...DEVIS },
  { nom: "Lucas", role: "Commercial National", alt: "Pôle commercial national Movindem", ...DEVIS },
  { nom: "Antoine", role: "Exploitation & Affrètement", alt: "Pôle exploitation Movindem", ...DEVIS },
];
const photo = (nom: string) => `/images/experts/Movindem-${nom.replace("è", "e")}.webp`;

/** Vignettes créées par scripts/photos-experts.mjs. */
export function Experts() {
  const fenetre = useRef<HTMLDivElement>(null);
  const [choisi, setChoisi] = useState(EXPERTS[0]);
  return (
    <section aria-labelledby="titre-experts" className="bg-[#0038A8] py-12 text-white sm:py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 id="titre-experts" className="max-w-3xl text-2xl font-extrabold sm:text-4xl"><span className="text-[#FF8A4C]">7 experts</span> dédiés au déménagement et au transfert administratif</h2>
        <ul className="-mx-4 mt-8 flex snap-x gap-2 overflow-x-auto px-4 pb-2 pt-1 lg:mx-0 lg:grid lg:grid-cols-7 lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0">
          {EXPERTS.map((e) => (
            <li key={e.nom} className="w-24 shrink-0 snap-start scroll-ml-4 lg:w-auto">
              <button type="button" popoverTarget="expert" onClick={() => setChoisi(e)} className="group block w-full cursor-pointer text-center">
                <Image src={photo(e.nom)} alt={`${e.nom} — ${e.alt}`} width={76} height={114} sizes="(max-width: 768px) 76px, 96px" quality={75} loading="lazy" className="mx-auto aspect-[2/3] w-[76px] rounded-xl object-cover object-top ring-2 ring-white/80 transition group-hover:ring-[#FF8A4C] lg:w-24" />
                <span className="mt-2 block text-sm font-extrabold lg:text-base">{e.nom}</span>
                <span className="mt-0.5 block text-xs leading-snug text-white/90">{e.role}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div ref={fenetre} id="expert" popover="auto" role="dialog" aria-label={choisi.nom} data-nosnippet className="m-auto w-[min(22rem,calc(100vw-2rem))] rounded-3xl bg-white p-6 text-center text-slate-900 shadow-2xl backdrop:bg-[#0A1F4D]/50">
        <Image src={photo(choisi.nom)} alt="" width={96} height={144} sizes="96px" quality={75} loading="lazy" className="mx-auto aspect-[2/3] w-24 rounded-xl object-cover object-top" />
        <p className="mt-3 text-xl font-extrabold text-[#0A1F4D]">{choisi.nom}</p>
        <p className="mt-1 text-base text-slate-700">{choisi.role}</p>
        <Link href={choisi.lien} prefetch={false} onClick={() => fenetre.current?.hidePopover()} className="mt-5 block rounded-xl bg-[#FF5500] px-5 py-3.5 text-lg font-extrabold text-[#0A1F4D] transition hover:bg-[#FF7A33]">{choisi.bouton}</Link>
        <button type="button" popoverTarget="expert" popoverTargetAction="hide" className="mt-1 min-h-11 px-4 text-sm font-semibold text-slate-600 hover:text-slate-900">Fermer</button>
      </div>
    </section>
  );
}
