import Link from "next/link";
import { FormulaireDevis } from "../../../components/FormulaireDevis";
import { ListeACocher } from "../../../components/ListeACocher";
import { FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo, titre2 } from "../../../components/PageConseil";
import { Trajet } from "../../../components/Trajet";
import { PAGES_CONSEILS } from "../../../lib/pages-conseils";

const page = PAGES_CONSEILS.devis;
export const metadata = metadataConseil(page);

const ETAPES = [
  ["Le formulaire", "Les deux adresses, l'étage, l'ascenseur, la date et vos coordonnées. Quatre petites étapes, et le volume est facultatif."],
  ["L'appel en visio", "Un conseiller vous appelle. Vous lui montrez les pièces avec votre téléphone, sans oublier la cave, le balcon et le garage. Il en déduit le volume."],
  ["Le devis", "Vous recevez un document écrit : le trajet, le volume, ce qui est compris, ce qui ne l'est pas, et le prix."],
  ["La signature", "Vous le relisez tranquillement. S'il vous convient, vous le signez en ligne avec un code reçu par e-mail."],
];
const PREPARER = [
  ["Les accès", "L'étage, la taille de l'ascenseur, la largeur de l'escalier et l'endroit où un camion peut s'arrêter."],
  ["Les meubles lourds ou fragiles", "Piano, armoire ancienne, marbre, grand écran : signalez-les dès le départ."],
  ["Ce que vous n'emportez pas", "Un meuble vendu ou donné ne doit pas être compté dans le volume."],
  ["Vos dates possibles", "Donnez deux ou trois jours plutôt qu'un seul. C'est souvent plus simple à organiser."],
];
const RELIRE = [
  "Les deux adresses et les deux étages sont exacts.",
  "Le volume correspond à ce que vous avez montré.",
  "Vous savez qui fait les cartons, et qui démonte puis remonte les meubles.",
  "Les conditions de paiement sont écrites.",
  "Le montant maximum versé en cas de casse est indiqué.",
  "Ce qui n'est pas compris est écrit noir sur blanc.",
];

export default function DevisEnLignePage() {
  return (
    <PageConseil page={page} devis="#devis"
      liens={[{ href: "/conseils/prix-demenagement", label: "Combien coûte un déménagement ?" }, { href: "/conseils/quel-camion-pour-demenager", label: "Quel camion pour déménager ?" }, { href: "/calculateur-volume", label: "Calculer son volume en m³" }]}
      haut={
        <section className="overflow-hidden bg-[linear-gradient(180deg,#DCE7FF_0%,#EEF3FF_100%)] pb-16 pt-8">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-4 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <FilAriane page={page} />
              <h1 className="mt-5 text-[clamp(2rem,11.2vw,2.6rem)] font-extrabold leading-[1.04] sm:text-6xl">Votre devis de déménagement <span className="bg-[linear-gradient(transparent_62%,#FF9A57_62%,#FF9A57_94%,transparent_94%)] box-decoration-clone">en ligne</span>, étape par étape</h1>
              <p className="mt-5 text-lg leading-relaxed">Vous remplissez un formulaire, un conseiller regarde votre logement en visio, puis vous recevez un devis écrit. Vous ne vous engagez qu&apos;en le signant.</p>
              <div className="relative mt-9">
                <div aria-hidden="true" className="absolute -bottom-4 -left-8 right-1/3 top-1/3 rounded-[2.5rem] bg-[#FF6200]" />
                <Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 590px" className="relative rounded-[2rem] shadow-xl" />
              </div>
              <div className="mt-7"><MisAJour page={page} /></div>
            </div>
            <div className="lg:pt-10"><FormulaireDevis /></div>
          </div>
        </section>
      }>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className={titre2}>Du formulaire à la signature</h2>
        <div className="mt-8"><Trajet etapes={ETAPES} /></div>
      </section>
      <section className="bg-[#06245A] py-14 text-white">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className={titre2}>Quatre choses à préparer avant l&apos;appel</h2>
          <dl className="mt-8 grid gap-6 md:grid-cols-2">{PREPARER.map(([t, d]) => <div key={t} className="border-l-4 border-[var(--accent)] pl-5"><dt className="text-xl font-extrabold">{t}</dt><dd className="mt-1">{d}</dd></div>)}</dl>
          <p className="mt-8">Vous voulez une première idée du volume ? <Link href="/calculateur-volume" className={lien}>Comptez vos meubles en images</Link>.</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className={titre2}>Que relire avant de signer ?</h2>
        <p className="mt-4">Ne regardez pas seulement le total. Deux devis au même prix peuvent cacher un travail très différent. Cochez au fur et à mesure.</p>
        <div className="mt-6"><ListeACocher items={RELIRE} fini="Tout est vérifié : vous pouvez signer tranquille." /></div>
        <h2 className={`mt-14 ${titre2}`}>Pourquoi deux devis sont-ils si différents ?</h2>
        <p className="mt-4">Souvent, ils ne comptent pas la même chose. L&apos;un comprend l&apos;emballage de la vaisselle, l&apos;autre non. L&apos;un prévoit un monte-meubles, l&apos;autre découvre l&apos;escalier le jour même.</p>
        <p className="mt-4">Pour comparer, donnez exactement les mêmes informations à chaque entreprise. Vérifiez ensuite <Link href="/services/emballage" className={lien}>la formule proposée</Link> et <Link href="/conseils/prix-demenagement" className={lien}>ce qui fait varier le prix</Link>.</p>
        <h2 className={`mt-14 ${titre2}`}>Qui viendra chez vous ?</h2>
        <p className="mt-4">MOVINDEM peut confier une partie de ses déménagements à des artisans partenaires. Vous gardez le même interlocuteur, du devis à la livraison.</p>
      </section>
    </PageConseil>
  );
}
