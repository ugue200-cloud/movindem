"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type Scene = { texte: string; dessin: () => ReactNode };
type V = React.CSSProperties;
export const d = (s: number, plus: Record<string, string | number> = {}) => ({ "--d": `${s}s`, ...plus }) as V;

export function Etiquette({ x, y, texte, sous, attente = 0, fond = "#fff", encre = "#06245A", l = 150 }: { x: number; y: number; texte: string; sous?: string; attente?: number; fond?: string; encre?: string; l?: number }) {
  return <g className="pop" style={d(attente)}><rect x={x - l / 2} y={y} width={l} height={sous ? 62 : 46} rx="16" fill={fond} /><text x={x} y={y + 33} textAnchor="middle" fontSize="29" fontWeight="800" fill={encre}>{texte}</text>{sous && <text x={x} y={y + 53} textAnchor="middle" fontSize="16" fontWeight="700" fill={encre}>{sous}</text>}</g>;
}

export function Personnage({ x, y = 340, e = 1, humeur = "calme", bras = "bas", homme = false, couleur, cheveux }: { x: number; y?: number; e?: number; humeur?: "calme" | "triste" | "joie"; bras?: "bas" | "haut" | "montre"; homme?: boolean; couleur?: string; cheveux?: string }) {
  const B = couleur ?? (homme ? "#0E8A93" : "#FF6200"), P = homme ? "#D99E73" : "#F2C29B", C = cheveux ?? (homme ? "#22160F" : "#5A2E1A");
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <ellipse cy="1" rx="34" ry="6" fill="#000" opacity=".25" />
      {!homme && <path d="M-26 -132Q-32 -84 -20 -80H20Q32 -84 26 -132Z" fill={C} />}
      <path d="M-9 -48V-6M9 -48V-6" stroke="#0038A8" strokeWidth="15" strokeLinecap="round" /><path d="M-18 -3h12M6 -3h12" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      {bras === "haut" ? <><g className="salue" style={{ transformOrigin: "100% 100%" }}><path d="M-18 -90L-44 -128" stroke={B} strokeWidth="12" strokeLinecap="round" /><circle cx="-47" cy="-133" r="7" fill={P} /></g><g className="salue" style={{ transformOrigin: "0% 100%" }}><path d="M18 -90L44 -128" stroke={B} strokeWidth="12" strokeLinecap="round" /><circle cx="47" cy="-133" r="7" fill={P} /></g></>
        : <><path d="M-19 -90L-29 -58" stroke={B} strokeWidth="12" strokeLinecap="round" /><circle cx="-31" cy="-52" r="7" fill={P} />{bras === "montre" ? <><path d="M18 -90L50 -98" stroke={B} strokeWidth="12" strokeLinecap="round" /><circle cx="57" cy="-100" r="7" fill={P} /></> : <><path d="M19 -90L29 -58" stroke={B} strokeWidth="12" strokeLinecap="round" /><circle cx="31" cy="-52" r="7" fill={P} /></>}</>}
      <path d="M-22 -48V-82Q-22 -100 0 -100T22 -82V-48Q0 -40 -22 -48Z" fill={B} />
      <rect x="-6" y="-108" width="12" height="12" fill="#E3AC82" /><circle cy="-128" r="25" fill={P} />
      <path d="M-26 -126Q-28 -158 0 -157T26 -126Q18 -146 2 -145T-26 -126Z" fill={C} />
      <g className="cligne"><circle cx="-9" cy="-128" r="3.6" fill="#1C1410" /><circle cx="9" cy="-128" r="3.6" fill="#1C1410" /></g>
      {humeur === "joie" ? <path d="M-10 -118Q0 -104 10 -118Z" fill="#fff" stroke="#8A3B1E" strokeWidth="2" /> : <path d={humeur === "triste" ? "M-8 -111Q0 -119 8 -111" : "M-7 -115Q0 -110 7 -115"} fill="none" stroke="#8A3B1E" strokeWidth="3" strokeLinecap="round" />}
      {humeur === "triste" && <path d="M-14 -138l9 -4M14 -138l-9 -4" stroke={C} strokeWidth="3" strokeLinecap="round" />}
      <circle cx="-16" cy="-119" r="4" fill="#FF9A76" opacity=".7" /><circle cx="16" cy="-119" r="4" fill="#FF9A76" opacity=".7" />
    </g>
  );
}

