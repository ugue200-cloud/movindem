import { MentionsBas } from "./MentionsBas";
import Link from "next/link";
import { ReseauxSociaux } from "./ReseauxSociaux";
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

function Logos({ titre, items }: { titre: string; items: { nom: string; src: string }[] }) {
  return (
    <div>
      <h2 className="text-center text-xl font-black">{titre}</h2>
      <ul className="mt-5 grid grid-cols-3 gap-3">
        {items.map((i) => (
          <li key={i.nom} className="flex h-20 items-center justify-center rounded-xl bg-white p-3 sm:h-24">
            <img src={i.src} alt={i.nom} loading="lazy" className="max-h-full max-w-full object-contain" />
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
        <div className="grid gap-10 lg:grid-cols-2">
          <Logos titre="Nos partenaires" items={PARTENAIRES} />
          <Logos titre="Ils ont parlé de nous" items={MEDIAS} />
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/25 pt-6">
          <p className="font-bold">Suivez MOVINDEM</p>
          <ReseauxSociaux />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 text-sm">
          <Link href="/demenagement-paris-ile-de-france" className="py-2 hover:underline">Déménagement Paris &amp; Île-de-France</Link>
          <Link href="/conseils" className="py-2 hover:underline">Conseils</Link>
          <a href="https://pro.movindem.fr/devenir-partenaire" className="py-2 hover:underline">Espace Déménageurs</a>
          <BoutonTelephone className="border border-white/50 hover:bg-white hover:text-[#0038A8]" />
          <p className="py-2 md:ml-auto">© 2026 MOVINDEM. Tous droits réservés.</p>
        </div>
          <MentionsBas note={note} />
      </div>
    </footer>
  );
}
