import Link from "next/link";
import { CORE_SERVICES, NATIONAL_ROUTES, PRIORITY_CITIES, PHONE_DISPLAY, PHONE_HREF } from "../lib/seo-data";
function fmtRoute(r: string) { return r.split("-").map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(" -> "); }
function cap(s: string) { return s.charAt(0).toUpperCase() + s.slice(1); }
export function SeoQuickLinks() {
  return (
    <section aria-label="Acces rapides MOVINDEM" className="border-t border-slate-200 bg-slate-50 py-12 px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-600">Couverture France entiere</p>
            <h2 className="text-2xl font-extrabold text-slate-900">Un interlocuteur unique, zero revente de numero</h2>
          </div>
          <a href={PHONE_HREF} className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white">Ligne directe : {PHONE_DISPLAY}</a>
        </div>
        <div className="grid gap-6 md:grid-cols-3 text-sm">
          <div>
            <h3 className="font-bold text-slate-900 mb-2">Services specialises</h3>
            <ul className="space-y-1.5">
              {CORE_SERVICES.map((s) => (<li key={s.slug}><Link href={`/services/${s.slug}`} className="text-slate-700 hover:text-amber-600 underline-offset-2 hover:underline">{s.label}</Link></li>))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-2">Axes longue distance</h3>
            <ul className="space-y-1.5">
              {NATIONAL_ROUTES.slice(0, 6).map((r) => (<li key={r}><Link href={`/trajet/${r}`} className="text-slate-700 hover:text-amber-600 underline-offset-2 hover:underline">Demenagement {fmtRoute(r)}</Link></li>))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-2">Villes prioritaires</h3>
            <ul className="space-y-1.5">
              {PRIORITY_CITIES.slice(0, 6).map((c) => (<li key={`${c.dept}-${c.city}`}><Link href={`/demenagement/${c.dept}/${c.city}`} className="text-slate-700 hover:text-amber-600 underline-offset-2 hover:underline">{cap(c.city)} ({c.dept})</Link></li>))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
