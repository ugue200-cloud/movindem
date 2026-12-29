"use client";
import Link from "next/link";
import { useState } from "react";

export type Objet = { id: string; nom: string; v: number };
type Bloc = [x: number, y: number, z: number, l: number, p: number, h: number, dessus: string, gauche: string, droite: string];
const S = 23;
const pt = (x: number, y: number, z: number) => `${(240 + (x - y) * 0.866 * S).toFixed(1)} ${(128 + (x + y) * 0.5 * S - z * S).toFixed(1)}`;
const face = (...p: [number, number, number][]) => `M${p.map((q) => pt(...q)).join("L")}Z`;
const O = ["#FFB27A", "#FF6200", "#C94700"] as const, B = ["#A9C6FF", "#2F6BEA", "#0038A8"] as const, W = ["#FFFFFF", "#DCE7FF", "#A9C0F2"] as const, K = ["#E2B283", "#C98B52", "#94602F"] as const;

/** Meubles dessinés en volume, du fond vers l'avant. */
const DESSINS: Record<string, (a: (id: string) => boolean) => Bloc[]> = {
  lit1: () => [[0.3, 0.3, 0, 2.3, 4.6, 0.5, ...K], [0.3, 0.3, 0.5, 2.3, 4.6, 0.5, ...W], [0.3, 1.8, 1, 2.3, 3.1, 0.18, ...O], [0.6, 0.5, 1, 1.7, 0.9, 0.25, ...W]],
  bureau: () => [[3.3, 0.3, 0, 0.15, 1.5, 1.5, ...K], [6, 0.3, 0, 0.15, 1.5, 1.5, ...K], [3.2, 0.3, 1.5, 3, 1.5, 0.15, ...K], [4.4, 0.6, 1.65, 1, 0.7, 0.08, ...B]],
  commode: () => [[0.3, 5.4, 0, 1.2, 2.2, 1.6, ...B]],
  tele: (a) => [[0.6, 5.6, a("commode") ? 1.6 : 0, 0.15, 1.8, 1.1, "#7FB2FF", "#050B1C", "#CFE4FF"]],
  siege: () => [[4.1, 2.3, 0.7, 1.1, 1.1, 0.2, ...O], [4.55, 2.75, 0, 0.2, 0.2, 0.7, ...W], [4.1, 3.3, 0.9, 1.1, 0.15, 0.9, ...O]],
  frigo: () => [[6.7, 0.3, 0, 1.4, 1.3, 2.1, ...W], [6.7, 0.3, 2.15, 1.4, 1.3, 1.2, ...W]],
  basse: () => [[2.8, 5.8, 0, 1, 1.7, 0.6, ...K]],
  lavelinge: () => [[8.3, 0.3, 0, 1.4, 1.3, 1.6, ...W], [8.6, 1.6, 0.5, 0.8, 0.03, 0.7, ...B]],
  micro: (a) => [[8.45, 0.4, a("lavelinge") ? 1.6 : 0, 1.1, 0.9, 0.6, ...B]],
  canape2: () => [[4.8, 5, 0, 1.7, 3.2, 0.75, ...B], [6.2, 5, 0.75, 0.4, 3.2, 0.75, ...B], [4.8, 5, 0.75, 1.4, 0.35, 0.35, ...B], [4.8, 7.85, 0.75, 1.4, 0.35, 0.35, ...B]],
  carton: () => [[7.8, 5.4, 0, 1.2, 1.2, 1, ...K], [7.8, 6.7, 0, 1.2, 1.2, 1, ...K], [7.9, 5.6, 1, 1.1, 1.1, 0.9, ...K], [7.8, 8, 0, 1.2, 1.2, 1, ...K]],
};
const ORDRE = Object.keys(DESSINS);

