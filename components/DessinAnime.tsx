"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Histoire inventée, avec des chiffres d'exemple. L'essentiel du dessin tient entre x = 270 et x = 730 : le téléphone ne montre que le milieu.
const SCENES = [
  "Léa vit dans une grande ville. Son loyer : 1 200 € par mois.",
  "À la fin du mois, il ne lui reste presque rien.",
  "Dans une petite ville, elle trouve un logement à 800 €. C'est 400 € de moins.",
  "Mais là-bas, il lui faut une voiture : 100 € par mois. Elle gagne donc 300 €.",
  "MOVINDEM la déménage. Elle paie 1 800 €, une seule fois.",
  "Elle met 300 € de côté chaque mois. En 6 mois, le déménagement est payé.",
  "Après, ces 300 € sont pour elle. Tous les mois !",
];
type V = React.CSSProperties;
const d = (s: number, plus: Record<string, string | number> = {}) => ({ "--d": `${s}s`, ...plus }) as V;

function Etiquette({ x, y, texte, sous, attente = 0, fond = "#fff", encre = "#06245A", l = 150 }: { x: number; y: number; texte: string; sous?: string; attente?: number; fond?: string; encre?: string; l?: number }) {
  return <g className="pop" style={d(attente)}><rect x={x - l / 2} y={y} width={l} height={sous ? 62 : 46} rx="16" fill={fond} /><text x={x} y={y + 33} textAnchor="middle" fontSize="29" fontWeight="800" fill={encre}>{texte}</text>{sous && <text x={x} y={y + 53} textAnchor="middle" fontSize="16" fontWeight="700" fill={encre}>{sous}</text>}</g>;
}

function Lea({ x, y = 340, e = 1, humeur = "calme", bras = "bas" }: { x: number; y?: number; e?: number; humeur?: "calme" | "triste" | "joie"; bras?: "bas" | "haut" | "montre" }) {
  const B = "#FF6200", P = "#F2C29B";
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <ellipse cy="1" rx="34" ry="6" fill="#000" opacity=".25" />
      <path d="M-26 -132Q-32 -84 -20 -80H20Q32 -84 26 -132Z" fill="#5A2E1A" />
      <path d="M-9 -48V-6M9 -48V-6" stroke="#0038A8" strokeWidth="15" strokeLinecap="round" /><path d="M-18 -3h12M6 -3h12" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      {bras === "haut" ? <><g className="salue" style={{ transformOrigin: "100% 100%" }}><path d="M-18 -90L-44 -128" stroke={B} strokeWidth="12" strokeLinecap="round" /><circle cx="-47" cy="-133" r="7" fill={P} /></g><g className="salue" style={{ transformOrigin: "0% 100%" }}><path d="M18 -90L44 -128" stroke={B} strokeWidth="12" strokeLinecap="round" /><circle cx="47" cy="-133" r="7" fill={P} /></g></>
        : <><path d="M-19 -90L-29 -58" stroke={B} strokeWidth="12" strokeLinecap="round" /><circle cx="-31" cy="-52" r="7" fill={P} />{bras === "montre" ? <><path d="M18 -90L50 -98" stroke={B} strokeWidth="12" strokeLinecap="round" /><circle cx="57" cy="-100" r="7" fill={P} /></> : <><path d="M19 -90L29 -58" stroke={B} strokeWidth="12" strokeLinecap="round" /><circle cx="31" cy="-52" r="7" fill={P} /></>}</>}
      <path d="M-22 -48V-82Q-22 -100 0 -100T22 -82V-48Q0 -40 -22 -48Z" fill={B} />
      <rect x="-6" y="-108" width="12" height="12" fill="#E3AC82" /><circle cy="-128" r="25" fill={P} />
      <path d="M-26 -126Q-28 -158 0 -157T26 -126Q18 -146 2 -145T-26 -126Z" fill="#5A2E1A" />
      <g className="cligne"><circle cx="-9" cy="-128" r="3.6" fill="#1C1410" /><circle cx="9" cy="-128" r="3.6" fill="#1C1410" /></g>
      {humeur === "joie" ? <path d="M-10 -118Q0 -104 10 -118Z" fill="#fff" stroke="#8A3B1E" strokeWidth="2" /> : <path d={humeur === "triste" ? "M-8 -111Q0 -119 8 -111" : "M-7 -115Q0 -110 7 -115"} fill="none" stroke="#8A3B1E" strokeWidth="3" strokeLinecap="round" />}
      {humeur === "triste" && <path d="M-14 -138l9 -4M14 -138l-9 -4" stroke="#5A2E1A" strokeWidth="3" strokeLinecap="round" />}
      <circle cx="-16" cy="-119" r="4" fill="#FF9A76" opacity=".7" /><circle cx="16" cy="-119" r="4" fill="#FF9A76" opacity=".7" />
    </g>
  );
}

