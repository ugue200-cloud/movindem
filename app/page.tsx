import Link from "next/link";
import { BandeauBas } from "../components/BandeauBas";
import { BoutonTelephone } from "../components/BoutonTelephone";
import { EnTete } from "../components/EnTete";
import { Experts } from "../components/Experts";
import { FormulaireDevis } from "../components/FormulaireDevis";
import { JsonLd } from "../components/JsonLd";
import { SeoQuickLinks } from "../components/SeoQuickLinks";

const SERVICES = [
  { label: "Emballage et déballage", d: "M3 8l9-5 9 5v8l-9 5-9-5V8zm0 0l9 5 9-5M12 13v8M7.5 5.5l9 5" },
  { label: "Montage et démontage des meubles", d: "M14.5 5.5a4 4 0 0 0-5 5L3 17l4 4 6.5-6.5a4 4 0 0 0 5-5L16 12l-4-4 2.5-2.5z" },
  { label: "Matériel d'emballage", d: "M4 7h16v13H4zM4 7l2-4h12l2 4M10 7v5h4V7" },
  { label: "Autorisation de stationnement", d: "M5 3h14v18H5zM10 17V7h3a3 3 0 0 1 0 6h-3" },
  { label: "Transport de pianos", d: "M3 5h18v14H3zM9 5v8M15 5v8M7.5 13h3M13.5 13h3M9 13v6M15 13v6" },
];

const ETAPES = [
  { titre: "On regarde ensemble, en visio", texte: "Un conseiller fait le tour de votre logement à distance et calcule le volume. Pas de visite à domicile à organiser." },
  { titre: "On s'occupe du trajet", texte: "Préparation, chargement, transport, livraison et mise en place : une seule coordination, du premier carton au dernier meuble." },
  { titre: "Vos affaires sont protégées", texte: "Couvertures, housses et assurance dédiée, du départ jusqu'à l'installation." },
];

const FORMULES = [
  {
    title: "Luxe",
    badge: "Tout inclus",
    featured: true,
    image: "/web/luxe.webp",
    alt: "Formule Luxe MOVINDEM",
    items: [
      "Livraison des cartons standards et spéciaux (penderies, verres, tableaux).",
      "Jour 1 : préparation, démontage et protection renforcée des meubles.",
      "Emballage des objets fragiles (notamment cuisine) et penderies pour le linge.",
      "Jour 2 : chargement, transport, livraison et mise en place à la nouvelle adresse.",
      "Remontage des meubles, déballage des fragiles et reprise des cartons.",
    ],
  },
  {
    title: "Standard",
    badge: null,
    featured: false,
    image: "/web/step-loading.webp",
    alt: "Formule Standard MOVINDEM",
    items: [
      "Livraison des cartons standards selon le volume estimé.",
      "Le client prépare ses cartons (y compris fragiles et effets personnels).",
      "Nos équipes démontent, protègent et chargent les meubles dans le camion.",
      "Transport, livraison et mise en place dans les pièces.",
      "Sans déballage des cartons ni remontage des gros meubles.",
    ],
  },
  {
    title: "Économique",
    badge: null,
    featured: false,
    image: "/web/hero-bg.webp",
    alt: "Formule Économique MOVINDEM",
    items: [
      "Livraison des cartons à domicile.",
      "Le client remplit ses cartons, démonte et protège lui-même ses meubles.",
      "Portage jusqu'au camion, chargement, transport et déchargement assurés.",
      "Mise en place à la nouvelle adresse.",
      "Notre équipe ne monte pas les meubles et ne déplie/déballe pas les cartons.",
    ],
  },
  {
    title: "Services supplémentaires",
    badge: "À la demande",
    featured: false,
    image: "/web/step-delivery.webp",
    alt: "Services supplémentaires MOVINDEM",
    items: [
      "Récupération des encombrants à la demande.",
      "Enlèvement des cartons vides après installation.",
      "Évacuation et gestion des déchets en filière adaptée.",
      "Nettoyage du logement, avec une entreprise partenaire.",
      "Garde d'enfants le jour du départ, avec un partenaire.",
      "Petits travaux : peinture, bricolage, plomberie.",
    ],
  },
];