/** On meuble le studio en touchant les objets : le volume s'additionne. Rien n'est enregistré ni envoyé. */
export function StudioAMeubler({ objets }: { objets: Objet[] }) {
  const [pris, setPris] = useState<string[]>(["lit1", "carton"]);
  const a = (id: string) => pris.includes(id);
  const total = objets.reduce((s, o) => s + (a(o.id) ? o.v : 0), 0);
  const camion = !total ? "Touchez un objet pour commencer." : total <= 300 ? "Un petit utilitaire peut suffire." : total <= 600 ? "Prévoyez un fourgon moyen, de 6 m³ environ." : "Prévoyez un fourgon plus grand, de 8 à 12 m³.";
  return (
    <div className="neon mx-auto max-w-5xl rounded-[2rem]">
      <div className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[2rem] bg-[#06183F] text-white lg:grid-cols-[minmax(0,1fr)_25rem]">
        <svg viewBox="20 0 440 376" aria-hidden="true" className="scene block w-full self-center bg-[radial-gradient(circle_at_50%_40%,#0038A8_0%,#06183F_75%)] lg:h-full lg:max-h-[31rem]">
          <defs><filter id="halo-studio" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12" /></filter></defs>
          <path d={face([0, 0, 0], [10, 0, 0], [10, 10, 0], [0, 10, 0])} fill="#2F6BEA" opacity=".6" filter="url(#halo-studio)" />
          <path d={face([0, 0, 0], [0, 10, 0], [0, 10, 5], [0, 0, 5])} fill="#0E2A5E" stroke="#4D8BFF" strokeWidth="2" /><path d={face([0, 0, 0], [10, 0, 0], [10, 0, 5], [0, 0, 5])} fill="#123577" stroke="#4D8BFF" strokeWidth="2" />
          <path d={face([0, 1.2, 1.8], [0, 4.4, 1.8], [0, 4.4, 4.4], [0, 1.2, 4.4])} fill="#FFC98F" /><path d={`M${pt(0, 2.8, 1.8)}L${pt(0, 2.8, 4.4)}`} stroke="#0E2A5E" strokeWidth="4" />
          <path d={face([0, 0, 0], [10, 0, 0], [10, 10, 0], [0, 10, 0])} fill="#0B2350" stroke="#7FB2FF" strokeWidth="2.5" className="sol-neon" />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${pt(i + 1, 0, 0)}L${pt(i + 1, 10, 0)}M${pt(0, i + 1, 0)}L${pt(10, i + 1, 0)}`} stroke="#2F6BEA" strokeWidth=".8" opacity=".6" />)}
          {ORDRE.filter(a).map((id) => (
            <g key={id} className="tombe">
              {DESSINS[id](a).map(([x, y, z, l, p, h, d, g, r], i) => (
                <g key={i} strokeLinejoin="round" strokeWidth=".6">
                  <path d={face([x, y + p, z], [x + l, y + p, z], [x + l, y + p, z + h], [x, y + p, z + h])} fill={g} stroke={g} />
                  <path d={face([x + l, y, z], [x + l, y + p, z], [x + l, y + p, z + h], [x + l, y, z + h])} fill={r} stroke={r} />
                  <path d={face([x, y, z + h], [x + l, y, z + h], [x + l, y + p, z + h], [x, y + p, z + h])} fill={d} stroke={d} />
                </g>
              ))}
            </g>
          ))}
        </svg>
        <div className="flex flex-col bg-[#0B2350] p-5 sm:p-6">
          <h2 className="text-2xl font-extrabold tracking-tight">Meublez votre studio</h2>
          <p className="mt-1 text-base">Touchez ce que vous emportez.</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {objets.map((o) => <button key={o.id} type="button" aria-pressed={a(o.id)} onClick={() => setPris(a(o.id) ? pris.filter((x) => x !== o.id) : [...pris, o.id])} className={`min-h-12 rounded-2xl px-3 py-2 text-left text-base font-bold leading-tight transition-colors duration-300 ${a(o.id) ? "bg-[#FF8A3D] text-[#06183F]" : "bg-[#0E2A5E] hover:bg-[#0038A8]"}`}>{o.nom}</button>)}
          </div>
          <div aria-live="polite" className="mt-auto pt-5">
            <p className="text-5xl font-extrabold tracking-tighter tabular-nums">{(total / 100).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} m³</p>
            <p className="mt-1.5 text-base">{camion} <Link href="/calculateur-volume" className="font-bold underline underline-offset-4">Calcul complet</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
