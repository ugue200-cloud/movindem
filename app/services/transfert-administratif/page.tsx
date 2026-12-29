import type { Metadata } from "next";
import Link from "next/link";
import { ListeACocher } from "../../../components/ListeACocher";
import { PageContenu } from "../../../components/PageContenu";

export const metadata: Metadata = {
  title: "Transfert de bureaux et déménagement d'entreprise",
  description: "Déménagement de bureaux, d'archives et de postes informatiques : préparer le planning, étiqueter, limiter l'arrêt d'activité. Devis gratuit.",
  alternates: { canonical: "/services/transfert-administratif" },
};

const TITRE = "Transfert de bureaux et d'administrations";
const TRANSFERE = [
  { titre: "Mobilier et postes de travail", texte: "Bureaux, chaises, armoires et salles de réunion, démontés puis replacés selon votre plan.", fond: "bg-[#5B32C8] text-white", dessin: "M6 22H42M10 22V40M38 22V40M17 6H31V16H17ZM24 16V22" },
  { titre: "Archives et dossiers", texte: "Rangés dans l'ordre et étiquetés, pour être retrouvés sans tout rouvrir.", fond: "bg-[#FFC27A] text-[#150B33]", dessin: "M6 12H20L24 17H42V39H6ZM14 27H34M14 33H27" },
  { titre: "Matériel informatique", texte: "Écrans, unités centrales et imprimantes, protégés et repérés poste par poste.", fond: "bg-[#0B2350] text-white", dessin: "M5 9H33V29H5ZM19 29V37M11 38H27M37 9H44V38H37ZM40 15H41" },
  { titre: "Objets lourds ou fragiles", texte: "À signaler dès la demande : coffre, photocopieur ou grande table. Ils peuvent demander un matériel particulier.", fond: "bg-[#E9E2FF] text-[#150B33]", dessin: "M8 7H40V37H8ZM13 37V42M35 37V42M24 15A7 7 0 1 0 24 29A7 7 0 1 0 24 15M24 15V20" },
];
const CALENDRIER = [
  ["Deux à trois mois avant", "Fixez la date, désignez une personne responsable et prévenez votre opérateur internet. La ligne est souvent ce qui prend le plus de temps."],
  ["Un mois avant", "Préparez le plan des nouveaux locaux, avec un numéro pour chaque poste."],
  ["Deux semaines avant", "Triez les archives et vérifiez la réservation du stationnement."],
  ["La veille", "Sauvegardez les données, débranchez et étiquetez chaque poste."],
  ["Le jour J", "Une personne au départ, une autre à l'arrivée pour guider les équipes."],
];
const DEVIS = ["Le nombre de postes de travail", "La surface des locaux", "Les mètres linéaires d'archives", "Les étages et les monte-charges des deux bâtiments", "Les horaires d'accès des deux bâtiments", "Les jours où votre activité peut s'arrêter"];
const AUSSI = [["/demenagement", "Déménagement en France"], ["/services/longue-distance", "Longue distance"], ["/services/emballage", "Emballage et formules"]];
const T2 = "text-4xl font-extrabold tracking-tight sm:text-5xl";
const BOUTON = "inline-block rounded-xl bg-[#FF6200] px-6 py-3.5 text-lg font-extrabold text-[#06245A] transition hover:brightness-110";

