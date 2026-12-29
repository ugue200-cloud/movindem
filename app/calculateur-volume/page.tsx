import type { Metadata } from "next";
import Link from "next/link";
import { BandeauBas } from "../../components/BandeauBas";
import { CalculateurVolume } from "../../components/CalculateurVolume";
import { EnTete } from "../../components/EnTete";
import { JsonLd } from "../../components/JsonLd";
import { PIECES } from "../../lib/meubles";
import { SITE_URL } from "../../lib/seo-data";

export const metadata: Metadata = {
  title: "Calculateur de volume de déménagement en m³ gratuit",
  description: "Calculez le volume de votre déménagement en m³ : ajoutez vos meubles et vos cartons en images, puis demandez votre devis gratuit avec le total.",
  alternates: { canonical: "/calculateur-volume" },
};

const QUESTIONS = [
  ["Comment calculer le volume d'un meuble ?", "Multipliez sa longueur, sa largeur et sa hauteur en mètres. Une armoire de 1,20 m sur 0,60 m et 2 m de haut fait 1,44 m³."],
  ["Combien de mètres cubes pour un appartement ?", "Cela dépend surtout de ce que vous possédez. À titre indicatif, comptez 12 à 18 m³ pour un studio et 25 à 40 m³ pour un deux ou trois pièces."],
  ["Faut-il compter les meubles démontés ?", "Oui. Un meuble démonté prend moins de place, mais gardez son volume entier dans le calcul. Le conseiller l'ajustera avec vous."],
  ["Ce volume est-il définitif ?", "Non, c'est une estimation à partir de tailles moyennes. Un conseiller la vérifie avec vous en visio avant d'établir le devis."],
];

export default function CalculateurPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: "Calculateur de volume", item: `${SITE_URL}/calculateur-volume` }] },
          { "@type": "WebApplication", name: "Calculateur de volume de déménagement", url: `${SITE_URL}/calculateur-volume`, applicationCategory: "UtilitiesApplication", operatingSystem: "Tous", inLanguage: "fr", provider: { "@id": `${SITE_URL}/#organization` }, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" } },
        ],
      }} />
      <EnTete />
      <section className="hologramme bg-[#06183F] pb-10 pt-6 text-white lg:pb-14">
        <div className="mx-auto max-w-7xl px-4">
          <nav aria-label="Fil d'Ariane" className="text-sm"><Link href="/" className="underline-offset-2 hover:underline">Accueil</Link> › Calculateur de volume</nav>
          <h1 className="mt-2 text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">Calculez le volume de votre déménagement</h1>
          <p className="mb-4 mt-2 text-lg leading-snug lg:mb-5">Touchez vos meubles : ils montent dans le camion et le volume se calcule tout seul.</p>
          <CalculateurVolume />
        </div>
      </section>
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-extrabold text-[#0A1F4D]">Quel volume pour chaque meuble ?</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">Voici les tailles moyennes utilisées par le calculateur, en mètres cubes. Un modèle plus grand ou plus petit change le résultat.</p>
          <div className="mt-8 gap-10 sm:columns-2 lg:columns-3">
            {PIECES.map((p) => (
              <div key={p.nom} className="mb-8 break-inside-avoid">
                <h3 className="text-xl font-extrabold text-[#0038A8]">{p.nom}</h3>
                <dl className="mt-2">
                  {p.meubles.map((m) => <div key={m.id} className="flex justify-between gap-4 border-b border-slate-200 py-1.5"><dt>{m.nom}</dt><dd className="whitespace-nowrap font-bold text-[#0A1F4D]">{(m.v / 100).toLocaleString("fr-FR")} m³</dd></div>)}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#FFF1E8] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-extrabold text-[#0A1F4D]">Questions sur le volume</h2>
          <div className="mt-7 grid gap-x-10 gap-y-7 md:grid-cols-2">
            {QUESTIONS.map(([q, r]) => <div key={q}><h3 className="text-lg font-extrabold text-[#0A1F4D]">{q}</h3><p className="mt-1 leading-relaxed text-slate-700">{r}</p></div>)}
          </div>
        </div>
      </section>
      <BandeauBas />
    </main>
  );
}
