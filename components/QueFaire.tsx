"use client";
import { useState } from "react";

const OBJETS = ["Le vélo du garage", "Le vieux canapé", "Les livres du couloir", "La machine à pain", "Le manteau d'hiver", "La télé de la chambre", "Les jouets de bébé", "Le service à fondue"];
const QUESTIONS = ["Utilisé cette année ?", "En bon état ?", "Vaut-il le temps d'une annonce ?"];
const FINS = {
  garder: { titre: "On garde", texte: "Il sert vraiment : il mérite sa place dans le camion.", pile: "Garder", c: ["#2F6BEA", "#0038A8", "#5C8DF5"] },
  donner: { titre: "On donne", texte: "Proche, voisin ou association. Appelez avant de vous déplacer : tout n'est pas accepté.", pile: "Donner", c: ["#DCE7FF", "#A9C0F2", "#F4F7FF"] },
  vendre: { titre: "On vend", texte: "Publiez l'annonce tôt, et fixez une date limite. Passé ce jour, donnez-le.", pile: "Vendre", c: ["#FF7417", "#C94700", "#FFA45C"] },
  jeter: { titre: "On s'en sépare", texte: "Déchèterie, encombrants ou magasin selon l'objet. Pas sur le trottoir sans l'accord de la mairie.", pile: "Jeter", c: ["#C98B52", "#94602F", "#E2B283"] },
};
type Fin = keyof typeof FINS;
const decider = (r: boolean[]): Fin | null => (r[0] ? "garder" : r[1] === false ? "jeter" : r.length === 3 ? (r[2] ? "vendre" : "donner") : null);

function Carton({ n, c }: { n: number; c: string[] }) {
  const id = `faisceau-${c[0].slice(1)}`;
  return (
    <svg viewBox="0 0 200 190" aria-hidden="true" className="mx-auto w-full max-w-44 overflow-visible">
      <defs><linearGradient id={id} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={c[2]} /><stop offset="1" stopColor={c[2]} stopOpacity="0" /></linearGradient></defs>
      <ellipse cx="100" cy="176" rx="96" ry="22" fill="none" stroke={c[0]} strokeWidth="2" opacity=".7" /><ellipse cx="100" cy="176" rx="74" ry="16" fill="none" stroke={c[0]} strokeWidth="1.5" strokeDasharray="6 7" />
      <path d="M100 74L184 100L100 128L16 100Z" fill="#06183F" />
      {Array.from({ length: Math.min(n, 5) }, (_, i) => {
        const x = 100 + [0, -30, 30, -14, 16][i], y = 104 - [0, 4, 4, 26, 28][i];
        return <g key={i} className="tombe" style={{ transformBox: "fill-box", transformOrigin: "center" }}><path d={`M${x} ${y - 30}l22 8v20l-22 9l-22 -9v-20z`} fill={c[2]} /><path d={`M${x} ${y - 14}l22 -8v20l-22 9z`} fill={c[1]} /><path d={`M${x} ${y - 14}l-22 -8l22 -8l22 8z`} fill="#fff" opacity=".55" /></g>;
      })}
      {n > 0 && <path key={n} className="faisceau" d="M16 100L-6 -30H206L184 100L100 128Z" fill={`url(#${id})`} />}
      <path d="M16 100L100 128V188L16 158Z" fill={c[0]} /><path d="M184 100L100 128V188L184 158Z" fill={c[1]} />
      <path d="M16 100L100 128L84 146L0 116Z" fill={c[2]} /><path d="M184 100L100 128L116 146L200 116Z" fill={c[0]} />
    </svg>
  );
}

/** On trie objet par objet : les cartons se remplissent. Rien n'est enregistré ni envoyé. */
export function QueFaire() {
  const [objet, setObjet] = useState(0);
  const [r, setR] = useState<boolean[]>([]);
  const [piles, setPiles] = useState<Record<Fin, number>>({ garder: 0, donner: 0, vendre: 0, jeter: 0 });
  const fin = decider(r);
  const repondre = (v: boolean) => {
    const suite = [...r, v], f = decider(suite);
    setR(suite);
    if (f) setPiles({ ...piles, [f]: piles[f] + 1 });
  };
  const bouton = "min-w-32 rounded-2xl px-7 py-4 text-xl font-extrabold transition-transform hover:scale-105 active:scale-95 motion-reduce:transform-none";
  return (
    <div className="neon rounded-[2.5rem]">
      <div className="grid overflow-hidden rounded-[2.5rem] bg-[#06183F] text-white lg:grid-cols-[1fr_1.1fr]">
        <div className="p-6 sm:p-10">
          <h2 className="text-lg font-extrabold text-[#FFB27A]">Essayez avec : {OBJETS[objet % OBJETS.length].toLowerCase()}</h2>
          <div aria-live="polite" className="mt-4 min-h-52">
            <div key={`${objet}-${r.length}`} className="fondu">
              <p className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{fin ? FINS[fin].titre : QUESTIONS[r.length]}</p>
              {fin && <p className="mt-4 text-lg">{FINS[fin].texte}</p>}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {fin ? <button type="button" onClick={() => { setR([]); setObjet(objet + 1); }} className={`${bouton} bg-[#FF6200] text-[#06183F]`}>Un autre objet</button>
              : <><button type="button" onClick={() => repondre(true)} className={`${bouton} bg-[#FF6200] text-[#06183F]`}>Oui</button><button type="button" onClick={() => repondre(false)} className={`${bouton} bg-white text-[#06183F]`}>Non</button></>}
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-3 bg-[#0B2350] p-4 sm:p-6">
          {(Object.keys(FINS) as Fin[]).map((f) => <div key={f} className={`flex flex-col-reverse rounded-[1.75rem] p-4 pt-8 transition-colors duration-500 ${fin === f ? "bg-[#1B4791]" : "bg-[#0E2A5E]"}`}><dt className="mt-3 text-center text-lg font-bold">{FINS[f].pile}</dt><dd className="relative"><Carton n={piles[f]} c={FINS[f].c} /><span key={piles[f]} className="fondu absolute -top-5 right-0 text-3xl font-extrabold tabular-nums">{piles[f]}</span></dd></div>)}
        </dl>
      </div>
    </div>
  );
}
