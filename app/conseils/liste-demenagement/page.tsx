import type { Metadata } from "next";
import Link from "next/link";
import { ArticleConseil, Source, titre2 } from "../../../components/ArticleConseil";

export const metadata: Metadata = {
  title: "Liste de déménagement semaine par semaine",
  description: "Que faire avant un déménagement ? La liste des démarches dans l'ordre : préavis, devis, mairie, courrier, cartons, carte grise et réserves.",
  alternates: { canonical: "/conseils/liste-demenagement" },
};

const lien = "font-bold text-[#0038A8] underline underline-offset-4";
const ETAPES: { quand: string; taches: React.ReactNode[] }[] = [
  { quand: "3 mois avant", taches: [
    <>Vous êtes locataire ? Envoyez votre préavis. Il est de 3 mois pour un logement vide, ou d&apos;un mois en zone tendue et dans certains cas. Pour un meublé, c&apos;est un mois.</>,
    <>Commencez le tri : donnez, vendez ou jetez. Moins vous transportez, moins le déménagement coûte cher.</>,
  ] },
  { quand: "2 mois avant", taches: [
    <>Calculez votre volume avec <Link href="/calculateur-volume" className={lien}>le calculateur en images</Link>.</>,
    <>Demandez <Link href="/#devis" className={lien}>votre devis</Link> et réservez la date, surtout en été et en fin de mois.</>,
    <>Prévenez l&apos;école, la crèche et votre employeur.</>,
  ] },
  { quand: "1 mois avant", taches: [
    <>Réservez la place du camion auprès de la mairie. Certaines villes demandent trois semaines : <Link href="/demenagement" className={lien}>voyez les délais de 38 villes</Link>.</>,
    <>Déclarez votre changement d&apos;adresse en ligne sur service-public.gouv.fr. C&apos;est possible dès 3 mois avant.</>,
    <>Prévenez l&apos;électricité, le gaz, l&apos;eau, internet et l&apos;assurance du logement.</>,
    <>Commencez les cartons : <Link href="/conseils/combien-de-cartons" className={lien}>combien en prévoir ?</Link></>,
  ] },
  { quand: "2 semaines avant", taches: [
    <>Demandez à La Poste de faire suivre votre courrier. Elle conseille de s&apos;y prendre 15 jours à l&apos;avance.</>,
    <>Remplissez la déclaration de valeur : elle sert de base si un objet est abîmé.</>,
    <>Videz peu à peu le congélateur.</>,
  ] },
  { quand: "La veille", taches: [
    <>Débranchez et videz le réfrigérateur et le lave-linge.</>,
    <>Gardez avec vous les papiers, les bijoux, les médicaments et les clés.</>,
    <>Préparez le carton « premier soir » : draps, serviettes, chargeurs et café.</>,
    <>Chargez votre téléphone et notez le numéro de l&apos;équipe.</>,
  ] },
  { quand: "Le jour J", taches: [
    <>Relevez les compteurs et prenez-les en photo, au départ comme à l&apos;arrivée.</>,
    <>Faites le tour des placards, de la cave et du balcon avant de fermer.</>,
    <>À la livraison, regardez vos meubles avant de signer. Notez chaque dégât précisément sur le bulletin de livraison.</>,
  ] },
  { quand: "Dans le mois qui suit", taches: [
    <>Un dégât découvert après coup ? Envoyez une lettre recommandée dans les 10 jours qui suivent la réception.</>,
    <>Changez l&apos;adresse de votre carte grise. Vous avez un mois, sinon l&apos;amende est de 135 €.</>,
    <>Inscrivez-vous sur les listes électorales de votre nouvelle commune.</>,
  ] },
];

export default function ListePage() {
  return (
    <ArticleConseil href="/conseils/liste-demenagement" intro="Un déménagement se passe bien quand rien ne tombe la dernière semaine. Voici quoi faire, dans l'ordre.">
      <ol className="mt-12 space-y-12">
        {ETAPES.map((e) => (
          <li key={e.quand} className="border-l-4 border-[#FF5500] pl-5 sm:pl-7">
            <h2 className="text-3xl font-extrabold text-[#0A1F4D]">{e.quand}</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-[#FF5500]">{e.taches.map((t, i) => <li key={i}>{t}</li>)}</ul>
          </li>
        ))}
      </ol>

      <h2 className={titre2}>Vous partez dans trois semaines ?</h2>
      <p className="mt-4">C&apos;est faisable. Commencez par le déménageur et la mairie, car ce sont les deux délais que vous ne maîtrisez pas. Les cartons et le courrier peuvent se faire en même temps.</p>

      <h2 className={titre2}>Les sources officielles</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-base">
        <li><Source href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1168">Préavis du locataire</Source>, service-public.gouv.fr</li>
        <li><Source href="https://www.service-public.gouv.fr/particuliers/vosdroits/F14128">Je déménage : les démarches</Source>, service-public.gouv.fr</li>
        <li><Source href="https://www.service-public.gouv.fr/particuliers/vosdroits/F12118">Adresse de la carte grise</Source>, service-public.gouv.fr</li>
        <li><Source href="https://www.laposte.fr/demenager/fonctionnement-reexpedition-courrier">Faire suivre son courrier</Source>, laposte.fr</li>
        <li><Source href="https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/demenagement">Vos droits avec un déménageur</Source>, economie.gouv.fr</li>
      </ul>
      <p className="mt-4 text-base text-slate-600">Pages consultées en décembre 2026. Les règles peuvent changer : vérifiez votre situation sur ces sites.</p>
    </ArticleConseil>
  );
}
