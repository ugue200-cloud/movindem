import Link from "next/link";
import { CORE_SERVICES, GRANDES_VILLES, TRAJETS, VILLES, PHONE_DISPLAY, PHONE_HREF, ville, villeHref } from "../lib/seo-data";
export function SeoQuickLinks() {
  return (
    <section aria-label="Accès rapides MOVINDEM" className="border-t border-slate-200 bg-slate-50 py-12">
      <div className="mx-auto max-w-6xl space-y-8 px-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-600">Couverture France entière</p>
            <h2 className="text-2xl font-extrabold text-slate-900">Un interlocuteur unique, zéro revente de numéro</h2>
          </div>
          <a href={PHONE_HREF} className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white">Ligne directe : {PHONE_DISPLAY}</a>
        </div>
        <div>
          <h3 className="text-lg font-extrabold text-slate-900">Nous intervenons dans toutes les grandes villes de France</h3>
          <ul className="mt-3 flex flex-wrap gap-x-5 text-sm">
            {GRANDES_VILLES.map((nom) => {
              const v = VILLES.find((x) => x.nom === nom);
              return <li key={nom} className="py-1.5 text-slate-700">{v ? <Link href={villeHref(v)} className="font-semibold text-[#0038A8] underline-offset-2 hover:underline">{nom}</Link> : nom}</li>;
            })}
          </ul>
          <p className="mt-3 text-sm text-slate-700">Votre commune n&apos;est pas citée ? <Link href="/demenagement" className="font-semibold text-[#0038A8] underline">Voir le déménagement partout en France</Link></p>
        </div>
        <div className="grid gap-6 text-sm md:grid-cols-3">
          <div>
            <h3 className="mb-2 font-bold text-slate-900">Services spécialisés</h3>
            <ul>{CORE_SERVICES.map((s) => <li key={s.href}><Link href={s.href} className="inline-block py-1.5 text-slate-700 underline-offset-2 hover:underline">{s.label}</Link></li>)}</ul>
          </div>
          <div className="md:col-span-2">
            <h3 className="mb-2 font-bold text-slate-900">Trajets longue distance</h3>
            <ul className="grid sm:grid-cols-2">{TRAJETS.map((t) => <li key={t.slug}><Link href={`/trajet/${t.slug}`} className="inline-block py-1.5 text-slate-700 underline-offset-2 hover:underline">{ville(t.de)!.nom} – {ville(t.vers)!.nom}</Link></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
