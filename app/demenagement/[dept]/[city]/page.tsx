import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRIORITY_CITIES, PHONE_DISPLAY, PHONE_HREF, SITE_URL } from "../../../../lib/seo-data";
function cap(s: string) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
export function generateStaticParams() { return PRIORITY_CITIES.map((c) => ({ dept: c.dept, city: c.city })); }
export async function generateMetadata({ params }: { params: Promise<{ dept: string; city: string }> }): Promise<Metadata> {
  const { dept, city } = await params;
  const item = PRIORITY_CITIES.find((c) => c.dept === dept && c.city === city);
  if (!item) return {};
  const label = `${cap(city)} (${dept})`;
  return { title: `Demenagement ${label} | Devis MOVINDEM`, description: `Demenagement a ${label} et partout en France. Un interlocuteur unique, partenaires verifies et devis rapide.`, alternates: { canonical: `${SITE_URL}/demenagement/${dept}/${city}` } };
}
export default async function CityPage({ params }: { params: Promise<{ dept: string; city: string }> }) {
  const { dept, city } = await params;
  const item = PRIORITY_CITIES.find((c) => c.dept === dept && c.city === city);
  if (!item) notFound();
  const label = `${cap(city)} (${dept})`;
  return (
    <main className="mx-auto max-w-4xl px-6 py-14 space-y-8">
      <p className="text-xs font-bold uppercase tracking-wider text-amber-600">Maillage national MOVINDEM</p>
      <h1 className="text-3xl font-extrabold">Demenagement {label}</h1>
      <p className="text-base text-slate-700">Coordination de demenagements locaux et longue distance au depart ou a destination de {label}.</p>
      <div className="flex flex-wrap gap-4">
        <Link href="/#devis" className="rounded-lg bg-amber-500 px-5 py-3 font-bold text-white">Demander un devis</Link>
        <a href={PHONE_HREF} className="rounded-lg border border-slate-300 px-5 py-3 font-bold">{PHONE_DISPLAY}</a>
      </div>
    </main>
  );
}