const Immeuble = ({ x, h, l = 90, c = "#1B2A50", bas = 340 }: { x: number; h: number; l?: number; c?: string; bas?: number }) => <g><rect x={x} y={bas - h} width={l} height={h} fill={c} />{Array.from({ length: Math.floor((h - 14) / 34) * Math.floor(l / 28) }, (_, i) => { const n = Math.floor(l / 28); return <rect key={i} x={x + 10 + (i % n) * 27} y={bas - h + 14 + Math.floor(i / n) * 34} width="15" height="19" rx="2" fill={(i * 7 + x) % 5 < 2 ? "#FFC46B" : "#33477A"} />; })}</g>;
const Maison = ({ x, y = 340, e = 1, mur = "#FFF3E4", toit = "#E4572E" }: { x: number; y?: number; e?: number; mur?: string; toit?: string }) => <g transform={`translate(${x} ${y}) scale(${e})`}><rect x="34" y="-142" width="16" height="34" fill="#A8442A" /><path d="M-78 -84L0 -146L78 -84Z" fill={toit} /><rect x="-64" y="-86" width="128" height="86" fill={mur} /><rect x="-14" y="-52" width="28" height="52" rx="3" fill="#0038A8" /><circle cx="8" cy="-26" r="2.5" fill="#FFC46B" />{[-50, 24].map((a) => <g key={a}><rect x={a} y="-64" width="26" height="26" rx="2" fill="#FFD98F" stroke="#fff" strokeWidth="4" /><path d={`M${a + 13} -64v26M${a} -51h26`} stroke="#fff" strokeWidth="3" /></g>)}</g>;
const Arbre = ({ x, y = 340, e = 1 }: { x: number; y?: number; e?: number }) => <g transform={`translate(${x} ${y}) scale(${e})`}><rect x="-6" y="-50" width="12" height="50" fill="#8A5A34" /><circle cy="-78" r="36" fill="#3E9B5F" /><circle cx="-22" cy="-58" r="24" fill="#358A53" /><circle cx="22" cy="-60" r="24" fill="#4DB071" /></g>;
const Nuit = () => <><rect width="1000" height="400" fill="url(#film-nuit)" />{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={(i * 173) % 1000} cy={(i * 47) % 130} r={1 + (i % 3) * 0.6} fill="#fff" opacity=".8" />)}</>;
const Jour = () => <><rect width="1000" height="400" fill="url(#film-jour)" /><path d="M0 300Q180 230 400 290T760 270T1000 290V400H0Z" fill="#A6DDB0" /><rect y="338" width="1000" height="62" fill="#6CC185" /></>;
const Roue = ({ x, y = 0, r = 15 }: { x: number; y?: number; r?: number }) => <g className="roue"><circle cx={x} cy={y} r={r} fill="#141B2E" /><circle cx={x} cy={y} r={r * 0.5} fill="#fff" /><path d={`M${x - r * 0.5} ${y}h${r}M${x} ${y - r * 0.5}v${r}`} stroke="#141B2E" strokeWidth="2" /></g>;
const Voiture = () => <g><path d="M-62 -22Q-60 -44 -36 -45L-20 -68H22L42 -45Q62 -42 62 -22V-12H-62Z" fill="#0038A8" /><path d="M-26 -46L-14 -61H-1V-46ZM5 -46V-61H18L30 -46Z" fill="#CFE4FF" /><circle cx="57" cy="-30" r="5" fill="#FFE08A" /><Roue x={-34} y={-13} r={13} /><Roue x={34} y={-13} r={13} /></g>;
const Camion = () => <g><rect x="-150" y="-128" width="204" height="110" rx="8" fill="#06245A" /><text x="-48" y="-62" textAnchor="middle" fontSize="31" fontWeight="800" fill="#fff">MOVIN<tspan fill="#FF8A3D">DEM</tspan></text><path d="M58 -98H100L136 -58V-18H58Z" fill="#FF6200" /><path d="M70 -87H95L119 -58H70Z" fill="#CFE4FF" /><circle cx="90" cy="-67" r="9" fill="#F2C29B" /><path d="M79 -70Q90 -84 101 -70Z" fill="#06245A" /><circle cx="131" cy="-34" r="5" fill="#FFE08A" /><Roue x={-104} y={-16} r={18} /><Roue x={94} y={-16} r={18} /></g>;
const Billet = ({ x, y }: { x: number; y: number }) => <g><rect x={x - 31} y={y - 17} width="62" height="34" rx="5" fill="#7CCB92" stroke="#2F7A48" strokeWidth="3" /><circle cx={x} cy={y} r="10" fill="#E8F7EC" /><text x={x} y={y + 6} textAnchor="middle" fontSize="16" fontWeight="800" fill="#1F5A34">€</text></g>;

