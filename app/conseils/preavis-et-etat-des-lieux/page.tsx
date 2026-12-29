import Link from "next/link";
import { FinDePreavis } from "../../../components/FinDePreavis";
import { BoutonDevis, FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo, titre2 } from "../../../components/PageConseil";
import { PAGES_CONSEILS } from "../../../lib/pages-conseils";

const page = PAGES_CONSEILS.preavis;
export const metadata = metadataConseil(page);

const UN_MOIS = [
  "Le logement est dans une zone tendue, où il est difficile de se loger.",
  "Vous obtenez votre premier emploi, vous êtes muté ou vous perdez votre emploi.",
  "Vous retrouvez un emploi après en avoir perdu un.",
  "Votre état de santé ne permet plus de rester dans ce logement.",
  "Vous touchez le RSA ou l'AAH.",
  "On vous attribue un logement social.",
  "Vous êtes victime de violences dans votre couple, ou votre enfant en est victime.",
];
const FRISE: { quand: string; titre: string; texte: React.ReactNode }[] = [
  { quand: "Dès que la décision est prise", titre: "Envoyez la lettre", texte: <>En recommandé avec avis de réception, ou remise en main propre contre signature. Si vous avez droit à un mois, écrivez-en la raison et joignez le justificatif.</> },
  { quand: "Dans la foulée", titre: "Fixez la date du déménagement", texte: <>Gardez au moins un jour entre le départ des meubles et l&apos;état des lieux. Un logement vide se nettoie et se vérifie beaucoup mieux. <Link href="/conseils/devis-demenagement-en-ligne" className={lien}>Comment obtenir un devis</Link></> },
  { quand: "Deux semaines avant", titre: "Ressortez l'état des lieux d'entrée", texte: <>Faites le tour avec le document en main. Rebouchez les trous, changez les ampoules et les joints abîmés, et videz la cave.</> },
  { quand: "Le jour de la remise des clés", titre: "Faites l'état des lieux ensemble", texte: <>Il se fait à deux, pièce par pièce, comme à l&apos;entrée. Relevez les compteurs, comptez les clés et donnez votre nouvelle adresse par écrit.</> },
  { quand: "Un à deux mois après", titre: "Récupérez le dépôt de garantie", texte: <>Un mois si les deux états des lieux concordent, deux mois sinon. Toute somme retenue doit être justifiée.</> },
];

export default function PreavisPage() {
  return (
    <PageConseil page={page}
      liens={[{ href: "/conseils/devis-demenagement-en-ligne", label: "Obtenir un devis de déménagement en ligne" }, { href: "/conseils/liste-demenagement", label: "La liste semaine par semaine" }, { href: "/conseils/quel-camion-pour-demenager", label: "Quel camion pour déménager ?" }]}
      haut={
        <section className="overflow-hidden bg-[linear-gradient(180deg,#FFE3CF_0%,#FFF5EE_100%)] pb-32 pt-8">
          <div className="mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <h1 className="text-[clamp(2rem,11.2vw,2.6rem)] font-extrabold leading-[1.04] sm:text-5xl">Préavis et état des lieux : quitter son logement <span className="bg-[linear-gradient(transparent_62%,#FF9A57_62%,#FF9A57_94%,transparent_94%)] box-decoration-clone">sans mauvaise surprise</span></h1>
                <p className="mt-5 text-lg leading-relaxed">Logement vide : trois mois de préavis, ou un seul dans certains cas. Logement meublé : un mois. Le délai part du jour où le propriétaire reçoit votre lettre, pas du jour où vous l&apos;envoyez.</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
              </div>
              <div className="relative">
                <div aria-hidden="true" className="absolute -bottom-5 -right-8 left-1/3 top-1/3 rounded-[2.5rem] bg-[#06245A]" />
                <Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 580px" className="relative rounded-[2rem] shadow-xl" />
              </div>
            </div>
          </div>
        </section>
      }>
      <section className="mx-auto -mt-20 max-w-6xl px-4"><FinDePreavis /></section>
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-16">
        <h2 className={titre2}>Quand le préavis passe-t-il à un mois ?</h2>
        <p className="mt-4">Pour un logement vide, un mois suffit dans ces situations :</p>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li aria-hidden="true" className="flex flex-col justify-center rounded-[2rem] bg-[var(--accent)] p-6 leading-none"><span className="text-7xl font-extrabold">1</span><span className="mt-1 text-2xl font-extrabold">mois</span></li>
          {UN_MOIS.map((c) => <li key={c} className="rounded-[2rem] bg-[#EEF3FF] p-6 text-base font-semibold leading-snug">{c}</li>)}
        </ul>
        <p className="mt-7 max-w-4xl">Il faut le dire dans la lettre et joindre la preuve demandée. Sans cela, le propriétaire peut compter trois mois. La retraite et la démission ne raccourcissent pas le délai.</p>
      </section>
      <section className="bg-[#FFF1E8] py-14"><div className="mx-auto max-w-4xl px-4">
        <h2 className={titre2}>De la lettre au dépôt de garantie</h2>
        <ol className="ml-4 sm:ml-0 mt-8 border-l-4 border-[var(--accent)]">
          {FRISE.map((e, i) => (
            <li key={e.titre} className="relative pb-10 pl-10 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[26px] top-0 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#FFF1E8] bg-[#06245A] text-lg font-extrabold text-white">{i + 1}</span>
              <p className="text-base font-bold text-[#C24500]">{e.quand}</p>
              <h3 className="text-2xl font-extrabold">{e.titre}</h3>
              <p className="mt-1">{e.texte}</p>
            </li>
          ))}
        </ol>
      </div></section>
      <section className="bg-[#06245A] py-14 text-white">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className={titre2}>L&apos;usure n&apos;est pas une dégradation</h2>
          <p className="mt-4">Une peinture ternie par les années, c&apos;est de la vétusté : le propriétaire ne peut pas la retenir sur votre dépôt. Un trou dans une porte, si.</p>
          <p className="mt-4">Prenez des photos datées de chaque pièce, une fois le logement vide. En cas de désaccord, elles vous aideront.</p>
          <p className="mt-4">Si le dépôt est rendu en retard, le propriétaire vous doit 10 % du loyer sans les charges pour chaque mois de retard commencé. Il faut pour cela avoir donné votre nouvelle adresse.</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-10 text-base">
        <p>Sources officielles, consultées le 29 décembre 2026 : <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1168" className={lien}>préavis du locataire</a> (page vérifiée le 16 avril 2026), <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F33671" className={lien}>état des lieux de sortie</a> (10 mars 2026) et <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F31269" className={lien}>dépôt de garantie</a> (9 juin 2026). Cette page donne des repères et ne remplace pas un conseil juridique.</p>
      </section>
    </PageConseil>
  );
}
