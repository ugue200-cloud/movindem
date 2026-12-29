"use client";
import { useState } from "react";
import { CARTE, place, VILLES_CLIMAT } from "../lib/villes-climat";

const nb = (n: number, d = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

/** On glisse le bouton sous la carte : les villes qui restent sous ce nombre de jours très chauds s'allument. */
export function CarteFraicheur() {
  const [max, setMax] = useState(10);
  const allumees = VILLES_CLIMAT.filter((v) => v.chaud <= max);
  return (
    <div className="neon mx-auto max-w-6xl rounded-[2rem]">
      <div className="hologramme grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[2rem] bg-[#070B1C] text-white lg:grid-cols-[29rem_minmax(0,1fr)]">
        <div className="px-4 pb-6 pt-5 sm:px-7">
          <svg viewBox="0 0 520 480" aria-hidden="true" className="mx-auto block max-h-[25rem] w-full">
            <defs>
              <linearGradient id="fraicheur" x2="0" y2="1"><stop stopColor="#27E0D0" stopOpacity=".35" /><stop offset="1" stopColor="#FF6200" stopOpacity=".5" /></linearGradient>
              <pattern id="points-carte" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.5" fill="#9BE9FF" opacity=".5" /></pattern>
              <filter id="halo-carte" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="7" /></filter>
            </defs>
            <path d={CARTE} fill="url(#fraicheur)" /><path d={CARTE} fill="url(#points-carte)" stroke="#5FE0FF" strokeWidth="2.5" strokeLinejoin="round" />
            {VILLES_CLIMAT.map((v) => { const [x, y] = place(v.lon, v.lat), oui = v.chaud <= max; return (
              <g key={v.nom}><circle cx={x} cy={y} r="13" fill="#27E0D0" filter="url(#halo-carte)" className="transition-opacity duration-500" opacity={oui ? 1 : 0} /><circle cx={x} cy={y} r={oui ? 7 : 4.5} fill={oui ? "#fff" : "#6F7FA6"} className="transition-colors duration-500" /></g>); })}
          </svg>
          <label className="mt-2 block text-balance text-center text-lg font-bold leading-tight">Combien de jours à 30 °C acceptez-vous par an ?
            <span className="mt-1 block text-4xl font-extrabold tracking-tight text-[#5FF0E2]">{max} jours</span>
            <input type="range" min={0} max={60} step={1} value={max} aria-valuetext={`${max} jours, ${allumees.length} villes allumées`} onChange={(e) => setMax(Number(e.target.value))} style={{ "--p": `${(max / 60) * 100}%` } as React.CSSProperties} className="curseur mt-2 w-full" />
          </label>
        </div>
        <div className="border-t border-[#5FE0FF]/30 p-5 sm:p-7 lg:border-l lg:border-t-0">
          <p aria-live="polite" className="text-2xl font-extrabold tracking-tight sm:text-3xl">{allumees.length === 0 ? "Aucune ville ne s'allume" : `${allumees.length} ${allumees.length > 1 ? "villes s'allument" : "ville s'allume"} sur ${VILLES_CLIMAT.length}`}</p>
          <div className="mt-3 lg:min-h-[28rem]">
            {allumees.length === 0 ? <p className="text-lg">Même à Brest, il arrive de passer 30 °C.</p> :
              <table className="w-full text-left tabular-nums"><caption className="sr-only">Villes allumées, dans l&apos;ordre alphabétique</caption>
                <thead><tr className="text-sm leading-tight text-[#BFD4FF]"><th scope="col" className="py-1.5 font-semibold">Ville</th><th scope="col" className="px-1 text-right font-semibold">Jours à 30&nbsp;°C</th><th scope="col" className="px-1 text-right font-semibold">Loyer au&nbsp;m²</th><th scope="col" className="text-right font-semibold">Étudiants</th></tr></thead>
                <tbody>{allumees.map((v) => <tr key={v.nom} className="fondu border-t border-white/15 text-base"><th scope="row" className="py-[0.28rem] font-extrabold leading-tight">{v.nom}</th><td className="px-1 text-right font-bold text-[#5FF0E2]">{v.chaud < 1 ? "moins de 1" : nb(Math.round(v.chaud))}</td><td className="whitespace-nowrap px-1 text-right">{nb(v.loyer, 1)} €</td><td className="text-right">{nb(Math.round(v.etudiants / 1000) * 1000)}</td></tr>)}</tbody>
              </table>}
          </div>
        </div>
      </div>
    </div>
  );
}
