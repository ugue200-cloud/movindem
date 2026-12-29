"use client";
import { useState } from "react";

const Pile = ({ x, base, part, c, titre }: { x: number; base: number; part: number; c: string; titre: string }) => {
  const h = 34 + base * 0.24, p = part * 0.62 + 12, vite = { transition: "all .35s ease-out" };
  return <g>
    <text x={x} y="52" textAnchor="middle" fontSize="25" fontWeight="800" fill="#fff">{titre}</text>
    <rect x={x - 62} y={340 - h} width="124" height={h} rx="8" fill="#2F6BEA" style={vite} />
    <rect x={x - 62} y={334 - h - p} width="124" height={p} rx="8" fill={c} style={vite} />
    <text x={x} y={320 - h - p} textAnchor="middle" fontSize="38" fontWeight="800" fill={c} style={vite}>+ {part} €</text>
  </g>;
};

/** Même contrat, avant et depuis 2025 : seule la part « catastrophes naturelles » change. Taux officiels, calcul simplifié sans les taxes. */
export function PartClimat() {
  const [base, setBase] = useState(200);
  const avant = Math.round(base * 0.12), depuis = Math.round(base * 0.2);
  return (
    <div className="neon mx-auto max-w-5xl rounded-[2rem]">
      <div className="hologramme overflow-hidden rounded-[2rem] bg-[#0B0F1E] text-white">
        <h2 className="px-5 pb-3 pt-4 text-2xl font-extrabold tracking-tight sm:px-7">La part « climat » de votre contrat</h2>
        <svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="block aspect-[6/5] w-full sm:aspect-[5/2]">
          <path d="M0 340H1000M0 400L500 340L1000 400M250 400L500 340L750 400" stroke="#2F6BEA" strokeWidth="2" fill="none" opacity=".6" />
          <Pile x={385} base={base} part={avant} c="#27E0D0" titre="Avant 2025" /><Pile x={615} base={base} part={depuis} c="#FF8A3D" titre="Depuis 2025" />
          <text x="500" y="378" textAnchor="middle" fontSize="22" fontWeight="800" fill="#A9C6FF">Contrat de base : {base} €</text>
        </svg>
        <div className="px-5 pb-6 pt-4 sm:px-7">
          <label className="block"><span className="sr-only">Prix du contrat de base, par an</span>
            <input type="range" min={100} max={600} step={50} value={base} aria-valuetext={`${base} euros par an`} onChange={(e) => setBase(Number(e.target.value))} style={{ "--p": `${(base - 100) / 5}%` } as React.CSSProperties} className="curseur w-full" />
            <span aria-hidden="true" className="flex justify-between text-lg font-extrabold"><span>100 €</span><span>600 €</span></span>
          </label>
          <p aria-live="polite" className="mt-3 min-h-[5.5rem] text-xl font-extrabold leading-snug sm:min-h-[3.5rem]">Pour {base} € par an, cette part est passée de {avant} € à {depuis} €. Soit {depuis - avant} € de plus.</p>
          <p className="mt-2 text-sm">Exemple simplifié, sans les taxes. Ce n&apos;est pas un devis d&apos;assurance.</p>
        </div>
      </div>
    </div>
  );
}