export const Immeuble = ({ x, h, l = 90, c = "#1B2A50", bas = 340 }: { x: number; h: number; l?: number; c?: string; bas?: number }) => <g><rect x={x} y={bas - h} width={l} height={h} fill={c} />{Array.from({ length: Math.floor((h - 14) / 34) * Math.floor(l / 28) }, (_, i) => { const n = Math.floor(l / 28); return <rect key={i} x={x + 10 + (i % n) * 27} y={bas - h + 14 + Math.floor(i / n) * 34} width="15" height="19" rx="2" fill={(i * 7 + x) % 5 < 2 ? "#FFC46B" : "#33477A"} />; })}</g>;
export const Maison = ({ x, y = 340, e = 1, mur = "#FFF3E4", toit = "#E4572E" }: { x: number; y?: number; e?: number; mur?: string; toit?: string }) => <g transform={`translate(${x} ${y}) scale(${e})`}><rect x="34" y="-142" width="16" height="34" fill="#A8442A" /><path d="M-78 -84L0 -146L78 -84Z" fill={toit} /><rect x="-64" y="-86" width="128" height="86" fill={mur} /><rect x="-14" y="-52" width="28" height="52" rx="3" fill="#0038A8" /><circle cx="8" cy="-26" r="2.5" fill="#FFC46B" />{[-50, 24].map((a) => <g key={a}><rect x={a} y="-64" width="26" height="26" rx="2" fill="#FFD98F" stroke="#fff" strokeWidth="4" /><path d={`M${a + 13} -64v26M${a} -51h26`} stroke="#fff" strokeWidth="3" /></g>)}</g>;
export const Arbre = ({ x, y = 340, e = 1 }: { x: number; y?: number; e?: number }) => <g transform={`translate(${x} ${y}) scale(${e})`}><rect x="-6" y="-50" width="12" height="50" fill="#8A5A34" /><circle cy="-78" r="36" fill="#3E9B5F" /><circle cx="-22" cy="-58" r="24" fill="#358A53" /><circle cx="22" cy="-60" r="24" fill="#4DB071" /></g>;
export const Nuit = () => <><rect width="1000" height="400" fill="url(#film-nuit)" />{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={(i * 173) % 1000} cy={(i * 47) % 130} r={1 + (i % 3) * 0.6} fill="#fff" opacity=".8" />)}</>;
export const Jour = () => <><rect width="1000" height="400" fill="url(#film-jour)" /><path d="M0 300Q180 230 400 290T760 270T1000 290V400H0Z" fill="#A6DDB0" /><rect y="338" width="1000" height="62" fill="#6CC185" /></>;
export const Roue = ({ x, y = 0, r = 15 }: { x: number; y?: number; r?: number }) => <g className="roue"><circle cx={x} cy={y} r={r} fill="#141B2E" /><circle cx={x} cy={y} r={r * 0.5} fill="#fff" /><path d={`M${x - r * 0.5} ${y}h${r}M${x} ${y - r * 0.5}v${r}`} stroke="#141B2E" strokeWidth="2" /></g>;
export const Voiture = () => <g><path d="M-62 -22Q-60 -44 -36 -45L-20 -68H22L42 -45Q62 -42 62 -22V-12H-62Z" fill="#0038A8" /><path d="M-26 -46L-14 -61H-1V-46ZM5 -46V-61H18L30 -46Z" fill="#CFE4FF" /><circle cx="57" cy="-30" r="5" fill="#FFE08A" /><Roue x={-34} y={-13} r={13} /><Roue x={34} y={-13} r={13} /></g>;
export const Camion = () => <g><rect x="-150" y="-128" width="204" height="110" rx="8" fill="#06245A" /><text x="-48" y="-62" textAnchor="middle" fontSize="31" fontWeight="800" fill="#fff">MOVIN<tspan fill="#FF8A3D">DEM</tspan></text><path d="M58 -98H100L136 -58V-18H58Z" fill="#FF6200" /><path d="M70 -87H95L119 -58H70Z" fill="#CFE4FF" /><circle cx="90" cy="-67" r="9" fill="#F2C29B" /><path d="M79 -70Q90 -84 101 -70Z" fill="#06245A" /><circle cx="131" cy="-34" r="5" fill="#FFE08A" /><Roue x={-104} y={-16} r={18} /><Roue x={94} y={-16} r={18} /></g>;
export const Billet = ({ x, y }: { x: number; y: number }) => <g><rect x={x - 31} y={y - 17} width="62" height="34" rx="5" fill="#7CCB92" stroke="#2F7A48" strokeWidth="3" /><circle cx={x} cy={y} r="10" fill="#E8F7EC" /><text x={x} y={y + 6} textAnchor="middle" fontSize="16" fontWeight="800" fill="#1F5A34">€</text></g>;

