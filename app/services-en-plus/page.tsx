import type { Metadata } from "next";
import Link from "next/link";
import { BandeauBas } from "../../components/BandeauBas";
import { EnTete } from "../../components/EnTete";
import { JsonLd } from "../../components/JsonLd";
import { SITE_URL } from "../../lib/seo-data";

export const metadata: Metadata = {
  title: "Débarras, nettoyage et petits travaux",
  description: "Débarras, nettoyage, garde d'enfants, serrurerie, peinture, bricolage : les services à ajouter à votre déménagement avec MOVINDEM, sur demande.",
  alternates: { canonical: "/services-en-plus" },
};

// Le débarras est fait par Movindem ; nettoyage et garde d'enfants par des partenaires (propriétaire, 30/12/2026).
// Garde à domicile avant 3 ans : agrément obligatoire, https://entreprendre.service-public.gouv.fr/vosdroits/F23633
const SERVICES: { id: string; quand: string; nom: string; texte: string; points: string[]; prix?: string; qui: string; photo?: { src: string; alt: string; cadrage?: string } }[] = [
  {
    id: "debarras", quand: "Avant et après", nom: "Le débarras",
    texte: "Un vieux canapé qui ne suit pas, une étagère cassée, une pile de cartons vides dans l'entrée. Dites-nous ce qui doit partir, nous l'emportons.",
    points: ["Les meubles et les encombrants", "Les objets cassés", "Les cartons vides, après votre installation"],
    prix: "Le prix dépend de la ville. Il comprend les heures de travail de l'équipe, le trajet et le tarif de la déchetterie. Prévenez-nous au moins 72 heures avant, pour que nous organisions le passage selon les horaires d'ouverture.",
    qui: "Réalisé et facturé par MOVINDEM, avec dépôt en filière adaptée.",
    photo: { src: "/images/services/debarras-vieux-meubles.webp", alt: "De vieilles chaises et des meubles usés empilés, prêts à être débarrassés" },
  },
  {
    id: "garde-enfants", quand: "Pendant", nom: "La garde d'enfants",
    texte: "Des portes ouvertes, des meubles qui passent, des allers-retours toute la journée. Vos enfants seront mieux avec quelqu'un qui s'occupe d'eux.",
    points: ["Le jour du déménagement", "Avec un professionnel de la garde d'enfants", "Avant 3 ans, à domicile : seulement avec un organisme agréé par l'État"],
    qui: "Réalisé par un partenaire, qui vous remet son propre devis.",
    photo: { src: "/images/services/garde-enfant-jeu.webp", alt: "Une petite fille joue à la poupée sur un tapis, dans un salon calme" },
  },
  {
    id: "nettoyage", quand: "Après", nom: "Le nettoyage",
    texte: "Le camion est parti, il reste la poussière derrière les meubles et l'état des lieux à passer. Une entreprise de nettoyage prend le relais.",
    points: ["Le logement que vous quittez, avant de rendre les clés", "Le nouveau logement, avant d'installer vos meubles"],
    qui: "Réalisé par une entreprise partenaire, qui vous remet son propre devis.",
  },
];
// Liste validée par le propriétaire, qui a des partenaires pour tous ces métiers (30/12/2026).
const TRAVAUX: [string, string[]][] = [
  ["À régler vite", ["Serrure à changer ou porte bloquée", "Fuite d'eau ou évacuation bouchée", "Panne d'électricité", "Vitre cassée"]],
  ["Avant de rendre les clés", ["Trous à reboucher", "Coup de peinture", "Petites réparations"]],
  ["Pour bien s'installer", ["Meubles à monter", "Étagères, tringles et luminaires à poser", "Lave-linge et lave-vaisselle à brancher"]],
];
const ETAPES = [
  ["Vous demandez votre devis", "Comme pour tout déménagement, avec le formulaire habituel."],
  ["Vous en parlez en visio", "Dites au conseiller quel service vous intéresse, pour quel jour et dans quelle ville."],
  ["Vous décidez", "Vous connaissez le prix avant de dire oui. Vous pouvez prendre un service, plusieurs, ou aucun."],
];