const DESSINS: (() => ReactNode)[] = [
  () => <><Nuit />{[[0, 190], [96, 250], [196, 170], [700, 240], [800, 180], [900, 270]].map(([x, h]) => <Immeuble key={x} x={x} h={h} />)}<rect y="340" width="1000" height="60" fill="#0A0E1A" />
    <rect x="292" y="84" width="230" height="256" fill="#2B3A5E" /><rect x="306" y="138" width="202" height="190" fill="#FFE3B8" /><rect x="306" y="322" width="202" height="10" fill="#94602F" /><rect x="324" y="164" width="52" height="62" fill="#1B2A50" stroke="#fff" strokeWidth="5" /><circle cx="356" cy="184" r="8" fill="#FFF3C4" /><path d="M330 322v-34q0 -10 10 -10h30q10 0 10 10v34Z" fill="#7FB2FF" /><path d="M407 138v22" stroke="#94602F" strokeWidth="3" /><path d="M392 172l15 -14l15 14Z" fill="#FF6200" />
    {[310, 360, 410, 460].map((x) => <rect key={x} x={x} y="98" width="28" height="26" rx="2" fill="#33477A" />)}<Lea x={440} y={322} e={0.98} />
    <Etiquette x={611} y={120} l={170} texte="1 200 €" sous="de loyer par mois" attente={1.6} fond="#FF8A3D" encre="#0A0E1A" /></>,
  () => <><Nuit />{[[30, 160], [140, 210], [780, 220], [890, 160]].map(([x, h]) => <Immeuble key={x} x={x} h={h} />)}<rect y="340" width="1000" height="60" fill="#0A0E1A" />
    <Lea x={400} e={1.35} humeur="triste" /><g><path d="M540 262h140q12 0 12 12v62q0 12 -12 12H540q-12 0 -12 -12v-62q0 -12 12 -12Z" fill="#94602F" /><path d="M528 288h164" stroke="#6E4520" strokeWidth="4" /><rect x="664" y="296" width="36" height="24" rx="8" fill="#C98B52" /></g>
    {[["Loyer", 0.9], ["Courses", 2], ["Transports", 3.1]].map(([t, a], i) => <g key={t} className="envole" style={d(a as number)}><Billet x={575 + i * 34} y={246} /><text x={575 + i * 34} y={218} textAnchor="middle" fontSize="22" fontWeight="800" fill="#FFB27A">{t}</text></g>)}
    <Etiquette x={610} y={196} l={140} texte="Vide !" attente={4.3} /></>,
  () => <><rect width="1000" height="400" fill="url(#film-jour)" /><rect width="500" height="400" fill="url(#film-nuit)" /><rect y="340" width="500" height="60" fill="#0A0E1A" /><rect x="500" y="340" width="500" height="60" fill="#6CC185" />{[[20, 200], [130, 150]].map(([x, h]) => <Immeuble key={x} x={x} h={h} />)}<Immeuble x={300} h={206} l={118} c="#2B3A5E" />
    <g className="glisse" style={d(0.8, { "--x": "260px", "--t": "1.1s" })}><Maison x={660} e={1.08} /><Arbre x={815} e={1.1} /><Arbre x={910} e={0.8} /></g><Lea x={500} e={1} bras="montre" humeur="joie" />
    <Etiquette x={359} y={74} texte="1 200 €" attente={0.3} /><Etiquette x={652} y={112} texte="800 €" attente={2} fond="#06245A" encre="#fff" /><Etiquette x={500} y={18} l={250} texte="400 € de moins" attente={3.4} fond="#FF8A3D" encre="#0A0E1A" /></>,
  () => <><Jour /><Maison x={190} e={1.05} /><Arbre x={70} /><Arbre x={860} e={1.2} /><Maison x={960} e={0.8} toit="#0E8A93" /><rect y="352" width="1000" height="48" fill="#4A5570" /><path d="M0 376H1000" stroke="#fff" strokeWidth="4" strokeDasharray="34 26" />
    <Lea x={345} y={350} e={1.1} bras="montre" /><g className="glisse" style={d(0.5, { "--x": "620px", "--t": "1.6s" })}><g transform="translate(560 384) scale(-1.5 1.5)"><Voiture /></g></g>
    <Etiquette x={575} y={196} l={170} texte="− 100 €" sous="par mois" attente={2.1} fond="#06245A" encre="#fff" /><Etiquette x={500} y={40} l={400} texte="400 € − 100 € = 300 €" attente={3.6} fond="#FF8A3D" encre="#0A0E1A" /></>,
  () => <><rect width="1000" height="400" fill="url(#film-soir)" /><circle cx="640" cy="230" r="54" fill="#FFE08A" /><path d="M0 300Q220 240 480 290T1000 270V400H0Z" fill="#5B7FA8" />
    <g className="defile" style={d(0.4, { "--x": "-900px", "--t": "4.6s" })}>{[[20, 190], [130, 240], [240, 160], [350, 210]].map(([x, h]) => <Immeuble key={x} x={x} h={h} />)}<Arbre x={560} /><Arbre x={730} e={0.8} /><Arbre x={960} e={1.1} /><Maison x={1180} e={1.1} /><Arbre x={1330} /><Maison x={1500} e={0.95} toit="#0E8A93" /><Arbre x={1640} e={1.2} /><Maison x={1800} /></g>
    <rect y="338" width="1000" height="62" fill="#3A4460" /><g className="defile" style={d(0.4, { "--x": "-900px", "--t": "4.6s" })}><path d="M0 382H2000" stroke="#fff" strokeWidth="5" strokeDasharray="44 34" /></g>
    <g className="glisse" style={d(0, { "--x": "-560px", "--t": "1.5s" })}><g className="cahote"><g transform="translate(500 366) scale(1.22)"><Camion /></g></g></g><Etiquette x={500} y={36} l={210} texte="1 800 €" sous="une seule fois" attente={2.4} /></>,
  () => <><rect width="1000" height="400" fill="#FFE3C4" /><rect y="340" width="1000" height="60" fill="#C98B52" /><rect x="60" y="80" width="130" height="120" rx="6" fill="#BFE3FF" stroke="#fff" strokeWidth="9" /><rect x="810" y="80" width="130" height="120" rx="6" fill="#BFE3FF" stroke="#fff" strokeWidth="9" /><Lea x={325} e={1.2} humeur="joie" bras="montre" />
    <path d="M420 150H590V318Q590 340 568 340H442Q420 340 420 318Z" fill="#fff" opacity=".75" />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} className="chute" style={d(0.5 + i * 0.55)}><rect x="428" y={310 - i * 28} width="154" height="25" rx="7" fill={i % 2 ? "#FF8A3D" : "#FFB347"} /><text x="505" y={329 - i * 28} textAnchor="middle" fontSize="18" fontWeight="800" fill="#0A0E1A">+ 300 €</text></g>)}<path d="M420 146V318Q420 340 442 340H568Q590 340 590 318V146" fill="none" stroke="#06245A" strokeWidth="6" /><rect x="410" y="134" width="190" height="14" rx="7" fill="#06245A" />
    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} className="pop" style={d(0.8 + i * 0.55)}><text x="606" y={329 - i * 28} fontSize="19" fontWeight="800" fill="#06245A">mois {i + 1}</text></g>)}
    <Etiquette x={505} y={46} l={330} texte="1 800 € : c'est payé !" attente={4.3} fond="#0E6B45" encre="#fff" /></>,
  () => <><Jour /><circle className="pop" style={d(0.1)} cx="330" cy="76" r="40" fill="#FFD04D" /><Maison x={630} e={1.45} /><Arbre x={820} e={1.3} /><Arbre x={110} e={1.2} /><Arbre x={930} e={0.9} /><path d="M740 340v-30M770 340v-30M800 340v-30M730 322h84" stroke="#fff" strokeWidth="7" />{[230, 262, 296].map((x, i) => <g key={x}><path d={`M${x} 352v-22`} stroke="#2F7A48" strokeWidth="4" /><circle cx={x} cy="326" r="8" fill={["#FF6200", "#fff", "#FFD04D"][i]} /></g>)}
    <g className="saute" style={d(0.4)}><Lea x={430} y={350} e={1.3} humeur="joie" bras="haut" /></g>{[[340, 0.8], [520, 1.6], [300, 2.4], [480, 3.2]].map(([x, a]) => <g key={x} className="monte-ciel" style={d(a)}><Billet x={x} y={150} /></g>)}
    <Etiquette x={560} y={24} l={300} texte="300 € pour elle" sous="chaque mois" attente={1.2} fond="#FF8A3D" encre="#0A0E1A" /></>,
];

