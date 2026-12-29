"use client";
import type { ReactNode } from "react";
import { Arbre, Billet, Camion, d, Etiquette, Film, Immeuble, Jour, Maison, Nuit, Personnage as Lea, Voiture } from "./Film";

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

/** L'histoire de Léa : un loyer plus bas, une voiture en plus, un déménagement à rembourser. */
export function DessinAnime() {
  return <Film titre="L'histoire de Léa, en 45 secondes" note="Histoire inventée pour expliquer. Les vrais prix changent selon la ville, le logement et le volume à déménager." scenes={SCENES.map((texte, i) => ({ texte, dessin: DESSINS[i] }))} />;
}