export default function ServicesEnPlus() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: "Services en plus", item: `${SITE_URL}/services-en-plus` }],
      }} />
      <EnTete />

      <section className="bg-[#EAF0FC]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center md:py-14 lg:gap-12">
          <div>
            <nav aria-label="Fil d'Ariane" className="text-sm"><Link href="/" className="inline-block py-1 underline underline-offset-2">Accueil</Link> › <span aria-current="page">Services en plus</span></nav>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] text-[#0A1F4D] lg:text-[3.2rem]">On s&apos;occupe aussi du reste</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed">Débarras, garde d&apos;enfants, nettoyage, petits travaux : ajoutez ce dont vous avez besoin à votre déménagement. Chaque service est sur demande, selon votre ville et la date.</p>
            <ul className="mt-6 flex flex-wrap gap-2">{SERVICES.map((s) => <li key={s.id}><a href={`#${s.id}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 font-bold text-[#0A1F4D] transition hover:bg-[#FF5500]">{s.nom}</a></li>)}<li><a href="#petits-travaux" className="inline-flex min-h-11 items-center rounded-full bg-white px-4 font-bold text-[#0A1F4D] transition hover:bg-[#FF5500]">Les petits travaux</a></li></ul>
          </div>
          <img src="/images/trajets/equipe-cartons-movindem-1140.webp" srcSet="/images/trajets/equipe-cartons-movindem-720.webp 720w, /images/trajets/equipe-cartons-movindem-1140.webp 1140w" sizes="(max-width: 767px) 100vw, 600px" alt="Deux déménageurs portent des cartons MOVINDEM dans un logement lumineux" fetchPriority="high" className="ouverture w-full rounded-3xl" />
        </div>
      </section>

      <div className="mx-auto max-w-6xl divide-y divide-slate-200 px-4">
        {SERVICES.map((s) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-16 gap-7 py-12 sm:py-16 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-center md:gap-12">
            <div>
              <p className="inline-block rounded-full bg-[#FF5500] px-3 py-1 text-sm font-bold text-[#0A1F4D]">{s.quand}</p>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0A1F4D] sm:text-4xl">{s.nom}</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed">{s.texte}</p>
              <ul className="mt-4 max-w-xl list-disc space-y-2 pl-5 text-lg marker:text-[#FF5500]">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {s.prix && <p className="mt-5 max-w-xl border-l-4 border-[#FF5500] pl-4 text-lg leading-relaxed">{s.prix}</p>}
              <p className="mt-5 max-w-xl font-bold text-[#0038A8]">{s.qui}</p>
            </div>
            {s.photo
              ? <img src={s.photo.src} alt={s.photo.alt} loading="lazy" className={`aspect-[4/3] w-full rounded-3xl object-cover ${s.photo.cadrage ?? ""}`} />
              : <div className="grid grid-cols-[1.5fr_1fr] gap-3">
                  <img src="/images/services/nettoyage-equipe.webp" alt="Une équipe de nettoyage lave le sol et les vitres d'une cuisine" width={800} height={1000} loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover" />
                  <div className="relative"><img src="/images/services/nettoyage-produit.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full rounded-3xl object-cover" /></div>
                </div>}
          </section>
        ))}
      </div>

      <section id="petits-travaux" className="scroll-mt-16 bg-[#FFF1E8] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-7 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-center md:gap-12">
            <div>
              <h2 className="text-3xl font-extrabold text-[#0A1F4D] sm:text-4xl">Les petits travaux</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed">Une serrure à changer le jour de l&apos;arrivée, un mur à repeindre avant l&apos;état des lieux. Nous vous mettons en relation avec un professionnel, selon votre ville et ses disponibilités.</p>
            </div>
            <div className="grid grid-cols-[1.5fr_1fr] gap-3">
              <img src="/images/services/bricolage-outils.webp" alt="Des outils de bricolage et des pots posés sur un établi" loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover" />
              <div className="relative"><img src="/images/services/peinture-rouleau.webp" alt="Une main peint un mur clair au rouleau" loading="lazy" className="absolute inset-0 h-full w-full rounded-3xl object-cover" /></div>
            </div>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {TRAVAUX.map(([t, l]) => (
              <div key={t} className="border-t-4 border-[#0038A8] pt-5">
                <h3 className="text-2xl font-extrabold text-[#0A1F4D]">{t}</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-lg marker:text-[#FF5500]">{l.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl font-bold text-[#0038A8]">Réalisés par un professionnel partenaire, qui vous remet son propre devis.</p>
        </div>
      </section>

      <section className="bg-[#0A1F4D] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Comment ajouter un service ?</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {ETAPES.map(([t, d], i) => (
              <li key={t} className="border-t-4 border-[#FF5500] pt-5">
                <h3 className="text-2xl font-extrabold">{i + 1}. {t}</h3>
                <p className="mt-3 text-lg leading-relaxed text-white/90">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-3xl text-lg leading-relaxed">Pour le nettoyage, la garde d&apos;enfants et les petits travaux, vous payez directement le partenaire. MOVINDEM ne vous facture rien pour la mise en relation.</p>
          <p className="mt-4 text-lg">À lire aussi : <Link href="/conseils/trier-avant-de-demenager" className="font-bold underline underline-offset-4">trier avant de partir</Link>, <Link href="/conseils/demenager-avec-enfants" className="font-bold underline underline-offset-4">déménager avec des enfants</Link> et <Link href="/conseils/preavis-et-etat-des-lieux" className="font-bold underline underline-offset-4">réussir l&apos;état des lieux</Link>.</p>
        </div>
      </section>

      <section className="bg-[#FF5500] py-12 text-[#0A1F4D]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4">
          <h2 className="max-w-xl text-3xl font-extrabold">Un devis, et les services qu&apos;il vous faut</h2>
          <Link href="/#devis" className="rounded-xl bg-[#0A1F4D] px-6 py-3.5 text-lg font-extrabold text-white hover:bg-[#0038A8]">Demander mon devis gratuit</Link>
        </div>
      </section>
      <BandeauBas />
    </main>
  );
}
