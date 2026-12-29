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
        <section className="pt-8">
          <div className="mx-auto max-w-5xl px-4">
            <FilAriane page={page} />
            <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] sm:text-5xl">{page.titre}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed">Logement vide : trois mois de préavis, ou un seul dans certains cas. Logement meublé : un mois. Le délai part du jour où le propriétaire reçoit votre lettre, pas du jour où vous l&apos;envoyez.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
            <Photo page={page} sizes="(max-width: 1055px) calc(100vw - 32px), 992px" className="mt-8 rounded-3xl" />
          </div>
        </section>
      }>
      <section className="mx-auto max-w-4xl px-4 py-14"><FinDePreavis /></section>
      <section className="bg-[#FFF1E8] py-14">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className={titre2}>Quand le préavis passe-t-il à un mois ?</h2>
          <p className="mt-4">Pour un logement vide, un mois suffit dans ces situations :</p>
          <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-[var(--accent)]">{UN_MOIS.map((c) => <li key={c}>{c}</li>)}</ul>
          <p className="mt-6">Il faut le dire dans la lettre et joindre la preuve demandée. Sans cela, le propriétaire peut compter trois mois. La retraite et la démission ne raccourcissent pas le délai.</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className={titre2}>De la lettre au dépôt de garantie</h2>
        <ol className="mt-8 border-l-4 border-[var(--accent)]">
          {FRISE.map((e) => (
            <li key={e.titre} className="relative pb-9 pl-7 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[12px] top-1.5 h-5 w-5 rounded-full border-4 border-white bg-[#06245A]" />
              <p className="text-base font-bold text-[#C24500]">{e.quand}</p>
              <h3 className="text-2xl font-extrabold">{e.titre}</h3>
              <p className="mt-1">{e.texte}</p>
            </li>
          ))}
        </ol>
      </section>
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
