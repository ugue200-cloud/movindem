"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { verdict, type Mesures } from "../lib/passage";

const EXEMPLES: { nom: string; d: [number, number, number] }[] = [{ nom: "Canapé 2 places", d: [160, 90, 75] }, { nom: "Canapé 3 places", d: [210, 95, 85] }, { nom: "Armoire", d: [120, 60, 200] }];
const CHAMPS: { titre: string; c: [keyof Mesures, string][] }[] = [
  { titre: "Le meuble", c: [["longueur", "Longueur"], ["profondeur", "Profondeur"], ["hauteur", "Hauteur"]] },
  { titre: "Le passage", c: [["couloir", "Couloir"], ["porteL", "Porte, largeur"], ["porteH", "Porte, hauteur"]] },
  { titre: "La fenêtre", c: [["fenetreL", "Largeur"], ["fenetreH", "Hauteur"]] },
];
const DEPART: Mesures = { longueur: 160, profondeur: 90, hauteur: 75, couloir: 100, porteL: 80, porteH: 204, fenetreL: 110, fenetreH: 125 };
const TEXTES = {
  passe: { t: "Ça devrait passer", c: "#8FF0C4" },
  juste: { t: "C'est très juste", c: "#FFD27A" },
  fenetre: { t: "Plutôt par la fenêtre", c: "#FFB27A" },
  bloque: { t: "Ça bloque des deux côtés", c: "#FFB0A3" },
};
const SOL = 330;

