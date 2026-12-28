import Link from "next/link";
import { COMPLET } from "../lib/editeur";
import { BandeauBas } from "./BandeauBas";
import { EnTete } from "./EnTete";

export const lienTexte = "font-semibold text-[#0038A8] underline underline-offset-2";

export function ACompleter() {
  return <span className="rounded bg-[#FFF1E8] px-2 py-0.5 font-bold text-[#9A3412]">À compléter</span>;
}

export function Partie({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-extrabold text-[#0A1F4D]">{titre}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-slate-700">{children}</div>
    </section>
  );
}

export function Lignes({ lignes }: { lignes: [string, React.ReactNode][] }) {
  return (
    <dl className="divide-y divide-slate-200">
      {lignes.map(([libelle, valeur]) => (
        <div key={libelle} className="grid gap-1 py-3 sm:grid-cols-[16rem_1fr] sm:gap-4">
          <dt className="text-slate-600">{libelle}</dt>
          <dd className="font-semibold text-slate-900 [overflow-wrap:anywhere]">{valeur ?? <ACompleter />}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PageLegale({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <EnTete />
      <div className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:py-16">
        <div>
          <nav aria-label="Fil d'Ariane" className="text-sm text-slate-600"><Link href="/" className="underline-offset-2 hover:underline">Accueil</Link> › {titre}</nav>
          <h1 className="mt-3 text-4xl font-extrabold text-[#0A1F4D]">{titre}</h1>
          {!COMPLET && <p className="mt-5 rounded-xl bg-[#FFF1E8] px-4 py-3 font-semibold text-[#9A3412]">Version de travail, à compléter avant la mise en ligne.</p>}
        </div>
        {children}
      </div>
      <BandeauBas />
    </main>
  );
}
