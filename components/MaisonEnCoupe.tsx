"use client";
import { useState } from "react";

// Hauteur, en centimètres, où se trouve l'objet : négative dans la cave.
const OBJETS = [
  { id: "cave", nom: "Cartons de la cave", h: -60, x: 150 },
  { id: "produits", nom: "Peintures et produits", h: -30, x: 262 },
  { id: "tapis", nom: "Tapis et linge", h: 4, x: 176 },
  { id: "papiers", nom: "Papiers et photos", h: 40, x: 268 },
  { id: "ordi", nom: "Ordinateur", h: 72, x: 360 },
  { id: "sante", nom: "Médicaments", h: 90, x: 448 },
];
const Y = (h: number) => (h < 0 ? 262 - h * 0.8 : 246 - h);

function Dessin({ id }: { id: string }) {
  if (id === "tapis") return <><rect x="-22" y="-9" width="44" height="9" rx="4" fill="#FF8A3D" /><circle cx="18" cy="-5" r="5" fill="#FFE3CF" /></>;
  if (id === "papiers") return <><rect x="-15" y="-24" width="30" height="24" rx="3" fill="#FFE3CF" /><path d="M-9 -17h18m-18 6h18m-18 6h11" stroke="#06245A" strokeWidth="2.5" /></>;
  if (id === "ordi") return <><rect x="-18" y="-26" width="36" height="22" rx="3" fill="#06183F" stroke="#CFE4FF" strokeWidth="3" /><path d="M-23 -2h46" stroke="#CFE4FF" strokeWidth="4" strokeLinecap="round" /></>;
  if (id === "sante") return <><rect x="-15" y="-22" width="30" height="22" rx="4" fill="#fff" /><path d="M0 -18v14m-7 -7h14" stroke="#E5482F" strokeWidth="5" /></>;
  if (id === "produits") return <><rect x="-15" y="-20" width="13" height="20" rx="2" fill="#7FB2FF" /><rect x="2" y="-26" width="13" height="26" rx="2" fill="#FFB27A" /></>;
  return <><rect x="-22" y="-20" width="22" height="20" fill="#C98B52" /><rect x="1" y="-20" width="22" height="20" fill="#E2B283" /><rect x="-10" y="-39" width="22" height="19" fill="#C98B52" /></>;
}

