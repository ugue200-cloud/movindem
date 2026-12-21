import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VILLES_IDF } from "../../data/villes-idf";

export const dynamic = "force-dynamic";

function findVille(slug: string) {
  return VILLES_IDF.find((v) => v.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ville: string }>;
}): Promise<Metadata> {
  const { ville } = await params;
  const data = findVille(ville);
  if (!data) {
    return {
      title: "Déménagement en Île-de-France | MOVINDEM",
      robots: { index: false, follow: false },
    };
  }

  const title = `Déménagement à ${data.nom} (${data.departement}) | Devis gratuit – MOVINDEM`;
  const description = `Déménageur à ${data.nom} (${data.codesPostaux.join(", ")}). Estimation rapide, accès et stationnement maîtrisés, devis gratuit avec MOVINDEM.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://movindem.fr/demenagement/${data.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://movindem.fr/demenagement/${data.slug}`,
      siteName: "MOVINDEM",
      locale: "fr_FR",
      type: "website",
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ ville: string }>;
}) {
  const { ville } = await params;
  const data = findVille(ville);
  if (!data) notFound();

  const voisinsData = data.voisins
    .map((slug) => findVille(slug))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  return (
    <main className="mx-auto max-w-4xl px-6 py-12 space-y-10">
      <section className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-wide text-neutral-500">
          Déménagement {data.departement} • {data.codesPostaux.join(", ")}
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Déménagement à {data.nom} ({data.departement})
        </h1>
        <p className="text-lg text-neutral-700">
          Organisez votre déménagement à {data.nom} avec un devis clair, une
          estimation rapide et une logistique adaptée à votre logement ou vos
          locaux.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
          >
            Demander un devis gratuit
          </Link>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-neutral-200 p-5 space-y-2">
          <h2 className="text-lg font-semibold">Accès et contraintes</h2>
          <p className="text-neutral-700">{data.contraintesAcces}</p>
        </div>
        <div className="rounded-xl border border-neutral-200 p-5 space-y-2">
          <h2 className="text-lg font-semibold">Stationnement</h2>
          <p className="text-neutral-700">{data.stationnement}</p>
        </div>
      </section>

      <section className="rounded-xl border border-neutral-200 p-5 space-y-2">
        <h2 className="text-lg font-semibold">Volumes indicatifs</h2>
        <p className="text-neutral-700">{data.volumesIndicatifs}</p>
      </section>

      {voisinsData.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">
            Villes voisines desservies autour de {data.nom}
          </h2>
          <div className="flex flex-wrap gap-2">
            {voisinsData.map((v) => (
              <Link
                key={v.slug}
                href={`/demenagement/${v.slug}`}
                className="rounded-full border border-neutral-300 px-4 py-1.5 text-sm hover:border-black"
              >
                Déménagement {v.nom} ({v.departement})
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}