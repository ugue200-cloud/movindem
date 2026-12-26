import type { Metadata } from "next";
import Link from "next/link";
import { ArticleConseil, titre2 } from "../../../components/ArticleConseil";

export const metadata: Metadata = {
  title: "Combien de cartons pour un déménagement ?",
  description: "Studio, trois pièces ou maison : combien de cartons prévoir pour un déménagement, quels formats choisir et comment bien les remplir.",
  alternates: { canonical: "/conseils/combien-de-cartons" },
};

const REPERES = [["Studio", "25 à 35"], ["Deux pièces", "35 à 50"], ["Trois pièces", "50 à 70"], ["Quatre pièces", "70 à 90"], ["Maison de cinq pièces ou plus", "90 à 130"]];
const FORMATS = [
  ["Le petit carton", "Pour ce qui est lourd : livres, bouteilles, conserves, outils."],
  ["Le carton standard", "Pour presque tout le reste : linge, jouets, petit électroménager, décoration."],
  ["Le carton penderie", "Il a une barre à l'intérieur. Les vêtements y restent sur leurs cintres."],
  ["Le carton à verres", "Des séparations à l'intérieur donnent une case à chaque verre. Ils ne se touchent pas."],
  ["La caisse pour vaisselle de valeur", "Une caisse rigide pour la porcelaine, le cristal et les services de famille. Signalez ces pièces au déménageur dès le devis."],
];
const REGLES = [
  ["Le lourd en bas, le léger en haut", "Et jamais un carton entier de livres dans un grand format : personne ne pourra le porter."],
  ["Un carton doit rester facile à soulever", "Visez une quinzaine de kilos au plus. Si vous hésitez, retirez quelque chose."],
  ["Remplissez les vides", "Papier froissé, torchons ou pulls : ce qui ne bouge pas ne casse pas."],
  ["Les assiettes debout, sur la tranche", "Enveloppées une par une, elles résistent mieux que posées à plat."],
  ["Écrivez sur le côté, pas sur le dessus", "Une fois les cartons empilés, le dessus ne se voit plus. Notez la pièce et le contenu."],
];

export default function CartonsPage() {
  return (
    <ArticleConseil href="/conseils/combien-de-cartons" intro="Comptez environ 50 à 70 cartons pour un trois pièces. Mais tout dépend de vos livres, de votre vaisselle et de vos placards.">
      <h2 className={titre2}>Le nombre de cartons selon le logement</h2>
      <p className="mt-4">Ces chiffres sont des repères, pas une règle. Si vous gardez beaucoup de livres ou si vous vivez là depuis vingt ans, prenez le chiffre du haut.</p>
      <table className="mt-6 w-full text-left">
        <thead><tr className="border-b-2 border-[#0A1F4D] text-base"><th scope="col" className="py-3">Logement</th><th scope="col" className="py-3 text-right">Cartons à prévoir</th></tr></thead>
        <tbody>{REPERES.map(([l, n]) => <tr key={l} className="border-b border-slate-200"><th scope="row" className="py-3 pr-4 font-semibold">{l}</th><td className="whitespace-nowrap py-3 text-right text-xl font-extrabold text-[#0038A8]">{n}</td></tr>)}</tbody>
      </table>
      <p className="mt-6">Pour un résultat plus proche de chez vous, <Link href="/calculateur-volume" className="font-bold text-[#0038A8] underline underline-offset-4">utilisez notre calculateur de volume</Link> : il compte les cartons avec les meubles.</p>

      <h2 className={titre2}>Quel carton pour quel objet ?</h2>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        {FORMATS.map(([t, d]) => <div key={t} className="rounded-2xl bg-[#EAF0FC] p-5 sm:last:col-span-2"><dt className="text-xl font-extrabold text-[#0A1F4D]">{t}</dt><dd className="mt-2 text-base">{d}</dd></div>)}
      </dl>

      <h2 className={titre2}>Des cartons recyclés et fabriqués en France</h2>
      <p className="mt-4">Chez MOVINDEM, nous n&apos;utilisons que des cartons issus du recyclage. Ils sont 100 % recyclés, et renforcés pour supporter le poids et le transport.</p>
      <p className="mt-4">Ils sont aussi fabriqués en France, par une manufacture française qui ne travaille que le carton recyclé.</p>

      <h2 className={titre2}>Et pour les meubles et les canapés ?</h2>
      <p className="mt-4">Ils ne vont pas dans un carton. On les enveloppe dans des couvertures de déménagement, épaisses et rembourrées, qui les protègent des chocs et des rayures.</p>
      <ul className="mt-6 space-y-5">
        <li><strong className="block text-[#0A1F4D]">Les meubles anciens</strong>Une couverture entoure tout le meuble, surtout les angles, les pieds et les moulures. Ne collez jamais de ruban adhésif sur le bois : il peut arracher le vernis.</li>
        <li><strong className="block text-[#0A1F4D]">Les canapés et les fauteuils</strong>Une couverture protège le tissu ou le cuir des frottements et des salissures, dans l&apos;escalier comme dans le camion.</li>
      </ul>

      <h2 className={titre2}>Bien remplir ses cartons</h2>
      <ul className="mt-6 space-y-5">{REGLES.map(([t, d]) => <li key={t}><strong className="block text-[#0A1F4D]">{t}</strong>{d}</li>)}</ul>

      <h2 className={titre2}>Quand commencer ?</h2>
      <p className="mt-4">Trois ou quatre semaines avant suffisent pour la plupart des appartements. Commencez par la cave, les livres et les vêtements d&apos;une autre saison. La cuisine et la salle de bains se font en dernier.</p>
      <p className="mt-4">Gardez aussi un carton « premier soir » avec vous : draps, serviettes, chargeurs, papier toilette, café et quelques outils.</p>

      <h2 className={titre2}>Ce qui ne va pas dans un carton</h2>
      <p className="mt-4">Gardez avec vous les papiers importants, les bijoux, les médicaments et les clés. Pour les produits dangereux, comme le gaz, l&apos;essence ou les solvants, parlez-en au déménageur avant le jour J.</p>

      <h2 className={titre2}>Et si vous ne voulez pas faire les cartons ?</h2>
      <p className="mt-4">C&apos;est possible. Selon la formule, nous emballons seulement le fragile ou tout le logement. <Link href="/services/emballage" className="font-bold text-[#0038A8] underline underline-offset-4">Comparez les trois formules</Link>.</p>
    </ArticleConseil>
  );
}