export default function TransfertPage() {
  return (
    <PageContenu surtitre="Prestations" titre={TITRE} service="Déménagement d'entreprise" zone="France" intro={[]} fil={[{ nom: "Transfert de bureaux", href: "/services/transfert-administratif" }]}
      haut={
        <section className="relative overflow-hidden bg-[#0E0930] bg-[radial-gradient(circle_at_90%_5%,#6B3BEA_0%,transparent_50%),radial-gradient(circle_at_0%_100%,#0B4FA8_0%,transparent_42%),linear-gradient(160deg,#080520,#1D1150)] pb-16 pt-8 text-white sm:pb-24">
          <p aria-hidden="true" className="filigrane pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[19vw]">MOVINDEM</p>
          <div className="relative mx-auto max-w-6xl px-4">
            <nav aria-label="Fil d'Ariane" className="text-sm"><Link href="/" className="inline-block py-1 underline underline-offset-2">Accueil</Link> › <span aria-current="page">Transfert de bureaux</span></nav>
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <div>
                <h1 className="text-[clamp(2.1rem,11vw,3.1rem)] font-extrabold leading-[0.98] tracking-tight sm:text-6xl">Transfert de bureaux <span className="text-[#FFC27A]">et d&apos;administrations</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">Pour une entreprise, un déménagement réussi est celui que les clients ne remarquent pas. L&apos;enjeu : reprendre le travail à l&apos;heure prévue.</p>
                <p className="mt-4 max-w-xl text-lg leading-relaxed">MOVINDEM organise le transfert des bureaux, des archives et des postes informatiques avec un planning dédié.</p>
                <Link href="/#devis" className={`mt-8 ${BOUTON}`}>Demander mon devis gratuit</Link>
              </div>
              <img src="/web/transfert-bureaux-869.webp" srcSet="/web/transfert-bureaux-560.webp 560w, /web/transfert-bureaux-869.webp 869w" sizes="(max-width: 1023px) calc(100vw - 32px), 510px" width={869} height={887} fetchPriority="high" alt="Une déménageuse MOVINDEM range des bacs violets dans des bureaux" className="h-auto w-full rounded-[2.5rem] shadow-[0_50px_90px_-30px_rgba(0,0,0,.8)]" />
            </div>
          </div>
        </section>
      }>
      <div className="text-lg leading-relaxed text-[#06245A]">
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
          <h2 className={T2}>Ce qui est transféré</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-2">{TRANSFERE.map((t) => <div key={t.titre} className={`monte rounded-[2rem] p-7 sm:p-9 ${t.fond}`}><svg viewBox="0 0 48 48" aria-hidden="true" className="h-14 w-14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d={t.dessin} /></svg><h3 className="mt-5 text-2xl font-extrabold tracking-tight">{t.titre}</h3><p className="mt-2">{t.texte}</p></div>)}</div>
        </section>
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
          <h2 className={T2}>Un calendrier simple à suivre</h2>
          <ol className="relative mt-10 space-y-9 before:absolute before:bottom-6 before:left-[1.4rem] before:top-3 before:w-1 before:rounded-full before:bg-gradient-to-b before:from-[#FF6200] before:to-[#5B32C8]">{CALENDRIER.map(([t, x], i) => <li key={t} className="monte relative grid grid-cols-[3rem_1fr] gap-5"><span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5B32C8] text-xl font-extrabold text-white ring-8 ring-white">{i + 1}</span><div className="pt-1.5"><h3 className="text-2xl font-extrabold tracking-tight">{t}</h3><p className="mt-1 max-w-3xl">{x}</p></div></li>)}</ol>
        </section>
        <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <h2 className={T2}>Les informations utiles pour votre devis</h2>
          <div className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.35fr]">
            <div><p>Cochez ce que vous avez déjà sous la main. Plus la demande est précise, plus le devis l&apos;est aussi.</p><Link href="/#devis" className={`mt-6 ${BOUTON}`}>Demander mon devis gratuit</Link></div>
            <ListeACocher items={DEVIS} fini="Tout est prêt pour votre demande." />
          </div>
          <h2 className="mt-14 text-2xl font-extrabold">Voir aussi</h2>
          <ul className="mt-2 flex flex-wrap gap-x-8">{AUSSI.map(([h, l]) => <li key={h}><Link href={h} className="inline-block py-2 font-bold underline underline-offset-4">{l}</Link></li>)}</ul>
        </section>
      </div>
    </PageContenu>
  );
}
