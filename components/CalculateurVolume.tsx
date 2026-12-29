"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PIECES, type Forme, type Meuble } from "../lib/meubles";

const REPERES: [number, string][] = [
  [0, "Ajoutez vos meubles pour voir le volume."],
  [1200, "Repère : cela tient dans un grand utilitaire."],
  [2000, "Repère : cela tient dans un camion de 20 m³."],
  [3000, "Repère : il faut un camion de 30 m³."],
  [5000, "Repère : il faut un grand camion, de 40 à 50 m³."],
];
const repere = (t: number) => REPERES.find(([max]) => t <= max)?.[1] ?? "Repère : il faut plus d'un camion ou un semi-remorque.";
const m3 = (v: number) => (v / 100).toLocaleString("fr-FR", { maximumFractionDigits: 2 });

/** Camions des repères ci-dessus : contenance en centièmes de m³, puis taille de la caisse dessinée. */
const CAMIONS = [
  { max: 1200, nom: "Grand utilitaire", l: 290, h: 150 },
  { max: 2000, nom: "Camion de 20 m³", l: 360, h: 172 },
  { max: 3000, nom: "Camion de 30 m³", l: 420, h: 192 },
  { max: 5000, nom: "Grand camion", l: 470, h: 210 },
];
const SOL = 262;

function Formes({ formes }: { formes: readonly Forme[] }) {
  return formes.map((f, i) =>
    f[0] === "c" ? <circle key={i} cx={f[1]} cy={f[2]} r={f[3]} fill={f[4]} />
    : f[0] === "p" ? <path key={i} d={f[1]} stroke={f[2]} strokeWidth={f[3]} fill={f[4] ?? "none"} strokeLinecap="round" strokeLinejoin="round" />
    : <rect key={i} x={f[0]} y={f[1]} width={f[2]} height={f[3]} fill={f[4]} rx={f[5] ?? 0} />);
}

type Case = { x: number; y: number; l: number; h: number };
/** Partage un rectangle en cases dont la surface suit le volume de chaque objet, du plus grand au plus petit. */
function ranger(volumes: number[], l: number, h: number): Case[] {
  const somme = volumes.reduce((s, v) => s + v, 0);
  const aires = volumes.map((v) => (v / somme) * l * h);
  const cases: Case[] = [];
  let x = 0, y = 0, i = 0;
  while (i < aires.length) {
    const cote = Math.min(l, h);
    const pire = (r: number[]) => { const e = r.reduce((s, v) => s + v, 0) / cote; return Math.max(...r.map((v) => Math.max(e / (v / e), v / e / e))); };
    let rang = [aires[i]];
    while (i + rang.length < aires.length && pire([...rang, aires[i + rang.length]]) <= pire(rang)) rang = [...rang, aires[i + rang.length]];
    const epais = rang.reduce((s, v) => s + v, 0) / cote;
    let d = 0;
    for (const v of rang) {
      const long = v / epais;
      cases.push(l >= h ? { x, y: y + d, l: epais, h: long } : { x: x + d, y, l: long, h: epais });
      d += long;
    }
    if (l >= h) { x += epais; l -= epais; } else { y += epais; h -= epais; }
    i += rang.length;
  }
  return cases;
}

/** Le nombre affiché rejoint le total en une demi-seconde. */
function useDefilement(but: number) {
  const [vu, setVu] = useState(but);
  const actuel = useRef(but);
  useEffect(() => {
    const depart = actuel.current, duree = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 500;
    const debut = performance.now();
    let id = requestAnimationFrame(function pas(t) {
      const k = duree ? Math.min(1, Math.max(0, t - debut) / duree) : 1;
      actuel.current = k === 1 ? but : Math.round(depart + (but - depart) * (1 - (1 - k) ** 3));
      setVu(actuel.current);
      if (k < 1) id = requestAnimationFrame(pas);
    });
    return () => cancelAnimationFrame(id);
  }, [but]);
  return vu;
}

