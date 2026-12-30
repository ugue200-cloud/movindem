import { MentionsBas } from "./MentionsBas";
import Link from "next/link";
import { ReseauxSociaux } from "./ReseauxSociaux";
import { EMAIL } from "../lib/editeur";
import { BoutonTelephone } from "./BoutonTelephone";

const PARTENAIRES = [
  { nom: "Crédit Agricole", src: "/web/logos/credit-agricole.svg" },
  { nom: "MMA", src: "/web/logos/mma.webp" },
  { nom: "Generali", src: "/web/logos/generali.svg" },
];
const MEDIAS = [
  { nom: "M6", src: "/web/logos/m6.svg" },
  { nom: "W9", src: "/web/logos/w9.svg" },
  { nom: "BFM TV", src: "/web/logos/bfmtv.webp" },
];

// Uniquement des pages qui existent. Les autres rubriques attendent le propriétaire.
const COLONNES: { titre: string; liens: [string, string][] }[] = [
  { titre: "Nos services", liens: [["Longue distance", "/services/longue-distance"], ["Transfert de bureaux", "/services/transfert-administratif"], ["Transport de piano", "/pianos"], ["Monte-meubles", "/services/monte-meubles"], ["Emballage et formules", "/services/emballage"], ["Services en plus", "/services-en-plus"]] },
  { titre: "Préparer son départ", liens: [["Demander un devis", "/#devis"], ["Calculer mon volume", "/calculateur-volume"], ["Prix d'un déménagement", "/conseils/prix-demenagement"], ["Liste du déménagement", "/conseils/liste-demenagement"], ["Tous nos conseils", "/conseils"]] },
  { titre: "Où nous intervenons", liens: [["Paris & Île-de-France", "/demenagement-paris-ile-de-france"], ["Paris – Lyon", "/trajet/paris-lyon"], ["Paris – Marseille", "/trajet/paris-marseille"], ["Paris – Bordeaux", "/trajet/paris-bordeaux"], ["Toutes les villes", "/demenagement"]] },
];

/** Seulement les moyens acceptés par le propriétaire (30/12/2026). Il ne veut pas afficher ce qui n'est pas accepté. */
const PAIEMENTS = [
  { nom: "Visa", src: "/web/logos/visa.svg" },
  { nom: "Mastercard", src: "/web/logos/mastercard.svg" },
  { nom: "PayPal", src: "/web/logos/paypal.svg", texte: true },
  { nom: "Virement", texte: true },
];

function Logos({ titre, items, className }: { titre: string; items: { nom: string; src?: string; texte?: boolean }[]; className: string }) {
  return (
    <div>
      <h2 className="text-center text-base font-extrabold">{titre}</h2>
      <ul className={`mt-3 grid gap-2 ${className}`}>
        {items.map((i) => (
          <li key={i.nom} className="carte-pied flex h-14 flex-col items-center justify-center gap-1 rounded-lg bg-white p-2">
            {i.src
              ? <img src={i.src} alt={i.texte ? "" : i.nom} loading="lazy" className={i.texte ? "h-5 w-auto" : "max-h-8 min-h-0 max-w-full object-contain"} />
              : <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-[#0038A8] stroke-2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10l9-6 9 6zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" /></svg>}
            {i.texte && <span className="text-xs font-bold leading-none text-[#0A1F4D]">{i.nom}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BandeauBas({ note }: { note?: string }) {
  return (
    <footer className="bg-[#0038A8] py-10 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-7 lg:grid-cols-[3fr_3fr_4fr] lg:gap-8">
          <Logos titre="Nos partenaires" items={PARTENAIRES} className="grid-cols-3" />
          <Logos titre="Ils ont parlé de nous" items={MEDIAS} className="grid-cols-3" />
          <Logos titre="Moyens de paiement" items={PAIEMENTS} className="grid-cols-4" />
        </div>
        <nav aria-label="Bas de page" className="mt-9 grid grid-cols-2 gap-x-4 gap-y-7 border-t border-white/25 pt-7 text-sm lg:grid-cols-4 lg:gap-8">
          {COLONNES.map((c) => (
            <div key={c.titre}>
              <h2 className="text-base font-extrabold">{c.titre}</h2>
              <ul className="mt-2">{c.liens.map(([nom, href]) => <li key={href}><Link href={href} prefetch={false} className="inline-block py-1.5 hover:underline">{nom}</Link></li>)}</ul>
            </div>
          ))}
          <div>
            <h2 className="text-base font-extrabold">Movindem</h2>
            <ul className="mt-2">
              <li><Link href="/qui-sommes-nous" prefetch={false} className="inline-block py-1.5 hover:underline">Qui sommes-nous</Link></li>
              <li><Link href="/questions-frequentes" prefetch={false} className="inline-block py-1.5 hover:underline">Questions fréquentes</Link></li>
              <li><a href="https://pro.movindem.fr/devenir-partenaire" className="inline-block py-1.5 hover:underline">Espace Déménageurs</a></li>
              <li><a href={`mailto:${EMAIL}`} className="inline-block py-1.5 hover:underline">Nous écrire</a></li>
            </ul>
            <p className="mt-3 font-bold">Suivez MOVINDEM</p>
            <div className="mt-2 flex flex-wrap gap-3"><ReseauxSociaux /><BoutonTelephone className="border border-white/50 hover:bg-white hover:text-[#0038A8]" /></div>
          </div>
        </nav>
        <p className="mt-7 border-t border-white/25 pt-4 text-sm">© 2026 MOVINDEM. Tous droits réservés.</p>
          <MentionsBas note={note} />
      </div>
    </footer>
  );
}
