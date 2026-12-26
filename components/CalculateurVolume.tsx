"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PIECES, type Forme, type Meuble } from "../lib/meubles";

const REPERES: [number, string][] = [
  [0, "Ajoutez vos meubles pour voir le volume."],
  [1200, "Repère : cela tient dans un grand utilitaire."],
  [2000, "Repère : cela tient dans un camion de 20 m³."],
  [3000, "Repère : il faut un camion de 30 m³."],
  [5000, "Repère : il faut un grand camion, de 40 à 50 m³."],
];
const repere = (t: number) => REPERES.find(([max]) => t <= max)?.[1] ?? "Repère : il faut plus d'un camion ou un semi-remorque.";
const m3 = (v: number) => (v / 100).toLocaleString("fr-FR", { maximumFractionDigits: 2 });

function Dessin({ formes }: { formes: readonly Forme[] }) {
  return (
    <svg viewBox="0 0 64 56" aria-hidden="true" className="h-20 w-full sm:h-24">
      {formes.map((f, i) =>
        f[0] === "c" ? <circle key={i} cx={f[1]} cy={f[2]} r={f[3]} fill={f[4]} />
        : f[0] === "p" ? <path key={i} d={f[1]} stroke={f[2]} strokeWidth={f[3]} fill={f[4] ?? "none"} strokeLinecap="round" strokeLinejoin="round" />
        : <rect key={i} x={f[0]} y={f[1]} width={f[2]} height={f[3]} fill={f[4]} rx={f[5] ?? 0} />)}
    </svg>
  );
}

export function CalculateurVolume() {
  const [n, setN] = useState<Record<string, number>>({});
  const router = useRouter();
  const tous = PIECES.flatMap((p) => p.meubles);
  const total = tous.reduce((s, m) => s + m.v * (n[m.id] ?? 0), 0);
  const articles = tous.reduce((s, m) => s + (n[m.id] ?? 0), 0);
  const changer = (m: Meuble, d: number) => setN((a) => ({ ...a, [m.id]: Math.min(300, Math.max(0, (a[m.id] ?? 0) + d)) }));

  function versDevis() {
    const liste = tous.filter((m) => n[m.id]).map((m) => `${n[m.id]} x ${m.nom}`).join(", ");
    try {
      sessionStorage.setItem("movindem-volume", JSON.stringify({ volume: Math.ceil(total / 100), liste }));
    } catch { /* Stockage bloqué : le client saisit le volume lui-même. */ }
    router.push("/#devis");
  }

  return (
    <div>
      {PIECES.map((p) => (
        <section key={p.nom} className="mt-12 first:mt-0">
          <h2 className="text-2xl font-extrabold text-[#0A1F4D] sm:text-3xl">{p.nom}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {p.meubles.map((m) => {
              const q = n[m.id] ?? 0;
              return (
                <li key={m.id} className={`flex flex-col rounded-2xl border-2 p-3 transition-colors ${q ? "border-[#FF5500] bg-[#FFF1E8]" : "border-transparent bg-[#EAF0FC]"}`}>
                  <Dessin formes={m.dessin} />
                  <h3 className="mt-2 font-bold leading-snug text-[#0A1F4D]">{m.nom}</h3>
                  <p className="text-sm text-slate-700">{m3(m.v)} m³</p>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <button type="button" onClick={() => changer(m, -1)} disabled={!q} aria-label={`Retirer : ${m.nom}`} className="h-11 w-11 rounded-full bg-white text-2xl font-bold leading-none text-[#0A1F4D] hover:bg-slate-100 disabled:opacity-40">−</button>
                    <span aria-live="polite" className="text-xl font-extrabold text-[#0A1F4D]">{q}</span>
                    <button type="button" onClick={() => changer(m, 1)} aria-label={`Ajouter : ${m.nom}`} className="h-11 w-11 rounded-full bg-[#0038A8] text-2xl font-bold leading-none text-white hover:bg-[#0A1F4D]">+</button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <div className="sticky bottom-3 z-40 mt-10 rounded-3xl bg-[#0A1F4D] p-4 text-white shadow-2xl sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-7">
        <div className="flex items-center gap-4 sm:gap-6">
          <p role="status" className="whitespace-nowrap text-3xl font-extrabold sm:text-4xl">{m3(total)} m³</p>
          <div className="text-sm leading-snug">
            <p>{repere(total)}</p>
            {articles > 0 && <button type="button" onClick={() => setN({})} className="py-1 font-semibold underline underline-offset-2">Tout remettre à zéro</button>}
          </div>
        </div>
        <button type="button" onClick={versDevis} disabled={!total} className="mt-3 w-full rounded-xl bg-[#FF5500] px-6 py-3.5 text-lg font-extrabold text-[#0A1F4D] transition hover:bg-[#FF7A33] disabled:opacity-50 sm:mt-0 sm:w-auto">Continuer vers mon devis</button>
      </div>
    </div>
  );
}
