import Link from "next/link";
import { BandeauBas } from "./BandeauBas";
import { EnTete } from "./EnTete";
import { JsonLd } from "./JsonLd";
import { CONSEILS } from "../lib/conseils";
import { SITE_URL } from "../lib/seo-data";

export const titre2 = "mt-12 text-3xl font-extrabold text-[#0A1F4D]";

export function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} className="font-semibold text-[#0038A8] underline underline-offset-2">{children}</a>;
}

export function ArticleConseil({ href, intro, children }: { href: (typeof CONSEILS)[number]["href"]; intro: string; children: React.ReactNode }) {
  const a = CONSEILS.find((c) => c.href === href)!;
  const autres = CONSEILS.filter((c) => c.href !== href);
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "BreadcrumbList", itemListElement: [["Accueil", "/"], ["Conseils", "/conseils"], [a.titre, a.href]].map(([name, h], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${h}` })) },
          { "@type": "Article", headline: a.titre, description: a.resume, image: `${SITE_URL}${a.image}`, datePublished: "2026-12-26", dateModified: "2026-12-26", inLanguage: "fr", author: { "@id": `${SITE_URL}/#organization` }, publisher: { "@id": `${SITE_URL}/#organization` }, mainEntityOfPage: `${SITE_URL}${a.href}` },
        ],
      }} />
      <EnTete />
      <section className="bg-[#0038A8] pb-28 pt-10 text-white sm:pb-40 sm:pt-14">
        <div className="mx-auto max-w-4xl px-4">
          <nav aria-label="Fil d'Ariane" className="text-sm"><Link href="/" className="underline-offset-2 hover:underline">Accueil</Link> › <Link href="/conseils" className="underline-offset-2 hover:underline">Conseils</Link></nav>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.08] sm:text-5xl">{a.titre}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">{intro}</p>
          <p className="mt-4 text-sm">Mis à jour le 26 décembre 2026</p>
        </div>
      </section>
      <div className="mx-auto max-w-4xl px-4">
        <picture>
          <source media="(max-width: 480px)" srcSet={a.image.replace(".webp", "-article.webp")} />
          <img src={a.image} alt={a.alt} fetchPriority="high" className="-mt-20 aspect-[16/9] w-full rounded-3xl object-cover sm:-mt-32" />
        </picture>
      </div>
      <article className="mx-auto max-w-3xl px-4 pb-16 text-lg leading-relaxed">{children}</article>
      <section className="bg-[#FFF1E8] py-14">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-6 px-4">
          <div className="max-w-md">
            <h2 className="text-3xl font-extrabold text-[#0A1F4D]">Besoin d&apos;un coup de main ?</h2>
            <p className="mt-2 text-lg">Un conseiller regarde votre logement en visio et prépare votre devis gratuit.</p>
          </div>
          <Link href="/#devis" className="rounded-xl bg-[#FF5500] px-6 py-3.5 text-lg font-extrabold text-[#0A1F4D] transition hover:bg-[#FF7A33]">Demander mon devis gratuit</Link>
          <div className="w-full border-t border-[#0A1F4D]/15 pt-5">
            <p>À lire aussi :</p>
            <ul className="mt-2 space-y-2">{autres.map((c) => <li key={c.href}><Link href={c.href} className="font-bold text-[#0038A8] underline underline-offset-4">{c.titre}</Link></li>)}</ul>
          </div>
        </div>
      </section>
      <BandeauBas />
    </main>
  );
}
