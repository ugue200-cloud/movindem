import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VILLES_IDF } from "../data/villes-idf";

type Props = {
  params: Promise<{ ville: string }>;
};

export function generateStaticParams() {
  return VILLES_IDF.map((v) => ({ ville: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ville } = await params;
  const data = VILLES_IDF.find((v) => v.slug === ville);
  if (!data) return {};

  return {
    title: `Déménagement à ${data.nom} (${data.departement}) | MOVINDEM`,
    description: `Devis déménagement à ${data.nom} (${data.codesPostaux.slice(0, 3).join(", ")}) avec MOVINDEM : particuliers, bureaux et objets lourds depuis Paris / Île-de-France.`,
    alternates: {
      canonical: `/demenagement-${data.slug}`,
    },
  };
}

export default async function VillePage({ params }: Props) {
  const { ville } = await params;
  const data = VILLES_IDF.find((v) => v.slug === ville);
  if (!data) notFound();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Comment s'organise un déménagement à ${data.nom} ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${data.contraintesAcces} ${data.stationnement}`,
        },
      },
      {
        "@type": "Question",
        name: `Quels volumes sont fréquents à ${data.nom} ?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: data.volumesIndicatifs,
        },
      },
    ],
  };

  return (
    <main className="mx-auto max-w-4xl px-6 py-12 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="space-y-3">
        <p className="text-sm font-medium text-neutral-500">
          Département {data.departement} • {data.codesPostaux.join(", ")}
        </p>
        <h1 className="text-3xl font-bold">
          Déménagement à {data.nom} — MOVINDEM
        </h1>
        <p className="text-neutral-700">
          Départs et interventions organisés depuis Paris et Puteaux / La Défense
          (92800) vers toute l&apos;Île-de-France et la France.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold mb-1">Accès &amp; contraintes</h2>
          <p className="text-sm text-neutral-700">{data.contraintesAcces}</p>
        </div>
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold mb-1">Stationnement</h2>
          <p className="text-sm text-neutral-700">{data.stationnement}</p>
        </div>
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold mb-1">Volumes indicatifs</h2>
          <p className="text-sm text-neutral-700">{data.volumesIndicatifs}</p>
        </div>
      </section>

      <section className="rounded-lg bg-neutral-100 p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Estimation rapide en visio</h2>
          <p className="text-sm text-neutral-700">
            Contact : contactmovindem.fr@gmail.com
          </p>
        </div>
        <Link
          href="/demenagement-paris-ile-de-de-france"
          className="rounded-md bg-black px-5 py-3 text-sm font-medium text-white"
        >
          Demander un devis
        </Link>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Zones voisines couvertes</h2>
        <div className="flex flex-wrap gap-2">
          {data.voisins.map((slug) => {
            const voisin = VILLES_IDF.find((v) => v.slug === slug);
            if (!voisin) return null;
            return (
              <Link
                key={slug}
                href={`/demenagement-${voisin.slug}`}
                className="rounded border px-3 py-1.5 text-sm hover:bg-neutral-50"
              >
                {voisin.nom}
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}