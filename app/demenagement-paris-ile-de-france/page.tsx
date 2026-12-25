import { JsonLd } from "../../components/JsonLd";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Déménagement à Paris et en Île-de-France : devis gratuit",
  description:
    "Entreprise de déménagement à Paris et en Île-de-France. Volume estimé en visioconférence, trois formules, bureaux et pianos.",
  alternates: { canonical: "/demenagement-paris-ile-de-france" },
};

const ZONES = [
  "Paris (75) — tous arrondissements",
  "Hauts-de-Seine (92) — Nanterre, Boulogne, Neuilly, Courbevoie",
  "Seine-Saint-Denis (93) — Saint-Denis, Montreuil, Bobigny",
  "Val-de-Marne (94) — Créteil, Vincennes, Vitry-sur-Seine",
  "Yvelines (78), Essonne (91), Val-d'Oise (95) & Seine-et-Marne (77)",
];

const FAQ = [
  {
    q: "Comment se passe l'estimation du volume à Paris et en Île-de-France ?",
    a: "Après votre demande de devis, un expert MOVINDEM réalise un appel en visioconférence pour valider le cubage à distance sans déplacement inutile.",
  },
  {
    q: "Gérez-vous les étages, ascenseurs et contraintes de stationnement en zone urbaine ?",
    a: "Oui. Indiquez l'étage, la présence d'un ascenseur et le nombre de pièces au départ et à l'arrivée dans le formulaire afin de calibrer l'équipe et l'autorisation de stationnement.",
  },
  {
    q: "Proposez-vous le transfert de bureaux et le transport de piano en Île-de-France ?",
    a: "Oui, nous assurons les déménagements de particuliers, les transferts administratifs et la manutention spécialisée des pianos.",
  },
];

export default function DemenagementParisIleDeFrancePage() {
  const parisSchema = { "@context": "https://schema.org", "@graph": [{ "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://movindem.fr/" }, { "@type": "ListItem", "position": 2, "name": "Déménagement Paris & Île-de-France", "item": "https://movindem.fr/demenagement-paris-ile-de-france" }] }, { "@type": "Service", "serviceType": "Déménagement Paris et Île-de-France", "name": "Déménagement Paris & Île-de-France", "provider": { "@id": "https://movindem.fr/#organization" }, "areaServed": "Île-de-France", "url": "https://movindem.fr/demenagement-paris-ile-de-france" }] };
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <JsonLd data={parisSchema} />
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/web/logo.webp"
              alt="Logo MOVINDEM"
              className="h-11 w-auto object-contain"
            />
          </Link>

          <nav className="flex flex-wrap items-center gap-5 text-sm font-semibold text-slate-700">
            <Link href="/" className="hover:text-[#0038A8]">
              Accueil &amp; Devis
            </Link>
            <Link href="/bourse" className="hover:text-[#0038A8]">
              Espace Déménageurs
            </Link>
          </nav>

          <a
            href="tel:+33186760764"
            className="rounded-lg border-2 border-[#E11D2E] px-4 py-2 text-sm font-extrabold text-[#E11D2E] transition hover:bg-[#E11D2E] hover:text-white"
          >
            01 86 76 07 64
          </a>
        </div>
      </header>

      <section className="bg-slate-50 py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF5500]">
              Paris (75) &amp; Île-de-France
            </p>
            <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              Déménagement à <span className="text-[#0038A8]">Paris &amp; Île-de-France</span> : devis clair et visio dédiée
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              MOVINDEM accompagne vos déménagements intra-muros et vers toute l&apos;Île-de-France,
              avec des formules Luxe, Standard et Économique, protection renforcée des biens et
              coordination de bout en bout.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/#services"
                className="rounded-xl bg-[#FF5500] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white transition hover:bg-[#E11D2E]"
              >
                Demander mon devis gratuit
              </Link>
              <a
                href="tel:+33186760764"
                className="rounded-xl border-2 border-[#0038A8] px-6 py-3.5 text-sm font-extrabold text-[#0038A8] transition hover:bg-[#0038A8] hover:text-white"
              >
                01 86 76 07 64
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg lg:col-span-5">
            <img
              src="/web/demenagement-maison.webp"
              alt="Déménagement à Paris et en Île-de-France avec MOVINDEM"
              className="h-80 w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-black text-slate-900">
            Ce que comprend votre accompagnement en Île-de-France
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-base font-black text-[#0038A8]">Calcul de volume en visio</h3>
              <p className="mt-2 text-sm text-slate-600">
                Vous renseignez votre estimation en m³, puis un conseiller valide le volume à
                distance en visioconférence.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-base font-black text-[#0038A8]">Accès, étages &amp; ascenseurs</h3>
              <p className="mt-2 text-sm text-slate-600">
                Prise en compte des ascenseurs, du nombre de pièces et des contraintes de
                stationnement au départ comme à l&apos;arrivée.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-base font-black text-[#0038A8]">Particuliers, bureaux &amp; pianos</h3>
              <p className="mt-2 text-sm text-slate-600">
                Équipes formées pour les logements familiaux, transferts administratifs et objets
                spéciaux.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-black text-slate-900">Secteurs couverts</h2>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-700 md:grid-cols-2">
              {ZONES.map((z) => (
                <li key={z}>• {z}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-black text-slate-900">
            Questions fréquentes — Paris &amp; Île-de-France
          </h2>
          <div className="mt-6 space-y-4">
            {FAQ.map((item) => (
              <div key={item.q} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-extrabold text-[#0038A8]">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 px-6 py-8 text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-slate-400">
            © 2026 MOVINDEM — Déménagement à Paris et en Île-de-France.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/" className="text-xs font-extrabold hover:text-white">
              Formulaire de devis
            </Link>
            <a href="tel:+33186760764" className="text-xs font-extrabold text-amber-400">
              01 86 76 07 64
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}