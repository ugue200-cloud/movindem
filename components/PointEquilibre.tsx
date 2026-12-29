"use client";
import { useState } from "react";

const CURSEURS = [
  { id: "avant", nom: "Votre loyer aujourd'hui", aide: "par mois", min: 200, max: 3000, pas: 50, depart: 1200 },
  { id: "apres", nom: "Votre loyer là-bas", aide: "par mois", min: 200, max: 3000, pas: 50, depart: 800 },
  { id: "plus", nom: "Ce que vous paierez en plus là-bas", aide: "par mois : voiture, essence, salaire plus bas…", min: 0, max: 1500, pas: 50, depart: 100 },
  { id: "cout", nom: "Le prix de votre déménagement", aide: "une seule fois", min: 200, max: 8000, pas: 100, depart: 1800 },
];
const euros = (n: number) => `${Math.round(n).toLocaleString("fr-FR")}\u00a0€`;

/** Quatre curseurs, une phrase : les mois s'allument quand le déménagement est payé. Rien n'est enregistré ni envoyé. */
export function PointEquilibre() {
  const [v, setV] = useState<Record<string, number>>(() => Object.fromEntries(CURSEURS.map((c) => [c.id, c.depart])));
  const [touche, setTouche] = useState(false);
  const gain = v.avant - v.apres - v.plus;
  const mois = gain > 0 ? Math.ceil(v.cout / gain) : null;
  const cases = mois === null || mois < 12 ? 12 : mois < 24 ? 24 : 36;
  const long = mois !== null && mois >= 36;
  return (
    <div className="neon mx-auto max-w-6xl rounded-[2rem]">
      <div className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[2rem] bg-[#0A0E1A] text-white lg:grid-cols-[1fr_1.15fr]">
        <div className="p-5 sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Vous partez vivre dans une ville moins chère. Vous y gagnez combien ?</h2>
          <p className="mt-1 text-base">{touche ? "Voici le résultat avec vos chiffres." : "Voici un exemple. Glissez les boutons pour mettre vos chiffres."}</p>
          <div className="mt-4 grid gap-3">
            {CURSEURS.map((c) => (
              <label key={c.id} className="block">
                <span className="flex items-end justify-between gap-3"><span className="text-lg font-bold leading-tight">{c.nom}{c.aide && <span className="block text-sm font-normal">{c.aide}</span>}</span><span className="whitespace-nowrap text-2xl font-extrabold tracking-tight text-[#FFB27A]">{euros(v[c.id])}</span></span>
                <input type="range" min={c.min} max={c.max} step={c.pas} value={v[c.id]} aria-valuetext={euros(v[c.id])} onChange={(e) => { setV({ ...v, [c.id]: Number(e.target.value) }); setTouche(true); }} style={{ "--p": `${((v[c.id] - c.min) / (c.max - c.min)) * 100}%` } as React.CSSProperties} className="curseur mt-1 w-full" />
              </label>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center bg-[radial-gradient(circle_at_80%_10%,#5A2408_0%,#141B2E_60%)] p-5 sm:p-8">
          <div aria-live="polite" className="lg:min-h-48">
            {mois === null ? <>
              <p className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{gain < 0 ? <>Non : vous perdez <span className="text-[#FFB27A]">{euros(-gain)}</span> par mois</> : "Vous ne gagnez rien, vous ne perdez rien"}</p>
              <p className="mt-3 text-lg leading-snug">On peut aussi partir pour la famille, le calme ou le travail. Mais pas pour faire des économies.</p>
            </> : <>
              <p className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Oui : vous gardez <span className="text-[#FFB27A]">{euros(gain)}</span> de plus par mois</p>
              <p className="mt-3 text-lg leading-snug">{long ? `Mais il faut environ ${Math.round(mois / 12)} ans pour payer le déménagement avec cet argent. C'est long.` : <>Au bout de <strong>{mois} mois</strong>, votre déménagement est payé. Ensuite, c&apos;est {euros(gain * 12)} par an pour vous.</>}</p>
            </>}
          </div>
          <p aria-hidden="true" className="mt-5 text-lg font-bold">Les mois après votre départ</p>
          <ol aria-hidden="true" className={`mt-2 grid gap-1.5 ${cases === 12 ? "grid-cols-4 sm:grid-cols-6" : cases === 24 ? "grid-cols-6 sm:grid-cols-8" : "grid-cols-9"}`}>
            {Array.from({ length: cases }, (_, i) => { const libre = mois !== null && i >= mois; return <li key={i} style={{ transitionDelay: `${i * 12}ms` }} className={`grid place-items-center rounded-xl font-extrabold transition-colors duration-500 ${cases === 12 ? "h-14 text-xl" : "h-10 text-base"} ${libre ? "bg-[#FF8A3D] text-[#0A0E1A] shadow-[0_0_18px_rgba(255,98,0,.65)]" : "bg-[#2B3A5E] text-white"}`}>{i + 1}</li>; })}
          </ol>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-base"><span className="flex items-center gap-2"><i aria-hidden="true" className="h-4 w-4 rounded bg-[#4A5F92]" />{mois === null ? "Pas d'économies" : "Mois qui paient le déménagement"}</span>{mois !== null && !long && <span className="flex items-center gap-2"><i aria-hidden="true" className="h-4 w-4 rounded bg-[#FF8A3D]" />Mois où l&apos;argent est pour vous</span>}</p>
          <p className="mt-3 text-sm">Calcul simple, sans les impôts ni les aides. Vos chiffres restent sur votre écran.</p>
        </div>
      </div>
    </div>
  );
}