/** Le meuble tourne dans le couloir, à l'échelle. Rien n'est enregistré ni envoyé. */
export function PassageMeuble() {
  const [saisie, setSaisie] = useState<Record<keyof Mesures, string>>(() => Object.fromEntries(Object.entries(DEPART).map(([k, v]) => [k, String(v)])) as Record<keyof Mesures, string>);
  const [t, setT] = useState(1);
  const image = useRef(0);
  const boite = useRef<HTMLDivElement>(null);
  const m = Object.fromEntries(Object.entries(saisie).map(([k, v]) => [k, Number(v)])) as Mesures;
  const valide = Object.values(m).every((v) => v >= 20 && v <= 400);
  const r = verdict(valide ? m : DEPART);
  const jouer = () => {
    cancelAnimationFrame(image.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setT(1);
    let debut = 0;
    const pas = (h: number) => { debut ||= h; const x = Math.min(1, (h - debut) / 3200); setT(x); if (x < 1) image.current = requestAnimationFrame(pas); };
    image.current = requestAnimationFrame(pas);
  };
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); jouer(); } }, { threshold: 0.4 });
    if (boite.current) o.observe(boite.current);
    return () => { o.disconnect(); cancelAnimationFrame(image.current); };
  }, []);
  const changer = (n: Partial<Record<keyof Mesures, string>>) => { setSaisie({ ...saisie, ...n }); jouer(); };

  // Trois temps : il arrive, il tourne contre le mur, il entre. S'il se bloque, il s'arrête à l'angle exact.
  const { l, w } = r.pose, coince = r.bloqueA !== null;
  const doux = (x: number) => x * x * (3 - 2 * x);
  const arrive = doux(Math.min(1, t / 0.3)), tourne = doux(Math.min(1, Math.max(0, (t - 0.3) / 0.45))), entre = coince ? 0 : doux(Math.max(0, (t - 0.75) / 0.25));
  const deg = tourne * (r.bloqueA ?? 90), s = Math.sin((deg * Math.PI) / 180), c = Math.cos((deg * Math.PI) / 180);
  const x0 = l * c + (1 - arrive) * 260, y0 = entre * Math.max(0, m.couloir + 14);
  const arrete = coince && t >= 0.75, couleur = arrete ? "#FF6B57" : "#FF8A3D";
  const { couloir: k, porteL: d } = valide ? m : DEPART;
  const mur = SOL - k;
  return (
    <div className="neon mx-auto max-w-5xl rounded-[2rem]">
      <div ref={boite} className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[2rem] bg-[#06183F] text-white lg:grid-cols-[25rem_minmax(0,1fr)]">
        <div className="p-5 sm:p-6">
          <h2 className="text-2xl font-extrabold tracking-tight">Testez votre meuble</h2>
          <div className="mt-3 flex flex-wrap gap-2">{EXEMPLES.map((e) => { const ok = e.d.map(String).join() === [saisie.longueur, saisie.profondeur, saisie.hauteur].join(); return <button key={e.nom} type="button" aria-pressed={ok} onClick={() => changer({ longueur: String(e.d[0]), profondeur: String(e.d[1]), hauteur: String(e.d[2]) })} className={`rounded-full px-3.5 py-2.5 text-sm font-bold transition-colors ${ok ? "bg-[#FF6200] text-[#06183F]" : "bg-[#1B4791] hover:bg-[#0038A8]"}`}>{e.nom}</button>; })}</div>
          {CHAMPS.map((g) => (
            <fieldset key={g.titre} className="mt-4">
              <legend className="text-base font-extrabold text-[#FFB27A]">{g.titre} <span className="font-semibold text-white">(en cm)</span></legend>
              <div className="mt-1.5 grid grid-cols-3 gap-2">{g.c.map(([cle, nom]) => <label key={cle} className="flex flex-col justify-end text-sm font-semibold leading-tight">{nom}<input type="number" inputMode="numeric" min={20} max={400} value={saisie[cle]} onChange={(e) => changer({ [cle]: e.target.value })} className="mt-1 w-full rounded-xl bg-white px-3 py-2 text-lg font-extrabold tabular-nums text-[#06245A]" /></label>)}</div>
            </fieldset>
          ))}
        </div>
        <div className="order-first flex flex-col bg-[#0B2350] lg:order-none">
          <svg viewBox="-24 0 384 354" aria-hidden="true" className="scene mx-auto block max-h-[21rem] w-full flex-1">
            <defs>
              <pattern id="quadrillage" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#2F6BEA" strokeWidth=".6" opacity=".55" /></pattern>
              <filter id="lueur-meuble" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9" /></filter>
              <clipPath id="plan"><rect x="-12" y="0" width="372" height="342" /></clipPath>
            </defs>
            <rect x="-24" width="384" height="354" fill="url(#quadrillage)" />
            <g clipPath="url(#plan)">
              <text x="350" y={Math.max(24, mur - 24)} textAnchor="end" fontSize="14" fontWeight="700" fill="#CFE4FF">La pièce</text>
              <text x="350" y={SOL - 10} textAnchor="end" fontSize="14" fontWeight="700" fill="#CFE4FF">Le couloir</text>
              <g transform={`matrix(${-c} ${-s} ${s} ${-c} ${x0} ${SOL - y0})`}>
                <rect width={l} height={w} rx="9" fill={couleur} opacity=".75" filter="url(#lueur-meuble)" />
                <rect width={l} height={w} rx="9" fill={couleur} /><rect x="4" y="4" width={l - 8} height={Math.min(16, w / 4)} rx="5" fill="#06183F" opacity=".45" />
                <path d={`M${l / 2} ${Math.min(22, w / 3)}V${w - 5}`} stroke="#06183F" strokeWidth="2" opacity=".45" />
              </g>
              <g stroke="#CFE4FF" strokeWidth="6" strokeLinecap="round" className="sol-neon"><path d={`M-4 ${SOL + 4}H360M-4 ${SOL + 4}V${mur}`} fill="none" /><path d={`M${d + 3} ${mur - 3}H360`} /></g>
              <path d={`M-4 ${mur - 6}V4H150M250 4H360`} fill="none" stroke="#5C8DF5" strokeWidth="3" />
              <path d="M150 4H250" stroke={r.etat === "fenetre" && t === 1 ? "#FF8A3D" : "#5C8DF5"} strokeWidth="8" strokeDasharray="14 6" />
              {r.etat === "fenetre" && t === 1 && <g className="tombe"><path d="M200 12v44m-13 -14l13 14l13 -14" fill="none" stroke="#FF8A3D" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><text x="222" y="44" fontSize="15" fontWeight="800" fill="#FFB27A">Par ici</text></g>}
              {arrete && <circle key={deg} className="tombe" cx={d + 3} cy={mur - 3} r="11" fill="none" stroke="#FF6B57" strokeWidth="5" />}
            </g>
          </svg>
          <div aria-live="polite" className="min-h-40 bg-[#06183F] p-5 sm:px-6">
            {valide ? <>
              <p className="text-3xl font-extrabold tracking-tight" style={{ color: TEXTES[r.etat].c }}>{TEXTES[r.etat].t}</p>
              <p className="mt-1.5 text-base leading-snug">
                {r.etat === "passe" && <>Meuble {r.pose.nom}. Protégez les angles et gardez deux personnes pour le guider.</>}
                {r.etat === "juste" && <>Meuble {r.pose.nom}, il reste moins de 4 cm. Retirez les pieds et sortez la porte de ses gonds avant d&apos;essayer.</>}
                {r.etat === "fenetre" && <>Il se bloque à l&apos;entrée, mais votre fenêtre semble assez grande. <Link href="/services/monte-meubles" className="font-bold underline underline-offset-4">Voir notre monte-meubles</Link></>}
                {r.etat === "bloque" && <>Essayez sans les pieds ni les accoudoirs, si le meuble se démonte. Sinon, montrez-le à un conseiller pendant la visio.</>}
              </p>
            </> : <p className="text-lg font-bold text-[#FFB27A]">Entrez des mesures entre 20 et 400 cm.</p>}
            <button type="button" onClick={jouer} className="mt-3 rounded-full bg-white px-5 py-2.5 text-base font-extrabold text-[#06245A] transition-colors hover:bg-[#FFE3CF]">Revoir le passage</button>
          </div>
        </div>
      </div>
    </div>
  );
}