const REVIEWS = [
  {
    name: "Évelyne Martin",
    text: "« Équipe sérieuse, ponctuelle et soigneuse. Devis clair et aucune casse. »",
  },
  {
    name: "Karim Benali",
    text: "« Visio pour le volume très pratique, planning respecté du début à la fin. »",
  },
  {
    name: "Sophie Laurent",
    text: "« Déménagement de piano parfaitement maîtrisé, matériel adapté. »",
  },
  {
    name: "Thomas Lefèvre",
    text: "« Formule Luxe très confortable, tout était prêt pour notre installation. »",
  },
  {
    name: "Nadia Cherif",
    text: "« Transfert de nos bureaux organisé sans coupure d'activité. »",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://movindem.fr/" }] }} />
      <EnTete />

      <section className="relative isolate overflow-hidden bg-[#0A1F4D] text-white">
        <picture>
          <source media="(max-width: 767px)" srcSet="/web/ouverture-telephone.webp" />
          <img src="/web/ouverture.webp" alt="Deux déménageurs MOVINDEM chargent un piano à queue dans un camion" fetchPriority="high" className="ouverture absolute inset-x-0 top-0 -z-10 h-72 w-full object-cover object-[30%_40%] md:h-full" />
        </picture>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-[#0A1F4D]/10 to-[#0A1F4D] md:h-full md:bg-gradient-to-t md:from-[#0A1F4D] md:via-[#0A1F4D]/45 md:to-transparent" />
        <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-12 pt-52 md:grid-cols-[minmax(0,1fr)_22rem] lg:grid-cols-[minmax(0,1fr)_26rem] md:items-end md:py-14">
          <div className="md:pb-4">
            <h1 className="max-w-xl text-4xl font-extrabold leading-[1.05] sm:text-5xl md:text-4xl lg:text-[3.3rem]">Votre déménagement <span className="text-[#FF8A4C]">sur-mesure</span>, partout en France</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white">Appartement, maison, bureaux ou piano : décrivez votre projet, un conseiller prépare votre devis en visio.</p>
          </div>
          <FormulaireDevis />
        </div>
      </section>

      <section id="services" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="max-w-2xl text-3xl font-extrabold text-[#0A1F4D] sm:text-4xl">Nos services de déménagement</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-5">
            {SERVICES.map((s) => (
              <li key={s.label} className="rounded-2xl bg-[#EAF0FC] p-5 last:col-span-2 lg:last:col-span-1">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-9 w-9 fill-none stroke-[#0038A8] stroke-[1.7]" strokeLinejoin="round" strokeLinecap="round"><path d={s.d} /></svg>
                <p className="mt-4 font-bold leading-snug text-[#0A1F4D]">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#FFF1E8] py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[22rem_1fr] md:items-center">
          <img src="/web/equipe.webp" alt="L'équipe MOVINDEM réunie devant les camions" loading="lazy" className="h-80 w-full rounded-3xl object-cover md:h-[30rem]" />
          <div>
            <h2 className="text-3xl font-extrabold text-[#0A1F4D] sm:text-4xl">Comment ça se passe</h2>
            <ol className="mt-8 space-y-7">
              {ETAPES.map((e, i) => (
                <li key={e.titre} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF5500] text-xl font-extrabold text-[#0A1F4D]">{i + 1}</span>
                  <div><h3 className="text-xl font-extrabold text-[#0A1F4D]">{e.titre}</h3><p className="mt-1 max-w-lg leading-relaxed text-slate-700">{e.texte}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="formules" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-extrabold text-[#0A1F4D] sm:text-4xl">Choisissez ce que vous nous confiez</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {FORMULES.map((f) => (
              <article key={f.title} className={`group overflow-hidden rounded-3xl ${f.featured ? "bg-[#0038A8] text-white" : "border border-slate-200 bg-white"}`}>
                <div className="h-56 overflow-hidden"><img src={f.image} alt={f.alt} loading="lazy" className="zoom h-full w-full object-cover object-[50%_18%]" /></div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className={`text-2xl font-extrabold ${f.featured ? "" : "text-[#0A1F4D]"}`}>{f.title}</h3>
                    {f.badge && <span className="rounded-full bg-[#FF5500] px-3 py-1 text-sm font-bold text-[#0A1F4D]">{f.badge}</span>}
                  </div>
                  <ul className={`mt-4 list-disc space-y-2 pl-5 leading-relaxed ${f.featured ? "text-white marker:text-[#FF8A4C]" : "text-slate-700 marker:text-[#FF5500]"}`}>{f.items.map((i) => <li key={i}>{i}</li>)}</ul>
                  {f.title === "Services supplémentaires" && <Link href="/services-en-plus" className="mt-4 inline-block py-2 font-bold text-[#0038A8] underline underline-offset-4">Voir les services en plus</Link>}
                </div>
              </article>
            ))}
          </div>
          <Link href="/services/emballage" className="mt-6 inline-block py-2 font-bold text-[#0038A8] underline underline-offset-4">Comparer les formules point par point</Link>
        </div>
      </section>

      <section id="specialites" className="scroll-mt-20 bg-[#EAF0FC] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-extrabold text-[#0A1F4D] sm:text-4xl">Pianos et bureaux, nos spécialités</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              { href: "/pianos", img: "/web/piano-accueil.webp", alt: "Transport de piano MOVINDEM", t: "Déménagement de piano", d: "Pianos droits et à queue, avec protection intégrale." },
              { href: "/services/transfert-administratif", img: "/web/transfert-administratif.webp", alt: "Transfert de bureaux MOVINDEM", t: "Transfert de bureaux", d: "Bureaux, archives et postes informatiques, avec un planning dédié." },
            ].map((c) => (
              <Link key={c.href} href={c.href} className="group block overflow-hidden rounded-3xl bg-white">
                <div className="aspect-[2/1] overflow-hidden"><img src={c.img} alt={c.alt} loading="lazy" className="zoom h-full w-full object-cover" /></div>
                <div className="p-6"><h3 className="text-2xl font-extrabold text-[#0A1F4D] group-hover:text-[#0038A8]">{c.t}</h3><p className="mt-1 text-slate-700">{c.d}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Experts />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-extrabold text-[#0A1F4D]">Avis clients</h2>
          <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((r) => (
              <figure key={r.name}>
                <p role="img" aria-label="5 étoiles sur 5" className="text-xl tracking-wider text-[#FF5500]">★★★★★</p>
                <blockquote className="mt-1 text-lg leading-snug text-slate-800">{r.text}</blockquote>
                <figcaption className="mt-2 text-sm font-bold text-[#0038A8]">{r.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FF5500] py-14 text-[#0A1F4D]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-4">
          <div>
            <h2 className="max-w-lg text-3xl font-extrabold sm:text-4xl">Réservez dès maintenant votre déménagement</h2>
            <p className="mt-3 font-semibold">Paiement en ligne ou par carte. contactmovindem.fr@gmail.com</p>
            <a href="#devis" className="mt-6 inline-block rounded-xl bg-[#0A1F4D] px-6 py-3.5 text-lg font-extrabold text-white hover:bg-[#0038A8]">Demander mon devis gratuit</a>
          </div>
          <ul className="space-y-3">
            {["Service commercial", "Équipes et planning", "Sinistres et assurance"].map((a) => (
              <li key={a} className="flex items-center gap-3 text-lg font-extrabold"><BoutonTelephone libelle={`Téléphone, ${a.toLowerCase()}`} className="bg-[#0A1F4D] text-white hover:bg-[#0038A8]" />{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <SeoQuickLinks />
      <BandeauBas note="Portraits des experts : visuels d'illustration, prénoms d'usage." />
    </main>
  );
}