function Camion({ n, total, tous }: { n: Record<string, number>; total: number; tous: Meuble[] }) {
  const c = CAMIONS.find((k) => total <= k.max) ?? CAMIONS[CAMIONS.length - 1];
  const part = Math.sqrt(Math.min(1, total / c.max));
  const pris = tous.filter((m) => n[m.id]).sort((a, b) => b.v - a.v);
  // Au-delà de 36 objets, les plus nombreux tiennent dans une seule case, avec leur nombre.
  const nombre = pris.reduce((s, m) => s + n[m.id], 0);
  const seuil = nombre > 80 ? 1 : nombre > 36 ? 12 : Infinity;
  const objets = pris
    .flatMap((m) => n[m.id] > seuil ? [{ cle: m.id, m, v: m.v * n[m.id], q: n[m.id] }] : Array.from({ length: n[m.id] }, (_, i) => ({ cle: `${m.id}-${i}`, m, v: m.v, q: 1 })))
    .sort((a, b) => b.v - a.v);
  const L = c.l - 12, H = c.h - 12;
  const cases = objets.length ? ranger(objets.map((o) => o.v), L * part, H * part) : [];
  const x0 = (640 - c.l - 104) / 2, haut = SOL - c.h, cab = x0 + c.l + 6;
  return (
    <svg viewBox="0 20 640 290" aria-hidden="true" className="calcul-camion block h-full w-full">
      <defs>
        <linearGradient id="cabine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF8A3D" /><stop offset="1" stopColor="#E64F00" /></linearGradient>
        <linearGradient id="phare" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFE3B8" stopOpacity=".9" /><stop offset="1" stopColor="#FFE3B8" stopOpacity="0" /></linearGradient>
      </defs>
      <ellipse cx="320" cy="294" rx="300" ry="11" fill="#2F6BEA" opacity=".35" />
      <path d="M10 294H630" stroke="#5FE0FF" strokeWidth="2" opacity=".7" className="sol-neon" />
      <rect className="mobile" style={{ x: x0, y: haut, width: c.l, height: c.h }} rx="10" fill="#0038A8" fillOpacity=".45" stroke="#5FE0FF" strokeWidth="3" />
      {!total && <text x={x0 + c.l / 2} y={haut + c.h / 2 + 12} textAnchor="middle" fontSize="38" fontWeight="800" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.2">MOVINDEM</text>}
      {objets.map((o, i) => {
        const k = cases[i], l = Math.max(1, k.l - 3), h = Math.max(1, k.h - 3);
        const e = Math.min(l / 68, h / 60);
        return (
          <g key={o.cle} className="mobile" style={{ transform: `translate(${x0 + 6 + L - k.x - k.l + 1.5}px, ${SOL - 6 - k.y - k.h + 1.5}px)` }}>
            <g className="tombe">
              <rect className="mobile" style={{ width: l, height: h }} rx={Math.min(6, l / 6, h / 6)} fill={o.m.v < 30 ? "#FFE3CF" : "#EAF0FC"} />
              <g className="mobile" style={{ transform: `translate(${(l - 64 * e) / 2}px, ${(h - 56 * e) / 2}px) scale(${e})` }}><Formes formes={o.m.dessin} /></g>
              {o.q > 1 && l > 26 && h > 18 && <text x={l - 4} y={h - 5} textAnchor="end" fontSize="13" fontWeight="800" fill="#0A1F4D">×{o.q}</text>}
            </g>
          </g>
        );
      })}
      <rect className="mobile" style={{ x: x0, y: SOL, width: c.l + 96, height: 12 }} rx="4" fill="#050B1C" stroke="#2F6BEA" />
      <g className="mobile" style={{ transform: `translate(${cab}px, 0)` }}>
        <path key={c.max} className="faisceau" d="M92 236L250 214V290L92 250Z" fill="url(#phare)" />
        <path d="M0 262V166q0-12 12-12h38q10 0 15 9l22 42 8 8q5 5 5 12v37z" fill="url(#cabine)" />
        <path d="M22 168h26q5 0 8 5l17 32H22z" fill="#BFE9FF" /><path d="M31 201l14-29" stroke="#fff" strokeWidth="4" opacity=".7" />
        <path d="M22 220h12" stroke="#06183F" strokeWidth="4" strokeLinecap="round" /><rect x="88" y="232" width="12" height="14" rx="4" fill="#FFF3D6" />
      </g>
      {[x0 + 52, x0 + (c.max > 2000 ? 100 : 52), cab + 50].map((x, i) => (
        <g key={i} className="mobile" style={{ transform: `translate(${x}px, 272px)` }}><circle r="22" fill="#050B1C" stroke="#7FA3EE" strokeWidth="3" /><circle r="9" fill="#CBD5E1" /></g>
      ))}
    </svg>
  );
}

export function CalculateurVolume() {
  const [n, setN] = useState<Record<string, number>>({});
  const [piece, setPiece] = useState(0);
  const onglets = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const tous = PIECES.flatMap((p) => p.meubles);
  const total = tous.reduce((s, m) => s + m.v * (n[m.id] ?? 0), 0);
  const articles = tous.reduce((s, m) => s + (n[m.id] ?? 0), 0);
  const vu = useDefilement(total);
  const camion = CAMIONS.find((k) => total <= k.max);
  const part = camion ? Math.round((total / camion.max) * 100) : 100;
  const changer = (m: Meuble, d: number) => setN((a) => ({ ...a, [m.id]: Math.min(300, Math.max(0, (a[m.id] ?? 0) + d)) }));

  function ouvrir(i: number) {
    setPiece(i);
    const o = onglets.current;
    o?.children[i]?.scrollIntoView({ block: "nearest", inline: "center" });
    // Sur téléphone, on remonte au début de la pièce si la liste était déjà descendue.
    const liste = document.getElementById("pieces");
    const debut = o ? o.getBoundingClientRect().bottom : 0;
    if (liste && liste.getBoundingClientRect().top < debut - 4) scrollBy({ top: liste.getBoundingClientRect().top - debut - 8 });
  }

  function versDevis() {
    const liste = tous.filter((m) => n[m.id]).map((m) => `${n[m.id]} x ${m.nom}`).join(", ");
    try {
      sessionStorage.setItem("movindem-volume", JSON.stringify({ volume: Math.ceil(total / 100), liste }));
    } catch { /* Stockage bloqué : le client saisit le volume lui-même. */ }
    router.push("/#devis");
  }

  const bouton = "rounded-2xl bg-[#FF6200] font-extrabold text-[#06183F] transition hover:bg-[#FF8A3D] active:scale-[0.97] disabled:bg-[#24407A] disabled:text-[#B9CBF2]";
  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,35rem)_minmax(0,1fr)] lg:items-start lg:gap-8">
      <p role="status" className="sr-only">{m3(total)} m³. {repere(total)}</p>

      <div className="calcul-scene -mx-4 bg-[#06183F] px-4 lg:mx-0 lg:rounded-[2rem] lg:border lg:border-[#2F6BEA] lg:bg-[#0B2350] lg:p-6 lg:shadow-[0_0_60px_rgb(47_107_234/0.35)]">
        <div className="mx-auto h-32 max-w-lg sm:h-44 lg:h-64"><Camion n={n} total={total} tous={tous} /></div>
        <div className="hidden items-end justify-between gap-4 lg:mt-4 lg:flex">
          <p aria-hidden="true" className="whitespace-nowrap text-7xl font-extrabold leading-none tracking-tighter tabular-nums">{m3(vu)}<span className="ml-2 text-3xl tracking-normal text-[#FF9A55]">m³</span></p>
          <p className="text-right text-base font-bold leading-snug">{camion ? camion.nom : "Plus d'un camion"}<br /><span className="font-medium text-[#C9D8F8]">{camion ? `rempli à ${part} %` : "ou un semi-remorque"}</span></p>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-[#0038A8] lg:mt-4"><div className="calcul-jauge h-full origin-left rounded-full bg-gradient-to-r from-[#5FE0FF] to-[#FF6200]" style={{ transform: `scaleX(${part / 100})` }} /></div>
        <div className="flex min-h-11 items-center justify-between gap-3 py-1 text-sm leading-snug lg:mt-1 lg:text-base">
          <p>{repere(total)}</p>
          {articles > 0 && <button type="button" onClick={() => setN({})} className="min-h-11 shrink-0 font-bold underline underline-offset-4"><span className="lg:hidden">Vider</span><span className="hidden lg:inline">Tout remettre à zéro</span></button>}
        </div>
        <button type="button" onClick={versDevis} disabled={!total} className={`${bouton} mt-2 hidden w-full px-6 py-4 text-xl lg:block`}>Continuer vers mon devis</button>
      </div>

      <div className="min-w-0">
        <div ref={onglets} role="group" aria-label="Choisir une pièce" className="calcul-onglets -mx-4 flex gap-2 overflow-x-auto bg-[#06183F] px-4 py-3 lg:mx-0 lg:flex-wrap lg:gap-2.5 lg:overflow-visible lg:bg-transparent lg:px-0 lg:pt-0">
          {PIECES.map((p, i) => {
            const q = p.meubles.reduce((s, m) => s + (n[m.id] ?? 0), 0);
            return <button key={p.nom} type="button" aria-pressed={i === piece} onClick={() => ouvrir(i)} className={`relative flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3.5 font-bold transition-colors ${i === piece ? "bg-white text-[#06183F]" : "bg-[#123577] text-white hover:bg-[#0038A8]"}`}>{p.nom.replace(", garage et jardin", " et jardin")}{q > 0 && <span className="rounded-full bg-[#FF8A3D] px-2 text-sm font-extrabold text-[#06183F] lg:absolute lg:-right-1.5 lg:-top-2">{q}</span>}</button>;
          })}
        </div>
        <div id="pieces">
          {PIECES.map((p, i) => (
            <section key={p.nom} hidden={i !== piece} className="fondu pt-2">
              <h2 className="sr-only">{p.nom}</h2>
              <ul className="grid grid-cols-2 gap-3 min-[480px]:grid-cols-3 xl:grid-cols-4">
                {p.meubles.map((m) => {
                  const q = n[m.id] ?? 0;
                  return (
                    <li key={m.id} className={`calcul-tuile flex flex-col rounded-3xl border-2 p-2 ${q ? "border-[#FF8A3D] bg-[#1B3F85] shadow-[0_0_24px_rgb(255_98_0/0.4)]" : "border-[#23478F] bg-[#0E2A5E] hover:border-[#5FE0FF]"}`}>
                      {/* Toucher le dessin ajoute aussi le meuble ; au clavier, c'est le bouton +. */}
                      <div onClick={() => changer(m, 1)} className="cursor-pointer select-none rounded-2xl bg-gradient-to-b from-white to-[#D5E2FC] py-1">
                        <svg key={q} viewBox="0 0 64 56" aria-hidden="true" className={`h-20 w-full ${q ? "calcul-rebond" : ""}`}><Formes formes={m.dessin} /></svg>
                      </div>
                      <h3 className="mt-2 px-1 text-base font-bold leading-tight">{m.nom}</h3>
                      <p className="px-1 text-sm text-[#C9D8F8]">{m3(m.v)} m³</p>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <button type="button" onClick={() => changer(m, -1)} disabled={!q} aria-label={`Retirer : ${m.nom}`} className="h-11 w-11 rounded-full bg-[#0038A8] text-2xl font-bold leading-none transition active:scale-90 disabled:opacity-0">−</button>
                        <span aria-live="polite" className={`text-xl font-extrabold tabular-nums ${q ? "" : "opacity-0"}`}>{q}</span>
                        <button type="button" onClick={() => changer(m, 1)} aria-label={`Ajouter : ${m.nom}`} className="h-11 w-11 rounded-full bg-[#FF6200] text-2xl font-bold leading-none text-[#06183F] transition hover:bg-[#FF8A3D] active:scale-90">+</button>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {i < PIECES.length - 1 && <button type="button" onClick={() => ouvrir(i + 1)} className="mt-4 min-h-12 w-full rounded-2xl border-2 border-[#5FE0FF] px-5 text-lg font-bold hover:bg-[#123577]">Pièce suivante : {PIECES[i + 1].nom}</button>}
            </section>
          ))}
        </div>
      </div>

      {/* La barre n'arrive qu'au premier meuble : avant, elle cacherait le camion et les pièces. */}
      <div className={`${total ? "fondu flex" : "hidden"} sticky bottom-3 z-40 mt-5 items-center justify-between gap-3 rounded-3xl border border-[#2F6BEA] bg-[#0B2350] p-2.5 pl-5 shadow-2xl lg:hidden`}>
        <p aria-hidden="true" className="whitespace-nowrap text-3xl font-extrabold tracking-tight tabular-nums">{m3(vu)} <span className="text-xl text-[#FF9A55]">m³</span></p>
        <button type="button" onClick={versDevis} disabled={!total} className={`${bouton} min-h-12 whitespace-nowrap px-4 text-base min-[380px]:px-5 min-[380px]:text-lg`}>Vers mon devis</button>
      </div>
    </div>
  );
}
