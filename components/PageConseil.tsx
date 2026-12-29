import type { Metadata } from "next";
import Link from "next/link";
import { BandeauBas } from "./BandeauBas";
import { EnTete } from "./EnTete";
import { JsonLd } from "./JsonLd";
import type { PageConseil as Page } from "../lib/pages-conseils";
import { SITE_URL } from "../lib/seo-data";

export const lien = "font-bold underline underline-offset-4";
export const titre2 = "text-3xl font-extrabold sm:text-4xl";

const image = (p: Page, largeur: number) => `/images/conseils/${p.photo.nom}-${largeur}.webp`;

export function metadataConseil(p: Page): Metadata {
  return {
    title: p.titreGoogle, description: p.description, alternates: { canonical: p.href },
    openGraph: { type: "article", title: p.titreGoogle, description: p.description, url: p.href, images: [image(p, p.photo.largeur ?? 1240)] },
  };
}

/** Photo entière, jamais rognée : certaines portent un texte. */
export function Photo({ page, sizes, className = "" }: { page: Page; sizes: string; className?: string }) {
  const l = page.photo.largeur ?? 1240;
  return (
    <img src={image(page, l)} srcSet={`${image(page, 720)} 720w, ${image(page, l)} ${l}w`} sizes={sizes} width={l} height={page.photo.hauteur}
      alt={page.photo.alt} fetchPriority="high" className={`h-auto w-full ${className}`} />
  );
}

export function FilAriane({ page }: { page: Page }) {
  return (
    <nav aria-label="Fil d'Ariane" className="text-sm">
      <Link href="/" className="underline underline-offset-2">Accueil</Link> › <Link href="/conseils" className="underline underline-offset-2">Conseils</Link> › <span aria-current="page">{page.titreGoogle}</span>
    </nav>
  );
}

export function BoutonDevis({ href = "/#devis" }: { href?: string }) {
  return <Link href={href} className="inline-block rounded-xl bg-[var(--accent)] px-6 py-3.5 text-lg font-extrabold text-[var(--bouton)] transition hover:brightness-110">Demander mon devis gratuit</Link>;
}

export function MisAJour({ page }: { page: Page }) {
  return <p className="text-sm">Mis à jour le <time dateTime={page.misAJour}>{new Date(`${page.misAJour}T12:00:00`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</time></p>;
}

export function PageConseil({ page, haut, liens, devis, moderne, children }: {
  page: Page; haut: React.ReactNode; liens: { href: string; label: string }[]; devis?: string; moderne?: boolean; children: React.ReactNode;
}) {
  const { fond, texte, accent, bouton } = page.theme;
  const url = `${SITE_URL}${page.href}`;
  return (
    <main className="min-h-screen bg-white text-[var(--texte)]" style={{ "--fond": fond, "--texte": texte, "--accent": accent, "--bouton": bouton } as React.CSSProperties}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "BreadcrumbList", itemListElement: [["Accueil", "/"], ["Conseils", "/conseils"], [page.titreGoogle, page.href]].map(([name, h], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${h}` })) },
          { "@type": "Article", headline: page.titre, description: page.description, image: `${SITE_URL}${image(page, page.photo.largeur ?? 1240)}`, datePublished: page.misAJour, dateModified: page.misAJour, inLanguage: "fr", author: { "@id": `${SITE_URL}/#organization` }, publisher: { "@id": `${SITE_URL}/#organization` }, mainEntityOfPage: url },
          { "@type": "FAQPage", mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.r } })) },
        ],
      }} />
      <EnTete />
      {haut}
      <div className="text-lg leading-relaxed">{children}</div>
      <section className="bg-[var(--fond)] py-14">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className={titre2}>Questions fréquentes</h2>
          <div className="mt-6 space-y-3">
            {page.faq.map((f) => moderne ? (
              <details key={f.q} name="questions" className="question group rounded-[1.75rem] bg-white px-6 transition-colors open:bg-[#06183F] open:text-white">
                <summary className="flex cursor-pointer items-center justify-between gap-5 py-5 text-xl font-extrabold">{f.q}<span aria-hidden="true" className="relative h-10 w-10 shrink-0 rounded-full bg-[#FF6200] transition-transform duration-300 before:absolute before:left-3 before:top-[18px] before:h-1 before:w-4 before:rounded before:bg-[#06245A] after:absolute after:left-[18px] after:top-3 after:h-4 after:w-1 after:rounded after:bg-[#06245A] group-open:rotate-45 motion-reduce:transition-none" /></summary>
                <p className="pb-6 leading-relaxed">{f.r}</p>
              </details>
            ) : (
              <details key={f.q} className="rounded-2xl bg-white p-5 shadow-sm">
                <summary className="cursor-pointer text-lg font-extrabold">{f.q}</summary>
                <p className="mt-3 leading-relaxed">{f.r}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-md">
              <h2 className="text-3xl font-extrabold">On s&apos;occupe du reste ?</h2>
              <p className="mt-2 text-lg">Un conseiller regarde votre logement en visio et prépare votre devis gratuit.</p>
            </div>
            <BoutonDevis href={devis} />
          </div>
          <p className="mt-10 font-bold">À lire aussi :</p>
          <ul className="mt-1">{liens.map((l) => <li key={l.href}><Link href={l.href} className={`inline-block py-2 ${lien}`}>{l.label}</Link></li>)}</ul>
        </div>
      </section>
      <BandeauBas />
    </main>
  );
}
