import Link from "next/link";
import { BandeauBas } from "../../components/BandeauBas";
import { EnTete } from "../../components/EnTete";
import { FormulairePiano } from "../../components/FormulairePiano";
import { JsonLd } from "../../components/JsonLd";
import { SITE_URL } from "../../lib/seo-data";

const PIANO_CATEGORIES = [
  { name: "Piano droit compact", specs: "100–180 kg · H 100–115 · L 140–150 · P 50–60 cm", examples: "Yamaha B1, Kawai K-15" },
  { name: "Piano droit standard", specs: "180–250 kg · H 115–130 · L 145–155 · P 55–65 cm", examples: "Yamaha U1, Kawai K-300" },
  { name: "Piano droit haut de gamme", specs: "230–300 kg · H 125–135 · L 145–160 · P 60–70 cm", examples: "Yamaha U3, Kawai K-500" },
  { name: "Piano à queue quart-de-queue", specs: "180–300 kg · Long. 145–180 · Larg. 145–155 cm", examples: "Yamaha GB1K, Steinway S" },
  { name: "Piano à queue demi-queue", specs: "280–400 kg · Long. 180–220 · Larg. 150–160 cm", examples: "Yamaha C3X, Kawai GX-2" },
  { name: "Piano à queue de concert", specs: "400–600 kg · Long. 220–280 · Larg. 155–165 cm", examples: "Steinway D, Bösendorfer" },
];

const ACCESS_METHODS = [
  "Par escalier",
  "Par ascenseur",
  "Par monte-meuble",
  "Manutention mécanique",
  "Par fenêtre ou balcon",
];

const EQUIPMENT = [
  "Sangles de portage et de levage",
  "Chariots spécialisés piano",
  "Plateaux roulants",
  "Couvertures capitonnées",
  "Housses de protection",
  "Patins et protections de sols",
  "Rampes de franchissement",
  "Monte-meuble",
  "Équipements de levage électriques",
];

const PROCESS_STEPS = [
  { title: "Identification du piano", detail: "Type, marque, dimensions" },
  { title: "Étude des accès", detail: "Escaliers, ascenseur, monte-meuble" },
  { title: "Préparation et protection", detail: "Housses, sangles" },
  { title: "Manutention spécialisée", detail: "Équipe dédiée" },
  { title: "Transport sécurisé", detail: "Partout en France" },
  { title: "Installation à destination", detail: "Mise en place contrôlée" },
];

const COMMITMENTS = [
  "Équipe experte et qualifiée",
  "Matériel professionnel",
  "Protection optimale de votre piano",
  "Transport sécurisé, partout en France",
  "Devis gratuit et sans engagement",
];

const titre = "text-3xl font-extrabold text-[#0A1F4D] sm:text-4xl";