/** On met les objets à l'abri, puis on monte l'eau. Exemple pédagogique, sans lien avec une adresse. Rien n'est enregistré ni envoyé. */
export function MaisonEnCoupe() {
  const [eau, setEau] = useState(-100);
  const [haut, setHaut] = useState<string[]>([]);
  const touche = (o: (typeof OBJETS)[number]) => !haut.includes(o.id) && eau > o.h;
  const n = OBJETS.filter(touche).length, y = eau <= -100 ? 350 : Y(eau);
  const niveau = eau <= -100 ? "La maison est au sec" : eau < 0 ? "L'eau est dans la cave" : `${eau} cm dans le salon`;
  const mouvement = { transitionDuration: "0.5s" };
  return (
    <div className="neon mx-auto max-w-5xl rounded-[2rem]">
      <div className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[2rem] bg-[#06183F] text-white lg:grid-cols-[minmax(0,1fr)_23rem]">
        <svg viewBox="40 0 560 366" aria-hidden="true" preserveAspectRatio="xMidYMid slice" className="scene block w-full lg:h-full bg-[linear-gradient(#0A2A5E,#0E5A8A)]">
          <defs>
            <linearGradient id="eau-maison" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#5FE0DC" stopOpacity=".75" /><stop offset="1" stopColor="#0B4FA8" stopOpacity=".9" /></linearGradient>
            <filter id="halo-maison" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7" /></filter>
          </defs>
          {Array.from({ length: 22 }, (_, k) => <path key={k} d={`M${50 + ((k * 97) % 540)} ${(k * 41) % 200}l-5 16`} stroke="#9CC4FF" strokeWidth="1.5" opacity=".5" />)}
          <path d="M40 250H600V366H40Z" fill="#3A2A22" />
          <path d="M92 106L320 14L548 106Z" fill="#FF6200" /><rect x="110" y="104" width="420" height="146" fill="#F4E4D3" /><rect x="110" y="104" width="420" height="38" fill="#FFF3E4" />
          <rect x="110" y="142" width="420" height="6" fill="#94602F" /><rect x="110" y="246" width="420" height="8" fill="#94602F" /><rect x="118" y="254" width="404" height="88" fill="#59483F" />
          <path d="M470 246V148M470 246l-14 0m14 -20h-14m14 -20h-14m14 -20h-14m14 -20h-14" stroke="#94602F" strokeWidth="4" fill="none" /><rect x="128" y="172" width="38" height="44" fill="#7FB2FF" stroke="#fff" strokeWidth="4" />
          <rect x="246" y="208" width="46" height="38" fill="#C98B52" /><rect x="326" y="176" width="70" height="6" fill="#94602F" /><path d="M332 182v64m58 -64v64" stroke="#94602F" strokeWidth="5" /><path d="M430 157h36" stroke="#94602F" strokeWidth="5" />
          <text x="318" y="128" textAnchor="middle" fontSize="15" fontWeight="700" fill="#94602F" opacity={haut.length ? 0 : 1}>À l&apos;étage, tout reste au sec</text>
          {OBJETS.map((o, i) => {
            const sauf = haut.includes(o.id);
            return <g key={o.id} data-anime style={{ ...mouvement, transform: `translate(${sauf ? 156 + i * 64 : o.x}px, ${sauf ? 141 : Y(o.h)}px)` }}>{sauf && <circle cy="-14" r="20" fill="#FF8A3D" opacity=".6" filter="url(#halo-maison)" />}<g opacity={touche(o) ? 0.75 : 1}><Dessin id={o.id} /></g></g>;
          })}
          <g data-anime style={{ ...mouvement, transform: `translateY(${y}px)` }}>
            <path d="M118 0Q168 -7 219 0T320 0T421 0T522 0V260H118Z" fill="url(#eau-maison)" /><path d="M118 0Q168 -7 219 0T320 0T421 0T522 0" fill="none" stroke="#CFFBF8" strokeWidth="3" />
          </g>
          <path d="M40 342H600V366H40Z" fill="#3A2A22" /><rect x="110" y="254" width="8" height="88" fill="#2B1F19" /><rect x="522" y="254" width="8" height="88" fill="#2B1F19" />
        </svg>
        <div className="flex flex-col bg-[#0B2350] p-5 sm:p-6">
          <h2 className="text-2xl font-extrabold tracking-tight">Que mettre à l&apos;abri d&apos;abord ?</h2>
          <p className="mt-1 text-base">Touchez un objet pour le monter à l&apos;étage.</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {OBJETS.map((o) => { const sauf = haut.includes(o.id); return <button key={o.id} type="button" aria-pressed={sauf} onClick={() => setHaut(sauf ? haut.filter((z) => z !== o.id) : [...haut, o.id])} className={`min-h-12 rounded-2xl px-3 py-2 text-left text-base font-bold leading-tight transition-colors duration-300 ${sauf ? "bg-[#FF8A3D] text-[#06183F]" : "bg-[#0E2A5E] hover:bg-[#0038A8]"}`}>{o.nom}</button>; })}
          </div>
          <label className="mt-4 block text-base font-bold">Hauteur de l&apos;eau
            <input type="range" min={-100} max={100} step={5} value={eau} onChange={(e) => setEau(Number(e.target.value))} aria-valuetext={niveau} style={{ "--p": `${(eau + 100) / 2}%` } as React.CSSProperties} className="curseur mt-1 w-full" />
          </label>
          <div aria-live="polite" className="mt-2 min-h-24"><p className="text-2xl font-extrabold tracking-tight text-[#8FF0EC]">{niveau}</p><p className="mt-1 text-base leading-snug">{eau <= -100 ? "Faites monter l'eau avec le curseur." : n ? `${n} ${n > 1 ? "objets sont touchés" : "objet est touché"}. Pouvait-on ${n > 1 ? "les" : "le"} monter avant ?` : "Rien n'est touché : ce qui compte est à l'abri."}</p></div>
        </div>
      </div>
    </div>
  );
}