/** Petit film dessiné. Il démarre quand on le voit, se met en pause et s'arrête à la fin. Sans animation demandée : on tourne les pages avec « Suivant ». */
export function Film({ titre, note, scenes, futur = false }: { titre: string; note: string; scenes: Scene[]; /** Cadre d'hologramme et nom de la marque en filigrane. */ futur?: boolean }) {
  const [n, setN] = useState(0), [tour, setTour] = useState(0), [joue, setJoue] = useState(false), [fini, setFini] = useState(false);
  const boite = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setJoue(true); o.disconnect(); } }, { threshold: 0.55 });
    if (boite.current) o.observe(boite.current);
    return () => o.disconnect();
  }, []);
  const aller = (i: number) => { setN(i); setTour(tour + 1); setFini(false); setJoue(true); };
  const suite = () => (n < scenes.length - 1 ? aller(n + 1) : setFini(true));
  const bouton = "min-h-12 rounded-full px-6 text-base font-extrabold";
  const Dessin = scenes[n].dessin;
  return (
    <div className="neon mx-auto max-w-5xl rounded-[2rem]">
      <div ref={boite} role="group" aria-label={`Dessin animé : ${titre}`} data-joue={joue} className="film overflow-hidden rounded-[2rem] bg-[#0A0E1A] text-white">
        <h2 className="px-5 pb-3 pt-4 text-2xl font-extrabold tracking-tight sm:px-7">{titre}</h2>
        <svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="block aspect-[6/5] w-full sm:aspect-[5/2]">
          <defs>
            <linearGradient id="film-nuit" x2="0" y2="1"><stop stopColor="#0A1535" /><stop offset="1" stopColor="#3B3F7A" /></linearGradient>
            <linearGradient id="film-jour" x2="0" y2="1"><stop stopColor="#6FC3FF" /><stop offset="1" stopColor="#E4F6FF" /></linearGradient>
            <linearGradient id="film-soir" x2="0" y2="1"><stop stopColor="#3B4FA0" /><stop offset="1" stopColor="#FFB27A" /></linearGradient>
            {futur && <><linearGradient id="film-canicule" x2="0" y2="1"><stop stopColor="#FF7A2F" /><stop offset="1" stopColor="#FFD58A" /></linearGradient><linearGradient id="film-carte" x2="0" y2="1"><stop stopColor="#0E6F8A" /><stop offset="1" stopColor="#B8430A" /></linearGradient><linearGradient id="film-rayon" x2="0" y2="1"><stop stopColor="#9BF3FF" stopOpacity="0" /><stop offset="1" stopColor="#9BF3FF" stopOpacity=".55" /></linearGradient></>}
          </defs>
          <g key={`${n}-${tour}`} className="fond-scene">{Dessin()}{futur && <><rect className="rayon" y="-60" width="1000" height="60" fill="url(#film-rayon)" /><text x="696" y="386" textAnchor="end" fontSize="21" fontWeight="800" letterSpacing="5" fill="#fff" opacity=".6">MOVINDEM</text><path d="M282 40V22H300M700 22H718V40M282 360V378H300M700 378H718V360" fill="none" stroke="#9BF3FF" strokeWidth="3" opacity=".85" /></>}</g>
        </svg>
        <div className="px-5 pb-5 sm:px-7">
          <div className="flex gap-1.5">{scenes.map(({ texte: t }, i) => <button key={t} type="button" aria-label={`Scène ${i + 1} : ${t}`} aria-current={i === n ? "step" : undefined} onClick={() => aller(i)} className="flex-1 py-3"><span className="block h-1.5 overflow-hidden rounded-full bg-[#4A5F92]">{i < n || (i === n && fini) ? <span className="block h-full bg-[#FF8A3D]" /> : i === n && <span key={tour} onAnimationEnd={suite} className="avance block h-full bg-[#FF8A3D]" />}</span></button>)}</div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="min-h-[6.2rem] text-xl font-extrabold leading-snug tracking-tight sm:min-h-[4.2rem] sm:text-2xl">{scenes[n].texte}</p>
            <div className="flex shrink-0 gap-2">
              {fini ? <button type="button" onClick={() => aller(0)} className={`${bouton} bg-[#FF8A3D] text-[#0A0E1A]`}>Revoir</button> : <>
                <button type="button" onClick={() => setJoue(!joue)} className={`${bouton} bg-[#2B3A5E]`}>{joue ? "Pause" : "Lecture"}</button>
                {n < scenes.length - 1 && <button type="button" onClick={suite} className={`${bouton} bg-[#FF8A3D] text-[#0A0E1A]`}>Suivant</button>}</>}
            </div>
          </div>
          <p className="mt-3 text-sm">{note}</p>
        </div>
      </div>
    </div>
  );
}
