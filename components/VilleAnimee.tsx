import { Montserrat } from "next/font/google";
import Link from "next/link";
import type { Ville } from "../lib/villes";
import { DatesUtiles } from "./DatesUtiles";
import { Medaillons } from "./Medaillons";
import { QuestionAnimee } from "./QuestionAnimee";
import { Relief } from "./Relief";

/** Police du logo MOVINDEM. Chargée seulement par les pages dont le titre l'utilise. */
const logo = Montserrat({ subsets: ["latin"], weight: "800", preload: false });
type Vitrine = NonNullable<Ville["vitrine"]>;
const T2 = "text-4xl font-extrabold tracking-tight sm:text-5xl";

/** Corps animé d'une page ville : rue dessinée, trois dates, chiffres et questions. */
export function VilleAnimee({ v, vitrine, animee, liens }: { v: Ville; vitrine: Vitrine; animee: NonNullable<Vitrine["animee"]>; liens: { href: string; label: string }[] }) {
  const l = vitrine.photo.largeur ?? 1140;
  const photo = (n: number) => `/images/conseils/${vitrine.photo.nom}-${n}.webp`;
  const c = { fond: "#06245A", texte: "#FFFFFF", titre: "#FFB27A", bouton: "#FF6200", boutonTexte: "#06245A", ...vitrine.couleurs };
  return (
    <>
      <section className="overflow-hidden pb-44 pt-8" style={{ backgroundColor: c.fond, backgroundImage: animee.fond, color: c.texte }}>
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Fil d'Ariane" className="text-sm"><Link href="/" className="underline underline-offset-2">Accueil</Link> › <Link href="/demenagement" className="underline underline-offset-2">Déménagement en France</Link> › <span aria-current="page">{v.nom}</span></nav>
          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              {animee.titreLogo ? <h1 className="text-[9.2vw] uppercase leading-none tracking-[-0.02em] sm:text-[3.4rem] lg:text-[2.9rem] xl:text-[3.45rem]" style={logo.style}>Déménagement <span className="mt-2 block whitespace-nowrap text-[0.63em]" style={{ color: c.titre }}>{v.a}</span></h1>
                : <h1 className="text-[clamp(2.1rem,11.4vw,3rem)] font-extrabold leading-none tracking-tight sm:text-6xl">Déménagement <span className="block" style={{ color: c.titre }}>{v.a}</span></h1>}
              {v.intro.map((t) => <p key={t} className="mt-5 text-lg leading-relaxed">{t}</p>)}
              <Link href="/#devis" className="mt-8 inline-block rounded-xl px-6 py-3.5 text-lg font-extrabold transition hover:brightness-110" style={{ background: c.bouton, color: c.boutonTexte }}>Demander mon devis gratuit</Link>
            </div>
            <Relief className={vitrine.photo.hauteur > l ? "mx-auto w-full max-w-[24rem]" : ""}><div className="relative"><img src={photo(l)} srcSet={`${photo(720)} 720w, ${photo(l)} ${l}w`} sizes="(max-width: 1023px) calc(100vw - 32px), 548px" width={l} height={vitrine.photo.hauteur} alt={vitrine.photo.alt} fetchPriority="high" className="h-auto w-full rounded-[2.5rem] shadow-[0_50px_90px_-30px_rgba(6,24,63,.8)]" /><Medaillons noms={vitrine.photo.emblemes} /></div></Relief>
          </div>
        </div>
      </section>
      <section className="mx-auto -mt-28 max-w-6xl px-4"><DatesUtiles jours={vitrine.jours} ouvres={vitrine.ouvres} affichage={animee.affichage} a={v.a} decor={animee.decor} /></section>
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-24">
        <h2 className={T2}>Réserver la place du camion</h2>
        <dl className="mt-9 grid gap-5 md:grid-cols-3">
          {vitrine.chiffres.map(([n, t], i) => <div key={t} className={`monte flex flex-col-reverse justify-end rounded-[2rem] p-8 ${["bg-[#FF6200]", "bg-[#0038A8] text-white", "bg-[#FFE3CF]"][i % 3]}`}><dt className="mt-3 text-lg font-medium">{t}</dt><dd className="text-4xl font-extrabold tracking-tight">{n}</dd></div>)}
        </dl>
        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">{v.regles.map((r) => <li key={r} className="border-t-2 border-[#DCE7FF] py-4 text-lg leading-relaxed">{r}</li>)}</ul>
        <p className="mt-4">Source{v.sources && "s"} : <a href={v.source.url} className="font-bold underline underline-offset-4">{v.source.label}</a>{v.sources?.map((s) => <span key={s.url}>, <a href={s.url} className="font-bold underline underline-offset-4">{s.label}</a></span>)}, {v.sources ? "consultées en janvier 2027" : "consultée en décembre 2026"}. Vérifiez les règles avant votre demande, car elles peuvent changer.</p>
      </section>
      <section className="bg-[#06183F] py-20 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={T2}>Avant le jour J</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-2">{v.conseils.map((x) => <div key={x.titre} className="lueur monte rounded-[2rem] p-8 ring-2 ring-[#1B4791]"><h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{x.titre}</h3><p className="mt-3 text-lg leading-relaxed">{x.texte}</p></div>)}</div>
        </div>
      </section>
      <section className="bg-[#EEF3FF] py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className={T2}>Questions fréquentes</h2>
          <div className="mt-8 space-y-3">{v.faq.map((f) => <QuestionAnimee key={f.q} {...f} />)}</div>
          <h2 className="mt-14 text-2xl font-extrabold">Pour aller plus loin</h2>
          <ul className="mt-3 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">{liens.map((x) => <li key={x.href}><Link href={x.href} className="inline-block py-2 font-bold underline underline-offset-4">{x.label}</Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