export default function PianosPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: "Déménagement de piano", item: `${SITE_URL}/pianos` }] },
          { "@type": "Service", name: "Déménagement de piano", serviceType: "Transport de piano", provider: { "@id": `${SITE_URL}/#organization` }, areaServed: "France", url: `${SITE_URL}/pianos` },
        ],
      }} />
      <EnTete />

      <section className="relative isolate overflow-hidden bg-[#0A1F4D] text-white">
        <picture>
          <source media="(max-width: 767px)" srcSet="/web/piano-perron-mobile.webp" />
          <img src="/web/piano-perron.webp" alt="Deux déménageurs MOVINDEM portent un piano droit sur les marches d'un immeuble" fetchPriority="high" className="ouverture absolute inset-x-0 top-0 -z-10 h-72 w-full object-cover object-[40%_60%] md:h-full md:w-[68%] md:object-[50%_40%]" />
        </picture>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-[#0A1F4D]/10 to-[#0A1F4D] md:h-full md:w-[68%] md:bg-gradient-to-t md:from-[#0A1F4D] md:via-[#0A1F4D]/35 md:to-transparent" />
        <div aria-hidden="true" className="absolute inset-y-0 left-[48%] -z-10 hidden w-[20.2%] bg-gradient-to-r from-transparent to-[#0A1F4D] md:block" />
        <div className="absolute inset-x-0 top-0 mx-auto max-w-6xl px-4 pt-4">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-bold text-[#0A1F4D] shadow-lg transition hover:bg-[#EAF0FC]"><span aria-hidden="true">←</span> Accueil</Link>
        </div>
        <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-12 pt-52 md:grid-cols-[minmax(0,1fr)_22rem] lg:grid-cols-[minmax(0,1fr)_26rem] md:min-h-[40rem] md:items-end md:py-14">
          <div className="md:pb-4">
            <nav aria-label="Fil d'Ariane" className="text-sm"><Link href="/" className="underline-offset-2 hover:underline">Accueil</Link> › Pianos</nav>
            <h1 className="mt-3 max-w-xl text-4xl font-extrabold leading-[1.05] sm:text-5xl md:text-4xl lg:text-[3.3rem]">Déménagement et transport de <span className="text-[#FF8A4C]">pianos</span></h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed">Droit ou à queue, au rez-de-chaussée ou au sixième étage : une équipe et un matériel adaptés à votre instrument.</p>
          </div>
          <FormulairePiano pianos={PIANO_CATEGORIES.map((p) => p.name)} methodes={ACCESS_METHODS} />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={titre}>Quel est votre piano ?</h2>
          <p className="mt-3 max-w-2xl leading-relaxed">Le poids et la taille décident du nombre de porteurs et du matériel. Voici des repères par catégorie.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PIANO_CATEGORIES.map((p) => {
              const [poids, ...dims] = p.specs.split(" · ");
              return (
                <article key={p.name} className="rounded-2xl bg-[#EAF0FC] p-6">
                  <h3 className="text-xl font-extrabold text-[#0A1F4D]">{p.name}</h3>
                  <p className="mt-3 text-3xl font-extrabold text-[#0038A8]">{poids}</p>
                  <p className="mt-2 text-slate-700">{dims.join(", ")}</p>
                  <p className="mt-3 text-sm text-slate-700">Exemples : {p.examples}</p>
                </article>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-slate-600">H : hauteur, L ou Larg. : largeur, P : profondeur, Long. : longueur.</p>
        </div>
      </section>

      <section className="bg-[#FFF1E8] py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:items-center">
          <img src="/web/piano.webp" alt="Piano à queue protégé, monté sur une rampe par trois déménageurs MOVINDEM" loading="lazy" className="aspect-[3/2] w-full rounded-3xl object-cover" />
          <div>
            <h2 className={titre}>Par où passera-t-il ?</h2>
            <ul className="mt-5 flex flex-wrap gap-2">{ACCESS_METHODS.map((m) => <li key={m} className="rounded-full bg-white px-4 py-2 font-bold text-[#0A1F4D]">{m}</li>)}</ul>
            <h3 className="mt-8 text-xl font-extrabold text-[#0A1F4D]">Le matériel utilisé</h3>
            <ul className="mt-3 grid list-disc gap-x-8 gap-y-2 pl-5 marker:text-[#FF5500] sm:grid-cols-2">{EQUIPMENT.map((e) => <li key={e}>{e}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={titre}>Du salon de départ au salon d&apos;arrivée</h2>
          <ol className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4">
                <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF5500] text-xl font-extrabold text-[#0A1F4D]">{i + 1}</span>
                <div><h3 className="text-lg font-extrabold text-[#0A1F4D]">{s.title}</h3><p className="mt-1 text-slate-700">{s.detail}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#0A1F4D] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold">À préparer pour votre devis</h2>
            <dl className="mt-6 space-y-4">
              {[["Le piano", "type, format, marque, modèle et nombre"], ["Le départ", "adresse, étage, ascenseur, escaliers et accès"], ["L'arrivée", "adresse, étage, ascenseur et accès"], ["Le passage", "escalier, ascenseur ou monte-meuble"], ["En plus", "date, autres meubles et photos"]].map(([a, b]) => (
                <div key={a} className="grid grid-cols-[6.5rem_1fr] gap-3"><dt className="font-extrabold text-[#FF8A4C]">{a}</dt><dd>{b}</dd></div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold">Nos engagements</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 marker:text-[#FF8A4C]">{COMMITMENTS.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold text-[#0A1F4D]">Faut-il accorder le piano après ?</h2>
            <p className="mt-2 leading-relaxed">C&apos;est parfois nécessaire : un changement de température ou d&apos;humidité peut modifier l&apos;accord. Laissez d&apos;abord l&apos;instrument s&apos;habituer à la pièce.</p>
          </div>
          <a href="#devis-piano" className="rounded-xl bg-[#FF5500] px-6 py-3.5 text-lg font-extrabold text-[#0A1F4D] hover:bg-[#FF7A33]">Demander mon devis piano</a>
        </div>
      </section>
      <BandeauBas />
    </main>
  );
}
