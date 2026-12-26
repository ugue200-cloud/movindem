import type { Metadata } from "next";
import Link from "next/link";
import { ArticleConseil, Source, titre2 } from "../../../components/ArticleConseil";

export const metadata: Metadata = {
  title: "Prix d'un déménagement : les tarifs moyens",
  description: "Combien coûte un déménagement ? Les prix moyens du studio à la maison, en ville ou en longue distance, et ce qui fait varier votre devis.",
  alternates: { canonical: "/conseils/prix-demenagement" },
};

const lien = "font-bold text-[#0038A8] underline underline-offset-4";
const PRIX = [
  ["Studio", "400 à 850 €", "750 à 1 500 €"],
  ["Deux pièces", "600 à 1 300 €", "1 300 à 2 250 €"],
  ["Trois pièces", "900 à 1 750 €", "1 500 à 2 650 €"],
  ["Quatre pièces", "1 250 à 2 700 €", "2 350 à 4 400 €"],
  ["Maison de cinq pièces ou plus", "1 600 à 3 200 €", "3 500 à 5 950 €"],
];
const FACTEURS = [
  ["Le volume", "C'est ce qui compte le plus. Chaque meuble vendu ou donné avant le départ fait baisser le prix."],
  ["La distance", "Elle ajoute du gasoil, des péages et du temps de route, parfois une nuit sur place pour l'équipe."],
  ["Les étages", "Un quatrième sans ascenseur demande plus de temps et plus de bras. Il faut parfois un monte-meubles."],
  ["La date", "L'été, les fins de mois et les week-ends sont très demandés. Un mardi en milieu de mois coûte souvent moins cher."],
  ["La formule", "Faire vos cartons vous-même coûte moins cher que tout nous confier."],
];

export default function PrixPage() {
  return (
    <ArticleConseil href="/conseils/prix-demenagement" intro="En moyenne, comptez de 900 à 1 750 € pour un trois pièces dans la même ville. Ces prix varient beaucoup d'un logement à l'autre, et d'une période à l'autre.">
      <h2 className={titre2}>Les prix moyens selon le logement</h2>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left">
          <thead><tr className="border-b-2 border-[#0A1F4D] align-bottom text-base"><th scope="col" className="py-3 pr-3">Logement</th><th scope="col" className="py-3 pr-3">Même ville</th><th scope="col" className="py-3">Longue distance</th></tr></thead>
          <tbody>{PRIX.map(([l, v, d]) => <tr key={l} className="border-b border-slate-200"><th scope="row" className="py-3 pr-3 text-base font-semibold sm:text-lg">{l}</th><td className="py-3 pr-3 font-extrabold text-[#0038A8]">{v}</td><td className="py-3 font-extrabold text-[#0038A8]">{d}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="mt-6 rounded-2xl bg-[#FFF1E8] p-5"><strong className="text-[#0A1F4D]">Ces prix ne sont pas un devis.</strong> Ce sont des moyennes, calculées en décembre 2026 à partir des tarifs publiés par cinq sites spécialisés. La longue distance va ici de 200 à 900 km environ. Seul votre devis donne votre prix.</p>
      <p className="mt-6">Pour savoir où vous vous situez, commencez par <Link href="/calculateur-volume" className={lien}>calculer votre volume</Link>.</p>

      <h2 className={titre2}>Ce qui fait varier le prix</h2>
      <ul className="mt-6 space-y-5">{FACTEURS.map(([t, d]) => <li key={t}><strong className="block text-[#0A1F4D]">{t}</strong>{d}</li>)}</ul>
      <p className="mt-6">Pour choisir ce que vous faites et ce que vous nous laissez, <Link href="/services/emballage" className={lien}>comparez les trois formules</Link>.</p>

      <h2 className={titre2}>Gasoil et inflation : pourquoi les prix bougent</h2>
      <p className="mt-4">Le gasoil a nettement augmenté en 2026, et la vie coûte plus cher pour tout le monde. Un prix lu il y a deux ans n&apos;est donc plus une bonne référence.</p>
      <p className="mt-4">Le Comité national routier suit ces coûts. Selon ses calculs, réaliser un déménagement coûtait 26,6 % de plus en juin 2026 qu&apos;en 2019. <Source href="https://www.otre.org/indices-cnr-demenagement-les-couts-de-revient-ont-bondi-de-266-depuis-2019/">Lire le détail sur otre.org</Source>.</p>

      <h2 className={titre2}>Derrière le prix, il y a des femmes et des hommes</h2>
      <p className="mt-4">Un déménagement, ce n&apos;est pas seulement un camion. Ce sont des artisans et des équipes qui portent vos meubles dans l&apos;escalier, protègent vos souvenirs et conduisent pendant des heures.</p>
      <p className="mt-4">Leur travail peut représenter plus de 80 % du coût d&apos;un déménagement, d&apos;après la même étude. Il mérite d&apos;être payé à sa juste valeur.</p>
      <p className="mt-4">Si un devis est très en dessous des autres, demandez ce qui n&apos;est pas compris. Le bon prix est celui qui respecte votre budget et ceux qui font le travail.</p>

      <h2 className={titre2}>Payer moins, sans rogner sur le travail</h2>
      <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-[#FF5500]">
        <li>Triez avant de demander le devis : moins de volume, moins de camion.</li>
        <li>Restez souple sur la date, si vous le pouvez.</li>
        <li>Faites vous-même les cartons courants et confiez-nous le fragile. <Link href="/conseils/combien-de-cartons" className={lien}>Combien de cartons prévoir ?</Link></li>
        <li>En longue distance, demandez <Link href="/services/longue-distance" className={lien}>le groupage</Link> : vous partagez le camion avec d&apos;autres clients.</li>
      </ul>
    </ArticleConseil>
  );
}
