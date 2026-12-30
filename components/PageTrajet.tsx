import Link from "next/link";
import { Newsreader } from "next/font/google";
import { BandeauBas } from "./BandeauBas";
import { EnTete } from "./EnTete";
import { JsonLd } from "./JsonLd";
import type { Dossier } from "../lib/dossiers-trajets";
import { SITE_URL, ville, villeHref } from "../lib/seo-data";
import type { Trajet } from "../lib/trajets";

const serif = Newsreader({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-serif-trajet", display: "swap" });
const titre = "font-medium tracking-[-0.015em] text-[#0A1F4D] [font-family:var(--font-serif-trajet),Georgia,serif]!";
const titre2 = `${titre} text-[2.1rem] leading-[1.12] sm:text-[2.75rem]`;
const lien = "underline decoration-[#FF5500] decoration-2 underline-offset-[6px] transition-colors hover:text-[#0038A8]";

const AMBIANCES = { soleil: { haut: "from-[#FFF3DA]", villes: "bg-[#FFF7E8]" }, plage: { haut: "from-[#DDF0FA]", villes: "bg-[#FFF9E3]" }, briques: { haut: "from-[#FBE3DC]", villes: "bg-[#FDF1EC]" }, port: { haut: "from-[#DDEFE8]", villes: "bg-[#F0F7F3]" }, pignons: { haut: "from-[#F5E6D3]", villes: "bg-[#FBF5EC]" }, cathedrale: { haut: "from-[#DFE5F3]", villes: "bg-[#F3F4FA]" }, promenade: { haut: "from-[#C9E5FA]", villes: "bg-[#FFF5EC]" }, collines: { haut: "from-[#E4DDF3]", villes: "bg-[#F8F5FC]" }, peniche: { haut: "from-[#E6EFD0]", villes: "bg-[#F7FAEE]" } };

/** Décor autour de la photo, propre à chaque trajet. Purement décoratif : ignoré par les lecteurs d'écran. */
function Decor({ ambiance }: { ambiance: keyof typeof AMBIANCES }) {
  if (ambiance === "soleil") return <span aria-hidden="true" className="absolute -right-10 -top-12 size-44 rounded-full bg-[#FFC44D] lg:-right-20 lg:-top-24 lg:size-72" />;
  if (ambiance === "pignons") {
    const maisons: [x: number, largeur: number, haut: number, mur: string][] = [[0, 88, 30, "#B4553D"], [88, 76, 14, "#E2AE62"], [164, 92, 34, "#8E3F31"], [256, 80, 8, "#D98A55"], [336, 88, 28, "#EBCB95"], [424, 74, 12, "#B4553D"], [498, 86, 32, "#D9A05B"]];
    return (
      <svg aria-hidden="true" viewBox="0 0 584 112" className="absolute inset-x-0 top-0 block w-full">
        {maisons.map(([x, l, h, mur]) => {
          const m = l / 8;
          return (
            <g key={x}>
              <path d={`M${x} 112V${h + 30}h${m}v-10h${m}v-10h${m}v-10h${2 * m}v10h${m}v10h${m}v10h${m}V112Z`} fill={mur} />
              <path d={`M${x + 1.6 * m} ${h + 42}h${1.8 * m}v22h-${1.8 * m}zM${x + 4.6 * m} ${h + 42}h${1.8 * m}v22h-${1.8 * m}z`} fill="#FFF8EC" />
              <circle cx={x + l / 2} cy={h + 22} r="5" fill="#FFF8EC" />
            </g>
          );
        })}
      </svg>
    );
  }
  if (ambiance === "cathedrale") {
    const maisons: [x: number, largeur: number, faite: number, mur: string, toit: string][] = [[4, 88, 44, "#FFF6E3", "#8C4A36"], [96, 78, 62, "#F3D9A8", "#6F3B2E"], [178, 86, 36, "#F7E7DC", "#8C4A36"], [360, 78, 50, "#F3D9A8", "#6F3B2E"], [442, 64, 66, "#FFF6E3", "#8C4A36"], [510, 70, 42, "#F7E7DC", "#6F3B2E"]];
    return (
      <svg aria-hidden="true" viewBox="0 0 584 158" className="absolute inset-x-0 top-0 block w-full">
        <g fill="#C08468">
          <path d="M288 0l3 20 8 34h7v104h-37V54h8l8-34z" />
          <path d="M306 84h46v74h-46z" />
        </g>
        <path d="M288 14v36M281 40h14M276 62v44M288 62v44M299 62v44M318 92v14M330 92v14M342 92v14M269 112h83" stroke="#9A6149" strokeWidth="2.5" fill="none" />
        <circle cx="310" cy="130" r="12" fill="#F6DFCF" stroke="#9A6149" strokeWidth="2.5" />
        <path d="M310 118v24M298 130h24M302 122l16 16M318 122l-16 16" stroke="#9A6149" strokeWidth="1.5" />
        {maisons.map(([x, l, f, mur, toit]) => {
          const m = f + 52;
          return (
            <g key={x}>
              <path d={`M${x} ${m}h${l}V158H${x}Z`} fill={mur} />
              <path d={`M${x + 2} ${m + 2}h${l - 4}M${x + 2} 136h${l - 4}M${x + 2} ${m}V158M${x + l - 2} ${m}V158M${x + l / 3} ${m}V158M${x + (2 * l) / 3} ${m}V158M${x + 2} 136L${x + l / 3} ${m + 2}M${x + l - 2} 136L${x + (2 * l) / 3} ${m + 2}`} fill="none" stroke="#6B4432" strokeWidth="3" />
              <path d={`M${x - 4} ${m + 2}L${x + l / 2} ${f}L${x + l + 4} ${m + 2}Z`} fill={toit} />
              <path d={`M${x + l / 2 - 5} ${f + 28}h10v12h-10z`} fill="#FFF1D2" />
            </g>
          );
        })}
      </svg>
    );
  }
  if (ambiance === "promenade") {
    const palmiers: [x: number, y: number, e: number][] = [[66, 46, 1], [150, 70, 0.7], [440, 66, 0.75], [522, 40, 1.05]];
    const palmes = [[-58, 26], [-60, 2], [-42, -22], [-14, -34], [16, -34], [44, -20], [60, 4], [56, 28]];
    return (
      <>
        <svg aria-hidden="true" viewBox="0 0 584 120" className="absolute inset-x-0 top-0 block w-full overflow-visible">
          {palmiers.map(([x, y, e]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${e})`}>
              <path d="M-4 0Q2 50-2 130h11Q8 50 4 0Z" fill="#A9794F" />
              {palmes.map(([dx, dy], i) => <path key={dx} d={`M0 0Q${dx * 0.45} ${dy - 20} ${dx} ${dy}Q${dx * 0.45} ${dy - 3} 0 0Z`} fill={i % 2 ? "#2F8F6B" : "#3DA77D"} />)}
            </g>
          ))}
        </svg>
        <svg aria-hidden="true" viewBox="0 0 584 60" className="absolute inset-x-0 bottom-0 block w-full">
          <path d="M0 0h584v46H0z" fill="#8FCDEC" />
          <path d="M20 18h48M224 24h50M300 12h70M400 26h50M484 14h70" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <path d="M0 40h584v20H0z" fill="#F7E3CB" />
          {[92, 134, 176].map((x) => <path key={x} d={`M${x} 8l4 24h22M${x + 4} 32v20M${x + 26} 32v20M${x + 2} 20h22v12`} fill="none" stroke="#0B4FA3" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />)}
        </svg>
      </>
    );
  }
  if (ambiance === "collines") {
    return (
      <svg aria-hidden="true" viewBox="0 0 584 134" className="absolute inset-x-0 top-0 block w-full overflow-visible">
        <path d="M180 134C230 96 270 128 300 112s70-14 110 22Z" fill="#5AA6D0" />
        <path d="M206 134c34-24 62 0 94-12s60-4 84 12" fill="none" stroke="#CFE9F6" strokeWidth="3" />
        <path d="M74 66V30h72v36zM68 66V18h14v48zM138 66V18h14v48z" fill="#FBF3E6" />
        <path d="M66 18v-7h4v4h3v-4h4v4h3v-4h4v7zM136 18v-7h4v4h3v-4h4v4h3v-4h4v7zM82 32l28-16 28 16z" fill="#E2CDAE" />
        <path d="M92 66V48a5 5 0 0 1 10 0v18zM105 66V46a5 5 0 0 1 10 0v20zM118 66V48a5 5 0 0 1 10 0v18z" fill="#B99D77" />
        <path d="M0 100Q110 20 244 134H0Z" fill="#7FA683" />
        <path d="M444 72V42h66v30zM464 42V8h20v34z" fill="#FBF3E6" />
        <path d="M444 48h66M444 57h66M464 15h20M464 24h20M464 33h20" stroke="#B4654C" strokeWidth="3" />
        <path d="M470 8l2-16a2.500 2.500 0 1 1 4 0l2 16z" fill="#E9A91C" />
        <path d="M340 134Q474 14 584 96v38Z" fill="#D8BE8C" />
        <path d="M392 122q44-34 88-36M50 112q36-30 82-20" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeDasharray="8 7" />
      </svg>
    );
  }
  if (ambiance === "peniche") {
    const cartons = [[196, 26], [226, 26], [256, 26], [286, 26], [316, 26], [211, 4], [241, 4], [271, 4]];
    return (
      <svg aria-hidden="true" viewBox="0 -16 584 104" className="absolute inset-x-0 bottom-0 block w-full">
        <path d="M0 62h584v26H0z" fill="#8DBFC4" />
        <path d="M352 14h66v34h-66z" fill="#F1DFC4" />
        <path d="M346 8h78v8h-78z" fill="#B4553D" />
        <path d="M362 24h16v12h-16zM390 24h16v12h-16z" fill="#8FCDEC" />
        {cartons.map(([x, y]) => <g key={`${x}-${y}`}><path d={`M${x} ${y}h28v22h-28z`} fill="#C99A66" /><path d={`M${x + 11} ${y}h6v22h-6z`} fill="#FF6A13" /></g>)}
        <path d="M132 40l44 8h260l20-8-16 36H160Z" fill="#0A1F4D" />
        <path d="M146 54h302" stroke="#FF6A13" strokeWidth="4" />
        <path d="M0 74h110M20 82h70M480 74h104M500 82h60M180 82h220" stroke="#DCEFF0" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (ambiance === "port") {
    const croix = Array.from({ length: 8 }, (_, i) => 136 + i * 48);
    return (
      <svg aria-hidden="true" viewBox="0 0 590 556" className="absolute inset-x-0 top-0 block w-full">
        <g fill="none" stroke="#E9A91C" strokeWidth="7" strokeLinejoin="round">
          <path d="M150 520V112M206 520V112M8 84h300M8 112h300M178 34 8 84M178 34l130 50M178 34v50" />
          <path d={croix.map((y) => `M150 ${y}l56 48M206 ${y}l-56 48`).join("")} strokeWidth="4" />
          <path d={Array.from({ length: 10 }, (_, i) => `M${8 + i * 30} 112l15-28 15 28`).join("")} strokeWidth="4" />
        </g>
        <path d="M62 112v176M62 288 22 326M62 288l40 38" fill="none" stroke="#0A1F4D" strokeWidth="3" />
        <path d="M18 326h88v72H18z" fill="#C99A66" />
        <path d="M18 326h88v14H18z" fill="#B98852" />
        <path d="M54 326h16v72H54z" fill="#FF6A13" />
        <path d="M0 512q18-14 37 0t37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 35 0v44H0Z" fill="#6FB0A2" />
        <path d="M0 532q18-12 37 0t37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 37 0 35 0v24H0Z" fill="#4C9486" />
      </svg>
    );
  }
  if (ambiance === "briques") {
    const arches = [16, 128, 240, 352, 464].map((x) => `M${x} 92V62a52 42 0 0 1 104 0v30`);
    return (
      <svg aria-hidden="true" viewBox="0 0 584 100" className="absolute inset-x-0 top-full block w-full">
        <path d={`M0 0h584v92H0Z${arches.map((a) => `${a}Z`).join("")}`} fill="#C56A50" fillRule="evenodd" />
        {arches.map((a) => <path key={a} d={a} fill="none" stroke="#F4DCCB" strokeWidth="4" />)}
        {[124, 236, 348, 460].map((x) => <circle key={x} cx={x} cy="29" r="8" fill="#FBE9E2" stroke="#F4DCCB" strokeWidth="3" />)}
        <path d="M0 0h584v9H0z" fill="#F4DCCB" />
        <path d="M0 92h584v8H0z" fill="#A9CBDD" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 240 300" className="absolute -right-3 -top-[4.6rem] w-36 rotate-[14deg] lg:-right-16 lg:-top-28 lg:w-64">
      <path d="M118 0h4v300h-4z" fill="#8A6A43" />
      <path d="M0 124C0 52 54 10 120 10s120 42 120 114q-24-14-48 0-24-14-48 0-24-14-48 0-24-14-48 0-24-14-48 0Z" fill="#2B86C5" />
      <path d="M48 124c2-52 30-94 72-114 42 20 70 62 72 114q-24-14-48 0-24-14-48 0-24-14-48 0Z" fill="#fff" />
      <path d="M96 124c0-46 8-88 24-114 16 26 24 68 24 114q-24-14-48 0Z" fill="#FFCB45" />
    </svg>
  );
}

/** Présentation sobre des trajets, façon revue : une photo, des filets fins, aucune animation. */
export function PageTrajet({ t, d, autres }: { t: Trajet; d: Dossier; autres: { href: string; label: string }[] }) {
  const de = ville(t.de)!, vers = ville(t.vers)!;
  const nom = `${de.nom} – ${vers.nom}`, url = `${SITE_URL}/trajet/${t.slug}`;
  const ambiance = d.ambiance && AMBIANCES[d.ambiance];
  const photo = (l: number) => `/images/trajets/${d.photo.nom}-${l}.webp`;
  const fil = [["Accueil", "/"], ["Longue distance", "/services/longue-distance"], [nom, `/trajet/${t.slug}`]];
  const faits = [["Distance", `${t.km} km`], ["Route", t.route], ["En voiture, sans trafic", `${t.duree} environ`], [`Place à ${de.nom}`, de.delai.split(",")[0]], [`Place à ${vers.nom}`, vers.delai.split(",")[0]]];
  return (
    <main className={`${serif.variable} min-h-screen bg-white text-[1.0625rem] leading-[1.7] text-slate-700`}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "BreadcrumbList", itemListElement: fil.map(([name, h], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${h}` })) },
          { "@type": "Service", name: `Déménagement ${nom}`, serviceType: "Déménagement longue distance", provider: { "@id": `${SITE_URL}/#organization` }, areaServed: "France", url },
          { "@type": "FAQPage", mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.r } })) },
        ],
      }} />
      <EnTete />

      <div className={ambiance && `overflow-hidden bg-gradient-to-b to-white ${ambiance.haut}`}>
      <section className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-10 px-4 pb-12 pt-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12 lg:py-12">
        <div>
          <nav aria-label="Fil d'Ariane" className="text-sm text-slate-600"><Link href="/" className="hover:underline">Accueil</Link> › <Link href="/services/longue-distance" className="hover:underline">Longue distance</Link> › <span aria-current="page">{nom}</span></nav>
          <h1 className={`${titre} mt-7 leading-[1.02] lg:mt-10 ${nom.length > 18 ? "text-[clamp(1.75rem,9.4vw,3rem)] lg:text-[clamp(2.6rem,3.7vw,3.35rem)]" : nom.length > 16 ? "text-[clamp(2rem,10.4vw,3.2rem)] lg:text-[clamp(2.9rem,4.2vw,3.8rem)]" : "text-[clamp(2.3rem,12vw,3.4rem)] lg:text-[clamp(3.4rem,5vw,4.5rem)]"}`}>Déménagement <span className="block whitespace-nowrap">{nom}</span></h1>
          <div className="mt-6 max-w-[34rem] space-y-4 text-lg">{d.intro.map((x) => <p key={x}>{x}</p>)}</div>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/#devis" className="bg-[#0A1F4D] px-7 py-4 font-bold text-white transition-colors hover:bg-[#0038A8]">Demander mon devis gratuit</Link>
            <Link href="/calculateur-volume" className={`py-2 font-semibold text-[#0A1F4D] ${lien}`}>Estimer mon volume</Link>
          </div>
        </div>
        <div className={`relative ${d.ambiance === "plage" ? "mt-8 lg:mt-12" : d.ambiance === "briques" ? "mb-[17%]" : d.ambiance === "port" ? "pb-[7%]" : d.ambiance === "pignons" ? "pt-[19%]" : d.ambiance === "cathedrale" ? "pt-[27%]" : d.ambiance === "promenade" ? "pb-[10%] pt-[16%]" : d.ambiance === "collines" ? "pt-[22.5%]" : d.ambiance === "peniche" ? "pb-[17.8%]" : ""}`}>
        {d.ambiance && <Decor ambiance={d.ambiance} />}
        <img src={photo(d.photo.largeur)} srcSet={`${photo(720)} 720w, ${photo(d.photo.largeur)} ${d.photo.largeur}w`} sizes="(max-width: 1023px) calc(100vw - 32px), 590px" width={d.photo.largeur} height={d.photo.hauteur} alt={d.photo.alt} fetchPriority="high" className={`relative h-auto ${d.ambiance === "port" ? "ml-auto w-[58%]" : "w-full"}`} />
        </div>
      </section>
      </div>

      <section aria-label="Le trajet en bref" className="mx-auto max-w-6xl px-4">
        <dl className="grid grid-cols-2 border-y border-[#0A1F4D] lg:grid-cols-5 lg:divide-x lg:divide-slate-300">
          {faits.map(([a, b], i) => <div key={a} className={`flex flex-col gap-1 py-5 pr-3 lg:px-5 lg:first:pl-0 ${i > 1 ? "border-t border-slate-300 lg:border-t-0" : ""}`}><dt className="text-sm leading-snug text-slate-600">{a}</dt><dd className={`${titre} text-2xl leading-tight`}>{b}</dd></div>)}
        </dl>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-20 lg:py-24">
        <h2 className={titre2}>Le calendrier, dans l&apos;ordre</h2>
        <ol>
          {d.etapes.map((e) => (
            <li key={e.titre} className="grid gap-x-8 gap-y-1 border-t border-slate-300 py-6 first:border-t-0 first:pt-0 sm:grid-cols-[12rem_minmax(0,1fr)] lg:first:pt-2">
              <p className="text-base font-semibold text-[#B83D00]">{e.quand}</p>
              <div><h3 className={`${titre} text-2xl leading-snug`}>{e.titre}</h3><p className="mt-1">{e.texte}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${ambiance?.villes ?? "bg-[#F3F6FB]"} py-16 lg:py-24`}>
        <div className="mx-auto grid max-w-6xl gap-16 px-4 lg:grid-cols-2 lg:gap-20">
          {d.villes.map((v, i) => (
            <div key={v.titre} className="flex flex-col">
              <h2 className={titre2}>{v.titre}</h2>
              <div className="mb-8 mt-5 space-y-4">{v.textes.map((x) => <p key={x}>{x}</p>)}</div>
              <dl className="border-t border-[#0A1F4D] lg:mt-auto">
                {v.faits.map(([a, b]) => <div key={a} className="grid gap-x-6 border-b border-slate-300 py-3 sm:grid-cols-2"><dt className="text-slate-600">{a}</dt><dd className="font-semibold text-[#0A1F4D]">{b}</dd></div>)}
              </dl>
              <p className="mt-4 text-sm">Source : <a href={v.source.url} className="underline underline-offset-4">{v.source.label}</a>. Vérifiez avant votre demande.</p>
              <p className="mt-3"><Link href={villeHref(i ? vers : de)} className={`font-semibold text-[#0A1F4D] ${lien}`}>Déménager {(i ? vers : de).a}</Link></p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-20 lg:py-24">
        <h2 className={titre2}>{d.duree.titre}</h2>
        <div className="max-w-[42rem] space-y-4">
          {d.duree.textes.map((x) => <p key={x}>{x}</p>)}
          <p className="text-sm">Source : <a href={d.duree.source.url} className="underline underline-offset-4">{d.duree.source.label}</a>.</p>
          <p className="pt-1"><Link href="/services/longue-distance" className={`font-semibold text-[#0A1F4D] ${lien}`}>Camion dédié ou groupage : comment choisir</Link></p>
        </div>
      </section>

      <section className="bg-[#0A1F4D] py-16 text-[#D5DEF0] lg:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={`${titre2} !text-white`}>{d.soin.titre}</h2>
          <p className="mt-5 max-w-[42rem] text-lg">{d.soin.intro}</p>
          <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
            {d.soin.points.map((p) => <div key={p.titre} className="border-t border-white/40 pt-5"><h3 className={`${titre} text-2xl leading-snug !text-white`}>{p.titre}</h3><p className="mt-2">{p.texte}</p></div>)}
          </div>
          <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-semibold text-white">
            {d.liens.map(([label, href]) => <Link key={href} href={href} className="py-1 underline decoration-[#FF8A3D] decoration-2 underline-offset-[6px]">{label}</Link>)}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-20 lg:py-24">
        <h2 className={titre2}>Questions fréquentes</h2>
        <div className="border-t border-[#0A1F4D]">
          {d.faq.map((f) => (
            <details key={f.q} className="group border-b border-slate-300">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold leading-snug text-[#0A1F4D] [&::-webkit-details-marker]:hidden">{f.q}<span aria-hidden="true" className="text-2xl font-normal leading-none text-[#B83D00] group-open:hidden">+</span><span aria-hidden="true" className="hidden text-2xl font-normal leading-none text-[#B83D00] group-open:inline">−</span></summary>
              <p className="max-w-[42rem] pb-6">{f.r}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 lg:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-[#0A1F4D] pt-10">
          <div className="max-w-[36rem]"><h2 className={titre2}>Parlons de votre départ</h2><p className="mt-3">Un conseiller regarde les deux adresses avec vous et prépare un devis gratuit, sans engagement.</p></div>
          <Link href="/#devis" className="bg-[#0A1F4D] px-7 py-4 font-bold text-white transition-colors hover:bg-[#0038A8]">Demander mon devis gratuit</Link>
        </div>
        <p className="mt-12 font-semibold text-[#0A1F4D]">Autres trajets</p>
        <ul className="mt-1 flex flex-wrap gap-x-8">{autres.map((a) => <li key={a.href}><Link href={a.href} className="inline-block py-2 underline underline-offset-4 hover:text-[#0038A8]">{a.label}</Link></li>)}</ul>
        <p className="mt-6 text-sm text-slate-600">Distances et durées calculées avec OpenStreetMap. Mis à jour le <time dateTime={d.misAJour}>{new Date(`${d.misAJour}T12:00:00`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</time>.</p>
      </section>
      <BandeauBas />
    </main>
  );
}
