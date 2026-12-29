import type { Metadata } from "next";
import Link from "next/link";
import { BandeauBas } from "../../components/BandeauBas";
import { EnTete } from "../../components/EnTete";
import { CONSEILS } from "../../lib/conseils";
import { PAGES_CONSEILS } from "../../lib/pages-conseils";

const CARTES = [...CONSEILS, ...Object.values(PAGES_CONSEILS).map((p) => ({ href: p.href, titre: p.titre, resume: p.resume, image: `/images/conseils/${p.photo.nom}-720.webp`, alt: p.photo.alt }))];

export const metadata: Metadata = {
  title: "Conseils pour préparer son déménagement",
  description: "Nos conseils pour préparer un déménagement : prix moyens, nombre de cartons, liste des démarches et calcul du volume en m³.",
  alternates: { canonical: "/conseils" },
};

export default function ConseilsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <EnTete />
      <section className="bg-[#0038A8] py-10 text-white sm:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Fil d'Ariane" className="text-sm"><Link href="/" className="underline-offset-2 hover:underline">Accueil</Link> › Conseils</nav>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Préparer son déménagement</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">Des réponses simples aux questions que l&apos;on se pose avant de partir.</p>
        </div>
      </section>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-2">
        {CARTES.map((c) => (
          <Link key={c.href} href={c.href} className="group block overflow-hidden rounded-3xl bg-[#EAF0FC]">
            <div className="aspect-[16/9] overflow-hidden"><img src={c.image} alt={c.alt} loading="lazy" className="zoom h-full w-full object-cover" /></div>
            <div className="p-6"><h2 className="text-2xl font-extrabold text-[#0A1F4D] group-hover:text-[#0038A8]">{c.titre}</h2><p className="mt-2 text-slate-700">{c.resume}</p></div>
          </Link>
        ))}
        <Link href="/calculateur-volume" className="flex flex-col items-start justify-center gap-4 rounded-3xl bg-[#FFF1E8] p-6">
          <span><strong className="block text-2xl font-extrabold text-[#0A1F4D]">Calculer son volume en m³</strong><span className="mt-1 block text-slate-700">Choisissez vos meubles en images, le total s&apos;affiche tout seul.</span></span>
          <span className="font-bold text-[#0038A8] underline underline-offset-4">Ouvrir le calculateur</span>
        </Link>
      </div>
      <BandeauBas />
    </main>
  );
}