/** Petit film dessiné. Il démarre quand on le voit, se met en pause et s'arrête à la fin. Sans animation demandée : on tourne les pages avec « Suivant ». */
export function DessinAnime() {
  const [n, setN] = useState(0), [tour, setTour] = useState(0), [joue, setJoue] = useState(false), [fini, setFini] = useState(false);
  const boite = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setJoue(true); o.disconnect(); } }, { threshold: 0.55 });
    if (boite.current) o.observe(boite.current);
    return () => o.disconnect();
  }, []);
  const aller = (i: number) => { setN(i); setTour(tour + 1); setFini(false); setJoue(true); };
  const suite = () => (n < SCENES.length - 1 ? aller(n + 1) : setFini(true));
  const bouton = "min-h-12 rounded-full px-6 text-base font-extrabold";
  const Dessin = DESSINS[n];
  return (
    <div className="neon mx-auto max-w-5xl rounded-[2rem]">
      <div ref={boite} role="group" aria-label="Dessin animé : l'histoire de Léa" data-joue={joue} className="film overflow-hidden rounded-[2rem] bg-[#0A0E1A] text-white">
        <h2 className="px-5 pb-3 pt-4 text-2xl font-extrabold tracking-tight sm:px-7">L&apos;histoire de Léa, en 45 secondes</h2>
        <svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="block aspect-[6/5] w-full sm:aspect-[5/2]">
          <defs>
            <linearGradient id="film-nuit" x2="0" y2="1"><stop stopColor="#0A1535" /><stop offset="1" stopColor="#3B3F7A" /></linearGradient>
            <linearGradient id="film-jour" x2="0" y2="1"><stop stopColor="#6FC3FF" /><stop offset="1" stopColor="#E4F6FF" /></linearGradient>
            <linearGradient id="film-soir" x2="0" y2="1"><stop stopColor="#3B4FA0" /><stop offset="1" stopColor="#FFB27A" /></linearGradient>
          </defs>
          <g key={`${n}-${tour}`} className="fond-scene">{Dessin()}</g>
        </svg>
        <div className="px-5 pb-5 sm:px-7">
          <div className="flex gap-1.5">{SCENES.map((t, i) => <button key={t} type="button" aria-label={`Scène ${i + 1} : ${t}`} aria-current={i === n ? "step" : undefined} onClick={() => aller(i)} className="flex-1 py-3"><span className="block h-1.5 overflow-hidden rounded-full bg-[#4A5F92]">{i < n || (i === n && fini) ? <span className="block h-full bg-[#FF8A3D]" /> : i === n && <span key={tour} onAnimationEnd={suite} className="avance block h-full bg-[#FF8A3D]" />}</span></button>)}</div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="min-h-[6.2rem] text-xl font-extrabold leading-snug tracking-tight sm:min-h-[4.2rem] sm:text-2xl">{SCENES[n]}</p>
            <div className="flex shrink-0 gap-2">
              {fini ? <button type="button" onClick={() => aller(0)} className={`${bouton} bg-[#FF8A3D] text-[#0A0E1A]`}>Revoir</button> : <>
                <button type="button" onClick={() => setJoue(!joue)} className={`${bouton} bg-[#2B3A5E]`}>{joue ? "Pause" : "Lecture"}</button>
                {n < SCENES.length - 1 && <button type="button" onClick={suite} className={`${bouton} bg-[#FF8A3D] text-[#0A0E1A]`}>Suivant</button>}</>}
            </div>
          </div>
          <p className="mt-3 text-sm">Histoire inventée pour expliquer. Les vrais prix changent selon la ville, le logement et le volume à déménager.</p>
        </div>
      </div>
    </div>
  );
}
