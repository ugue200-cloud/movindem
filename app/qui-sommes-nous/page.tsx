import type { Metadata } from "next";
import Link from "next/link";
import { BandeauBas } from "../../components/BandeauBas";
import { EnTete } from "../../components/EnTete";
import { JsonLd } from "../../components/JsonLd";
import { SITE_URL } from "../../lib/seo-data";

export const metadata: Metadata = {
  title: "Qui sommes-nous ? Déménagement et transport",
  description: "MOVINDEM organise votre déménagement du devis en visio à la livraison. Notre rôle, nos déménageurs partenaires et nos engagements.",
  alternates: { canonical: "/qui-sommes-nous" },
};

// Seulement des faits déjà publiés ou validés par le propriétaire. Ni nom, ni date de création, ni chiffre sans son accord.
const ROLES = [
  { qui: "Movindem", texte: "Nous calculons le volume avec vous, préparons le devis et organisons le déménagement. Nous restons votre interlocuteur jusqu'à la fin de la livraison." },
  { qui: "L'équipe de déménagement", texte: "Elle protège, porte, charge et livre. Selon le trajet et la date, nous pouvons confier tout ou partie du travail à un déménageur partenaire." },
  { qui: "Vous", texte: "Vous choisissez la formule. Vous pouvez tout nous laisser faire, ou préparer vos cartons vous-même pour réduire le prix." },
];
const ENGAGEMENTS = [
  ["Un devis gratuit, qui ne vous engage pas", "Le prix, les dates et les prestations sont écrits. Rien ne commence avant votre signature."],
  ["Un seul interlocuteur", "Vous n'avez pas à appeler une personne pour les cartons, une autre pour le camion et une troisième pour la livraison."],
  ["Vos coordonnées restent chez nous", "Elles servent à préparer votre déménagement. Elles ne sont pas vendues."],
  ["Des partenaires choisis sur dossier", "Chaque demande de partenariat est étudiée. Un contrat écrit fixe ensuite les missions, les assurances et les responsabilités."],
];
const titre = "text-3xl font-extrabold text-[#0A1F4D] sm:text-4xl";

export default function QuiSommesNous() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: "Qui sommes-nous", item: `${SITE_URL}/qui-sommes-nous` }] },
          { "@type": "AboutPage", name: "Qui sommes-nous ?", url: `${SITE_URL}/qui-sommes-nous`, about: { "@id": `${SITE_URL}/#organization` } },
        ],
      }} />
      <EnTete />

      <section className="bg-[#EAF0FC]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center md:py-14 lg:gap-12">
          <div>
            <nav aria-label="Fil d'Ariane" className="text-sm"><Link href="/" className="inline-block py-1 underline underline-offset-2">Accueil</Link> › <span aria-current="page">Qui sommes-nous</span></nav>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] text-[#0A1F4D] lg:text-[3.2rem]">Vous nous confiez vos meubles. Voici qui nous sommes.</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed">MOVINDEM est une entreprise française de déménagement. Nous déménageons des particuliers et des entreprises, à Paris, en Île-de-France et partout en France.</p>
          </div>
          <img src="/web/equipe.webp" alt="L'équipe MOVINDEM réunie devant les camions" fetchPriority="high" className="ouverture aspect-[4/3] w-full rounded-3xl object-cover object-[50%_75%]" />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-12">
          <h2 className={titre}>Un déménagement commence chez vous, en visio</h2>
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
            <p>Un conseiller fait le tour de votre logement avec vous, à distance. Vous lui montrez les pièces avec votre téléphone, et il calcule le volume. Personne n&apos;a besoin de se déplacer.</p>
            <p>Vous recevez ensuite un devis pour l&apos;une de nos trois formules : Luxe, Standard ou Économique. Nous transportons aussi les pianos, et nous organisons les transferts de bureaux avec leur propre planning.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#0A1F4D] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Qui fait quoi le jour du départ ?</h2>
          <dl className="mt-8 grid gap-8 md:grid-cols-3">
            {ROLES.map((r) => (
              <div key={r.qui} className="border-t-4 border-[#FF5500] pt-5">
                <dt className="text-2xl font-extrabold">{r.qui}</dt>
                <dd className="mt-3 text-lg leading-relaxed text-white/90">{r.texte}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={titre}>Ce que nous vous promettons</h2>
          <ul className="mt-6 divide-y divide-slate-200">
            {ENGAGEMENTS.map(([t, d]) => (
              <li key={t} className="grid gap-1 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-12">
                <h3 className="text-xl font-extrabold text-[#0038A8]">{t}</h3>
                <p className="max-w-2xl text-lg leading-relaxed">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#FF5500] py-12 text-[#0A1F4D]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4">
          <h2 className="max-w-xl text-3xl font-extrabold">Parlez-nous de votre déménagement</h2>
          <Link href="/#devis" className="rounded-xl bg-[#0A1F4D] px-6 py-3.5 text-lg font-extrabold text-white hover:bg-[#0038A8]">Demander mon devis gratuit</Link>
        </div>
      </section>
      <BandeauBas />
    </main>
  );
}
