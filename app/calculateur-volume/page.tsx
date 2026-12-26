import type { Metadata } from "next";
import Link from "next/link";
import { BandeauBas } from "../../components/BandeauBas";
import { CalculateurVolume } from "../../components/CalculateurVolume";
import { EnTete } from "../../components/EnTete";
import { JsonLd } from "../../components/JsonLd";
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
      <section className="bg-[#0038A8] py-10 text-white sm:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Fil d'Ariane" className="text-sm"><Link href="/" className="underline-offset-2 hover:underline">Accueil</Link> › Calculateur de volume</nav>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-5xl">Calculez le volume de votre déménagement</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">Faites le tour de votre logement et appuyez sur + pour chaque meuble. Le total en mètres cubes s&apos;affiche en bas de l&apos;écran.</p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-12"><CalculateurVolume /></div>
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
