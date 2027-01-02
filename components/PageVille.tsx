import Link from "next/link";
import { BandeauBas } from "./BandeauBas";
import { DateLimite } from "./DateLimite";
import { EnTete } from "./EnTete";
import { JsonLd } from "./JsonLd";
import { Medaillons } from "./Medaillons";
import { VilleAnimee } from "./VilleAnimee";
import { CORE_SERVICES, SITE_URL, TRAJETS, ville, villeHref } from "../lib/seo-data";
import type { Ville } from "../lib/villes";

const lien = "inline-block py-2 font-bold underline underline-offset-4";
const titre2 = "text-3xl font-extrabold sm:text-4xl";

/** Nouvelle présentation des villes : utilisée dès qu'une ville a une photo dans lib/villes.ts. */
export function PageVille({ v, vitrine }: { v: Ville; vitrine: NonNullable<Ville["vitrine"]> }) {
  const url = `${SITE_URL}${villeHref(v)}`;
  const photo = (l: number) => `/images/conseils/${vitrine.photo.nom}-${l}.webp`;
  const l = vitrine.photo.largeur ?? 1140;
  const c = { fond: "#06245A", texte: "#FFFFFF", titre: "#FF8A3D", bloc: "#FF6200", bouton: "#FF6200", boutonTexte: "#06245A", ...vitrine.couleurs };
  const liens = [
    ...(v.region === "Île-de-France" ? [{ href: "/demenagement-paris-ile-de-france", label: "Paris et Île-de-France" }] : []),
    ...v.voisines.map((c) => ville(c)!).map((x) => ({ href: villeHref(x), label: `Déménagement ${x.a}` })),
    ...TRAJETS.filter((t) => t.de === v.city || t.vers === v.city).map((t) => ({ href: `/trajet/${t.slug}`, label: `Déménagement ${ville(t.de)!.nom} – ${ville(t.vers)!.nom}` })),
    ...CORE_SERVICES,
  ];
  return (
    <main className="min-h-screen bg-white text-[#06245A]">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "BreadcrumbList", itemListElement: [["Accueil", "/"], ["Déménagement en France", "/demenagement"], [v.nom, villeHref(v)]].map(([name, h], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${h}` })) },
          { "@type": "Service", name: `Déménagement ${v.a}`, serviceType: "Déménagement", provider: { "@id": `${SITE_URL}/#organization` }, areaServed: v.nom, url },
          { "@type": "FAQPage", mainEntity: v.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.r } })) },
        ],
      }} />
      <EnTete />
      {vitrine.animee ? <VilleAnimee v={v} vitrine={vitrine} animee={vitrine.animee} liens={liens} /> : <>
      <section className="overflow-hidden pb-32 pt-8" style={{ background: c.fond, color: c.texte }}>
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Fil d'Ariane" className="text-sm"><Link href="/" className="underline underline-offset-2">Accueil</Link> › <Link href="/demenagement" className="underline underline-offset-2">Déménagement en France</Link> › <span aria-current="page">{v.nom}</span></nav>
          <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-2">
            <div>
              <h1 className="text-[clamp(2rem,11.2vw,2.6rem)] font-extrabold leading-[1.02] sm:text-6xl">Déménagement <span className="block" style={{ color: c.titre }}>{v.a}</span></h1>
              {v.intro.map((t) => <p key={t} className="mt-5 text-lg leading-relaxed">{t}</p>)}
              <Link href="/#devis" className="mt-7 inline-block rounded-xl px-6 py-3.5 text-lg font-extrabold transition hover:brightness-110" style={{ background: c.bouton, color: c.boutonTexte }}>Demander mon devis gratuit</Link>
            </div>
            <div className="relative">
              <div aria-hidden="true" className="absolute -right-8 -top-5 bottom-1/3 left-1/3 rounded-[2.5rem]" style={{ background: c.bloc }} />
              <img src={photo(l)} srcSet={`${photo(720)} 720w, ${photo(l)} ${l}w`} sizes="(max-width: 1023px) calc(100vw - 32px), 552px" width={l} height={vitrine.photo.hauteur} alt={vitrine.photo.alt} fetchPriority="high" className="relative h-auto w-full rounded-[2rem]" />
              <Medaillons noms={vitrine.photo.emblemes} />
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto -mt-20 max-w-6xl px-4 pb-14">
        <DateLimite jours={vitrine.jours} ouvres={vitrine.ouvres} a={v.a} />
        <h2 className={`mt-14 ${titre2}`}>Réserver la place du camion</h2>
        <dl className="mt-7 grid gap-4 md:grid-cols-3">
          {vitrine.chiffres.map(([n, t], i) => (
            <div key={t} className={`flex flex-col-reverse justify-end rounded-[2rem] p-6 ${["bg-[#FF6200]", "bg-[#DCE7FF]", "bg-[#FFE9D9]"][i % 3]}`}><dt className="mt-1 text-lg font-medium">{t}</dt><dd className="text-4xl font-extrabold">{n}</dd></div>
          ))}
        </dl>
        <ul className="mt-8 grid list-disc gap-x-10 gap-y-3 pl-5 text-lg leading-relaxed marker:text-[#FF6200] md:grid-cols-2">{v.regles.map((r) => <li key={r}>{r}</li>)}</ul>
        <p className="mt-6">Source{v.sources && "s"} : <a href={v.source.url} className="font-bold underline underline-offset-4">{v.source.label}</a>{v.sources?.map((s) => <span key={s.url}>, <a href={s.url} className="font-bold underline underline-offset-4">{s.label}</a></span>)}, {v.sources ? "consultées en janvier 2027" : "consultée en décembre 2026"}. Vérifiez les règles avant votre demande, car elles peuvent changer.</p>
      </section>
      <section className="bg-[#FFF1E8] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={titre2}>Avant le jour J</h2>
          <div className="mt-7 grid gap-8 md:grid-cols-2">{v.conseils.map((c) => <div key={c.titre} className="border-t-4 border-[#FF6200] pt-5"><h3 className="text-2xl font-extrabold">{c.titre}</h3><p className="mt-2 text-lg leading-relaxed">{c.texte}</p></div>)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className={titre2}>Questions fréquentes</h2>
        <div className="mt-6 space-y-3">{v.faq.map((f) => <details key={f.q} className="rounded-2xl bg-[#EEF3FF] p-5"><summary className="cursor-pointer text-lg font-extrabold">{f.q}</summary><p className="mt-3 text-lg leading-relaxed">{f.r}</p></details>)}</div>
        <h2 className="mt-14 text-2xl font-extrabold">Pour aller plus loin</h2>
        <ul className="mt-3 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">{liens.map((l) => <li key={l.href}><Link href={l.href} className={lien}>{l.label}</Link></li>)}</ul>
      </section>
      </>}
      <BandeauBas />
    </main>
  );
}
