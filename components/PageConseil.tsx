import type { Metadata } from "next";
import Link from "next/link";
import { BandeauBas } from "./BandeauBas";
import { EnTete } from "./EnTete";
import { JsonLd } from "./JsonLd";
import { QuestionAnimee } from "./QuestionAnimee";
import { suites, type PageConseil as Page } from "../lib/pages-conseils";
import { SITE_URL } from "../lib/seo-data";

export const lien = "font-bold underline underline-offset-4";
export const titre2 = "text-3xl font-extrabold sm:text-4xl";

const image = (p: Page, largeur: number) => `/images/conseils/${p.photo.nom}-${largeur}.webp`;

export function metadataConseil(p: Page): Metadata {
  return {
    title: p.titreGoogle, description: p.description, alternates: { canonical: p.href },
    ...(p.photo.manquante && { robots: { index: false, follow: true } }),
    openGraph: { siteName: "MOVINDEM", locale: "fr_FR", type: "article", title: p.titreGoogle, description: p.description, url: p.href, ...(!p.photo.manquante && { images: [image(p, p.photo.largeur ?? 1240)] }) },
  };
}

/** Photo entière, jamais rognée : certaines portent un texte. */
export function Photo({ page, sizes, className = "" }: { page: Page; sizes: string; className?: string }) {
  const l = page.photo.largeur ?? 1240;
  if (page.photo.manquante) return <div className={`flex aspect-[3/2] w-full flex-col items-center justify-center gap-2 border-4 border-dashed border-current bg-white/10 p-6 text-center ${className}`}><strong className="text-2xl">Photo à venir</strong><span className="text-sm [overflow-wrap:anywhere]">{page.photo.nom}</span></div>;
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

export function BoutonDevis({ href = "/#devis", label = "Demander mon devis gratuit" }: { href?: string; label?: string }) {
  return <Link href={href} className="inline-block rounded-xl bg-[var(--accent)] px-6 py-3.5 text-lg font-extrabold text-[var(--bouton)] transition hover:brightness-110">{label}</Link>;
}

export function MisAJour({ page }: { page: Page }) {
  return <p className="text-sm">Mis à jour le <time dateTime={page.misAJour}>{new Date(`${page.misAJour}T12:00:00`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</time></p>;
}

export function PageConseil({ page, haut, liens, devis, moderne, appel, children }: {
  page: Page; haut: React.ReactNode; liens: { href: string; label: string }[]; devis?: string; moderne?: boolean; appel?: { titre: string; texte: string; bouton: string }; children: React.ReactNode;
}) {
  const { fond, texte, accent, bouton } = page.theme;
  const url = `${SITE_URL}${page.href}`;
  return (
    <main className="min-h-screen bg-white text-[var(--texte)]" style={{ "--fond": fond, "--texte": texte, "--accent": accent, "--bouton": bouton } as React.CSSProperties}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "BreadcrumbList", itemListElement: [["Accueil", "/"], ["Conseils", "/conseils"], [page.titreGoogle, page.href]].map(([name, h], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${h}` })) },
          { "@type": "Article", headline: page.titre, description: page.description, ...(!page.photo.manquante && { image: `${SITE_URL}${image(page, page.photo.largeur ?? 1240)}` }), datePublished: page.misAJour, dateModified: page.misAJour, inLanguage: "fr", author: { "@id": `${SITE_URL}/#organization` }, publisher: { "@id": `${SITE_URL}/#organization` }, mainEntityOfPage: url },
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
              <QuestionAnimee key={f.q} {...f} />
            ) : (
              <details key={f.q} className="rounded-2xl bg-white p-5 shadow-sm">
                <summary className="cursor-pointer text-lg font-extrabold">{f.q}</summary>
                <p className="mt-3 leading-relaxed">{f.r}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-md">
              <h2 className="text-3xl font-extrabold">{appel?.titre ?? "On s'occupe du reste ?"}</h2>
              <p className="mt-2 text-lg">{appel?.texte ?? "Un conseiller regarde votre logement en visio et prépare votre devis gratuit."}</p>
            </div>
            <BoutonDevis href={devis} label={appel?.bouton} />
          </div>
          <p className="mt-10 font-bold">À lire aussi :</p>
          <ul className="mt-1">{[...liens, ...suites(page, liens)].map((l) => <li key={l.href}><Link href={l.href} className={`inline-block py-2 ${lien}`}>{l.label}</Link></li>)}</ul>
        </div>
      </section>
      <BandeauBas />
    </main>
  );
}
