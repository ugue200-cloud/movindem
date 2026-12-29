import Link from "next/link";
import { ChoixCamion } from "../../../components/ChoixCamion";
import { FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo, titre2 } from "../../../components/PageConseil";
import { PAGES_CONSEILS } from "../../../lib/pages-conseils";

const page = PAGES_CONSEILS.camion;
export const metadata = metadataConseil(page);

const AVANT = [
  ["La hauteur", "Un 20 m³ mesure environ 3,40 m de haut. Il n'entre pas dans un parking souterrain et ne passe pas sous tous les ponts."],
  ["La longueur", "Comptez près de 7 m, plus la place d'ouvrir l'arrière. En ville, il faut souvent réserver deux places ou plus."],
  ["Le permis", "Le permis B suffit jusqu'à 3,5 tonnes, camion chargé. Le loueur peut demander trois ou cinq ans de permis."],
  ["Le retour", "Rendre le camion dans une autre ville coûte souvent plus cher. Demandez le prix avant de réserver."],
];
const COUTS = ["La location, les kilomètres et l'assurance", "Le carburant et les péages", "La caution demandée par le loueur", "Les couvertures, les sangles et le diable", "La place de stationnement, aux deux adresses", "Le temps de vos proches, et la fatigue"];

export default function QuelCamionPage() {
  return (
    <PageConseil page={page}
      liens={[{ href: "/conseils/prix-demenagement", label: "Combien coûte un déménagement ?" }, { href: "/conseils/liste-demenagement", label: "La liste semaine par semaine" }, { href: "/conseils/combien-de-cartons", label: "Combien de cartons prévoir ?" }]}
      haut={
        <section className="bg-[var(--fond)] pb-14 pt-8">
          <div className="mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
              <div>
                <h1 className="text-5xl font-extrabold leading-[1.04] sm:text-6xl">{page.titre}</h1>
                <p className="mt-5 text-xl font-medium leading-relaxed">12 m³ pour un studio, 14 m³ pour un T2, 20 m³ pour un T3 familial. Mais la place ne fait pas tout : un camion peut être trop lourd avant d&apos;être plein.</p>
              </div>
              <Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 556px" className="rounded-3xl" />
            </div>
            <div className="mt-10"><ChoixCamion /></div>
            <div className="mt-4"><MisAJour page={page} /></div>
          </div>
        </section>
      }>
      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className={titre2}>Le piège du poids</h2>
        <p className="mt-4">Un 20 m³ de location avec hayon peut contenir environ 130 cartons. Mais il ne peut porter que 700 à 850 kg, selon le modèle.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <p className="rounded-3xl bg-[#EAF0FC] p-6"><strong className="block text-4xl font-extrabold">1 950 kg</strong>130 cartons de 15 kg : c&apos;est ce qui tient dans le camion.</p>
          <p className="rounded-3xl bg-[#FFE9D9] p-6"><strong className="block text-4xl font-extrabold">850 kg</strong>Au mieux, ce qu&apos;il a le droit de porter. Soit 56 de ces cartons, sans aucun meuble.</p>
        </div>
        <p className="mt-8">Un camion trop chargé freine moins bien, et c&apos;est vous qui conduisez. Livres, vaisselle, électroménager : si vous en avez beaucoup, prévoyez deux voyages.</p>
        <p className="mt-4">La charge autorisée se calcule avec la carte grise : le poids maximum (case F.2) moins le poids à vide (case G.1). Retirez aussi le poids du conducteur et des passagers.</p>
      </section>
      <section className="bg-[#06245A] py-14 text-white">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className={titre2}>À vérifier avant de louer</h2>
          <dl className="mt-8 grid gap-5 md:grid-cols-2">{AVANT.map(([t, d]) => <div key={t} className="rounded-3xl bg-white/10 p-6"><dt className="text-2xl font-extrabold text-[#FF9A57]">{t}</dt><dd className="mt-2">{d}</dd></div>)}</dl>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className={titre2}>Louer un camion ou appeler un déménageur ?</h2>
        <p className="mt-4">Louer est souvent le bon choix pour un studio au rez-de-chaussée, dans la même ville et avec des amis disponibles. Plus il y a d&apos;étages, de kilomètres et de meubles lourds, plus l&apos;écart se réduit.</p>
        <p className="mt-6 font-bold">Pour comparer honnêtement, additionnez tout :</p>
        <ul className="mt-3 grid list-disc gap-x-8 gap-y-2 pl-5 sm:grid-cols-2">{COUTS.map((c) => <li key={c}>{c}</li>)}</ul>
        <p className="mt-6">Entre les deux, il y a la formule économique : vous faites vos cartons, et l&apos;équipe porte, charge et transporte. <Link href="/services/emballage" className={lien}>Voir les trois formules</Link>.</p>
        <p className="mt-6">Vous hésitez sur la taille ? <Link href="/calculateur-volume" className={lien}>Calculez votre volume meuble par meuble</Link> : c&apos;est plus fiable que la surface du logement.</p>
        <p className="mt-10 border-t border-slate-300 pt-5 text-base">Sources, consultées le 29 décembre 2026 : dimensions, charge et nombre de cartons chez <a href="https://www.rentacar.fr/vehicules-utilitaires/25-camion-hayon-20m3" className={lien}>Rent A Car, camion 20 m³</a> et <a href="https://www.rentacar.fr/vehicules-utilitaires/23-grand-fourgon-14m3" className={lien}>fourgon 14 m³</a>. Permis : <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2828" className={lien}>service-public.gouv.fr</a>. Les chiffres changent selon le modèle : vérifiez celui que vous louez.</p>
      </section>
    </PageConseil>
  );
}
