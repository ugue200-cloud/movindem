import type { Metadata } from "next";
import Link from "next/link";
import { BandeauBas } from "../../components/BandeauBas";
import { EnTete } from "../../components/EnTete";
import { JsonLd } from "../../components/JsonLd";
import { EMAIL } from "../../lib/editeur";
import { SITE_URL } from "../../lib/seo-data";

export const metadata: Metadata = {
  title: "Questions fréquentes sur votre déménagement",
  description: "Devis, volume, cartons, stationnement, paiement, dégâts : les réponses de MOVINDEM avant de réserver votre déménagement.",
  alternates: { canonical: "/questions-frequentes" },
};

type Question = { q: string; r: string; lien?: [string, string] };
// Réponses tirées du site, des mentions légales et des conditions du devis. Ne rien ajouter sans l'accord du propriétaire.
const GROUPES: { id: string; titre: string; questions: Question[] }[] = [
  { id: "devis", titre: "Le devis et le prix", questions: [
    { q: "Le devis est-il gratuit ?", r: "Oui. Demander un devis est gratuit et ne vous engage pas. Le contrat existe seulement quand vous avez signé le devis.", lien: ["Demander mon devis", "/#devis"] },
    { q: "Comment calculez-vous le volume ?", r: "En visio. Vous montrez les pièces avec votre téléphone, sans oublier la cave, le balcon et le garage. Le conseiller en déduit le volume. Vous pouvez aussi faire une première estimation vous-même.", lien: ["Calculer mon volume", "/calculateur-volume"] },
    { q: "De quoi dépend le prix ?", r: "Surtout du volume, de la distance, des étages, de l'accès au camion, de la date et de la formule choisie.", lien: ["Comprendre le prix d'un déménagement", "/conseils/prix-demenagement"] },
    { q: "Quand faut-il payer ?", r: "En trois fois : 40 % à la signature du devis, 50 % à la fin du chargement et 10 % à la fin de la livraison." },
  ] },
  { id: "preparation", titre: "Les cartons et la préparation", questions: [
    { q: "Qui fait les cartons ?", r: "Cela dépend de la formule. En Luxe, nos équipes emballent les objets fragiles. En Standard et en Économique, vous préparez vos cartons. Les cartons sont livrés chez vous dans les trois formules.", lien: ["Comparer les trois formules", "/services/emballage"] },
    { q: "Démontez-vous les meubles ?", r: "Oui, avec les formules Luxe et Standard. Avec la formule Économique, vous les démontez et les protégez vous-même. Le remontage est compris dans la formule Luxe." },
    { q: "Qu'est-ce qui ne part pas dans le camion ?", r: "Les produits inflammables, les bouteilles de gaz et les objets de valeur. Gardez aussi avec vous vos papiers, vos clés et vos médicaments." },
    { q: "Transportez-vous les pianos ?", r: "Oui, les pianos droits et à queue. L'équipe et le matériel sont choisis selon l'instrument et le passage.", lien: ["Voir le transport de piano", "/pianos"] },
  ] },
  { id: "jour-j", titre: "Le jour du départ", questions: [
    { q: "Faut-il réserver une place pour le camion ?", r: "Souvent, oui, surtout en ville. Les délais et les tarifs changent d'une mairie à l'autre, alors parlez-en dès le devis. Nos pages par ville donnent les règles que nous avons vérifiées.", lien: ["Trouver ma ville", "/demenagement"] },
    { q: "Qui viendra chez moi ?", r: "Une équipe de déménagement choisie par MOVINDEM. Nous pouvons confier tout ou partie du travail à un déménageur partenaire. Dans tous les cas, MOVINDEM reste votre interlocuteur.", lien: ["Qui sommes-nous ?", "/qui-sommes-nous"] },
  ] },
  { id: "probleme", titre: "Si quelque chose ne va pas", questions: [
    { q: "Que faire si un meuble est abîmé ?", r: "Écrivez le dégât sur le bon de livraison, avec précision, et prenez des photos. Un particulier a aussi 10 jours calendaires après la réception pour envoyer une réclamation motivée par lettre recommandée (article L224-63 du Code de la consommation)." },
    { q: "Mes affaires sont-elles assurées ?", r: "L'assurance, la valeur déclarée de vos biens et le montant maximum des indemnités sont écrits sur votre devis. Lisez-les avant de signer, et posez-nous vos questions." },
    { q: "Puis-je annuler ou changer la date ?", r: "Les conditions d'annulation et de report sont écrites sur votre devis. Le délai de rétractation de 14 jours ne s'applique pas à un déménagement prévu à une date précise. Prévenez-nous le plus tôt possible." },
  ] },
];

export default function QuestionsFrequentes() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: "Questions fréquentes", item: `${SITE_URL}/questions-frequentes` }] },
          { "@type": "FAQPage", mainEntity: GROUPES.flatMap((g) => g.questions).map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.r } })) },
        ],
      }} />
      <EnTete />

      <section className="bg-[#FFF1E8]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center md:py-14 lg:gap-12">
          <div>
            <nav aria-label="Fil d'Ariane" className="text-sm"><Link href="/" className="inline-block py-1 underline underline-offset-2">Accueil</Link> › <span aria-current="page">Questions fréquentes</span></nav>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] text-[#0A1F4D] lg:text-[3.2rem]">Vos questions avant de déménager</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed">Touchez une question pour lire la réponse.</p>
            <ul className="mt-6 flex flex-wrap gap-2">{GROUPES.map((g) => <li key={g.id}><a href={`#${g.id}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 font-bold text-[#0A1F4D] transition hover:bg-[#FF5500]">{g.titre}</a></li>)}</ul>
          </div>
          <img src="/images/trajets/pause-cartons-movindem-720.webp" alt="Un couple souriant fait une pause et regarde un téléphone, entouré de cartons MOVINDEM" fetchPriority="high" className="ouverture aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
      </section>

      {GROUPES.map((g) => (
        <section key={g.id} id={g.id} className="scroll-mt-16 border-b border-slate-200 py-10 sm:py-14">
          <div className="mx-auto grid max-w-6xl gap-5 px-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
            <h2 className="text-2xl font-extrabold text-[#0A1F4D] sm:text-3xl">{g.titre}</h2>
            <div className="divide-y divide-slate-200">
              {g.questions.map((x) => (
                <details key={x.q} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-bold text-[#0038A8] [&::-webkit-details-marker]:hidden">{x.q}<span aria-hidden="true" className="text-2xl leading-none text-[#FF5500] transition group-open:rotate-45">+</span></summary>
                  <div className="max-w-2xl pb-5 text-lg leading-relaxed">
                    <p>{x.r}</p>
                    {x.lien && <Link href={x.lien[1]} prefetch={false} className="mt-2 inline-block py-1.5 font-bold text-[#0038A8] underline underline-offset-4">{x.lien[0]}</Link>}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-[#FF5500] py-12 text-[#0A1F4D]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4">
          <h2 className="max-w-xl text-3xl font-extrabold">Une autre question ?</h2>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Question sur un déménagement")}`} className="rounded-xl border-2 border-[#0A1F4D] px-6 py-3.5 text-lg font-extrabold hover:bg-[#0A1F4D] hover:text-white">Nous écrire</a>
            <Link href="/#devis" className="rounded-xl bg-[#0A1F4D] px-6 py-3.5 text-lg font-extrabold text-white hover:bg-[#0038A8]">Demander mon devis gratuit</Link>
          </div>
        </div>
      </section>
      <BandeauBas />
    </main>
  );
}
