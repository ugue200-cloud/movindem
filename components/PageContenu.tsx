import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { CORE_SERVICES, PHONE_DISPLAY, PHONE_HREF, SITE_URL } from "../lib/seo-data";

export type Etape = { nom: string; href: string };

export function Bloc({ titre, children, gris }: { titre: string; children: React.ReactNode; gris?: boolean }) {
  return (
    <section className={gris ? "bg-slate-50 py-12" : "py-12"}>
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-2xl font-black text-slate-900">{titre}</h2>
        <div className="mt-5 text-base leading-relaxed text-slate-700">{children}</div>
      </div>
    </section>
  );
}

export function Cartes({ items }: { items: { titre: string; texte: string }[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((i) => (
        <div key={i.titre} className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="font-extrabold text-[#0038A8]">{i.titre}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{i.texte}</p>
        </div>
      ))}
    </div>
  );
}

export function Liens({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href} className="inline-block py-2 font-semibold text-[#0038A8] underline-offset-2 hover:underline">{i.label}</Link>
        </li>
      ))}
    </ul>
  );
}

export function PageContenu({ surtitre, titre, intro, fil, service, zone, children }: {
  surtitre: string; titre: string; intro: string[]; fil: Etape[]; service: string; zone: string; children: React.ReactNode;
}) {
  const etapes = [{ nom: "Accueil", href: "/" }, ...fil];
  const url = `${SITE_URL}${etapes[etapes.length - 1].href}`;
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "BreadcrumbList", itemListElement: etapes.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.nom, item: `${SITE_URL}${e.href}` })) },
          { "@type": "Service", name: titre, serviceType: service, provider: { "@id": `${SITE_URL}/#organization` }, areaServed: zone, url },
        ],
      }} />
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-3">
          <Link href="/"><img src="/web/logo.webp" alt="MOVINDEM, déménagement et transport" className="h-11 w-auto object-contain" /></Link>
          <nav aria-label="Navigation principale" className="order-3 flex w-full flex-wrap gap-x-5 text-sm font-semibold text-slate-700 lg:order-none lg:w-auto">
            <Link href="/demenagement" className="py-2 hover:text-[#0038A8]">Villes et trajets</Link>
            <Link href="/services/longue-distance" className="py-2 hover:text-[#0038A8]">Longue distance</Link>
            <Link href="/pianos" className="py-2 hover:text-[#0038A8]">Pianos</Link>
            <Link href="/calculateur-volume" className="py-2 hover:text-[#0038A8]">Calculer mon volume</Link>
          </nav>
          <a href={PHONE_HREF} className="order-2 rounded-lg border-2 border-[#E11D2E] lg:order-last px-4 py-2 text-sm font-extrabold text-[#C81324]">{PHONE_DISPLAY}</a>
        </div>
      </header>
      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-5xl px-4">
          <nav aria-label="Fil d'Ariane" className="text-sm text-slate-600">
            {etapes.map((e, i) => (
              <span key={e.href}>{i > 0 && " › "}{i < etapes.length - 1 ? <Link href={e.href} className="underline-offset-2 hover:underline">{e.nom}</Link> : e.nom}</span>
            ))}
          </nav>
          <p className="mt-6 text-sm font-extrabold text-[#C2410C]">{surtitre}</p>
          <h1 className="mt-1 text-3xl font-black text-slate-900 sm:text-4xl">{titre}</h1>
          {intro.map((t) => <p key={t} className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">{t}</p>)}
          <Link href="/#devis" className="mt-7 inline-block rounded-xl bg-[#C2410C] px-6 py-3.5 font-extrabold text-white hover:bg-[#9A3412]">Demander mon devis gratuit</Link>
        </div>
      </section>
      {children}
      <footer className="bg-slate-900 px-4 py-8 text-slate-300">
        <div className="mx-auto flex max-w-5xl flex-wrap gap-x-6 text-sm">
          <Link href="/demenagement" className="py-2 hover:text-white">Déménagement en France</Link>
          {CORE_SERVICES.map((s) => <Link key={s.href} href={s.href} className="py-2 hover:text-white">{s.label}</Link>)}
          <Link href="/conseils" className="py-2 hover:text-white">Conseils</Link>
          <p className="w-full pt-3 text-xs text-slate-400">© 2026 MOVINDEM, entreprise de déménagement</p>
        </div>
      </footer>
    </main>
  );
}
