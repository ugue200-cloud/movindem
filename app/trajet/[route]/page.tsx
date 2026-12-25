import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NATIONAL_ROUTES, PHONE_DISPLAY, PHONE_HREF, SITE_URL } from "../../../lib/seo-data";
import { JsonLd } from "../../../components/JsonLd";

function formatRoute(route: string) {
  return route.split("-").filter(Boolean).map((p) => p[0].toUpperCase() + p.slice(1)).join(" → ");
}

export function generateStaticParams() {
  return NATIONAL_ROUTES.map((route) => ({ route }));
}

export async function generateMetadata({ params }: { params: Promise<{ route: string }> }): Promise<Metadata> {
  const { route } = await params;
  if (!NATIONAL_ROUTES.includes(route)) return {};
  const label = formatRoute(route);
  return {
    title: `Déménagement ${label} : devis gratuit`,
    description: `Organisation de déménagement longue distance ${label}. Devis clair et suivi unique par MOVINDEM.`,
    alternates: { canonical: `${SITE_URL}/trajet/${route}` },
  };
}

export default async function RoutePage({ params }: { params: Promise<{ route: string }> }) {
  const { route } = await params;
  if (!NATIONAL_ROUTES.includes(route)) notFound();
  const label = formatRoute(route);

  const routeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: `Trajet ${label}`, item: `${SITE_URL}/trajet/${route}` },
        ],
      },
      {
        "@type": "Service",
        serviceType: "Déménagement longue distance",
        name: `Déménagement ${label}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: "France",
        url: `${SITE_URL}/trajet/${route}`,
      },
    ],
  };

  return (
    <main className="mx-auto max-w-4xl px-6 py-14 space-y-8">
      <JsonLd data={routeSchema} />
      <p className="text-xs font-bold uppercase tracking-wider text-amber-600">Axe longue distance</p>
      <h1 className="text-3xl font-extrabold">Déménagement {label}</h1>
      <p className="text-base text-slate-700">Groupage ou camion dédié sur l&apos;axe {label}, avec devis centralisé et coordination terrain.</p>
      <div className="flex flex-wrap gap-4">
        <Link href="/#devis" className="rounded-lg bg-amber-500 px-5 py-3 font-bold text-white">Estimer mon trajet</Link>
        <a href={PHONE_HREF} className="rounded-lg border border-slate-300 px-5 py-3 font-bold">{PHONE_DISPLAY}</a>
      </div>
    </main>
  );
}