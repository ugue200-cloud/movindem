import Link from "next/link";
import { FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo, titre2 } from "../../../components/PageConseil";
import { QueFaire } from "../../../components/QueFaire";
import { PAGES_CONSEILS } from "../../../lib/pages-conseils";

const page = PAGES_CONSEILS.trier;
export const metadata = metadataConseil(page);

const PILES = [
  ["Garder", "Ce qui sert, ce qui compte pour vous, et ce qui entre dans le nouveau logement. Mesurez avant de décider pour les gros meubles.", "bg-[#0E2A5E] text-white"],
  ["Donner", "Vêtements propres, livres, vaisselle, jouets complets. Certaines associations se déplacent pour les meubles : demandez leur délai.", "bg-[#C9D9FF]"],
  ["Vendre", "Seulement ce qui part vite. Une photo claire, les dimensions, et un retrait sur place avant le départ.", "bg-[#FF7417]"],
  ["Jeter", "Ce qui est cassé ou incomplet. La déchèterie trie par matière : séparez déjà bois, métal, carton et appareils.", "bg-white"],
];
const ORDRE = [["La cave, le grenier, le garage", "On y touche le moins, et on y trouve le plus à trier."], ["Les placards et les livres", "Les livres pèsent lourd : chaque étagère triée allège le camion."], ["Les vêtements et les jouets", "Une pièce par week-end suffit, sans tout sortir en même temps."], ["La cuisine et les papiers", "En dernier, car vous en avez besoin jusqu'au bout."]];

export default function TrierPage() {
  return (
    <PageConseil page={page}
      liens={[{ href: "/conseils/prix-demenagement", label: "Combien coûte un déménagement ?" }, { href: "/conseils/combien-de-cartons", label: "Combien de cartons prévoir ?" }, { href: "/conseils/erreurs-a-eviter", label: "Les 10 erreurs à éviter" }]}
      haut={
        <section className="overflow-hidden bg-[#0038A8] py-8 text-white">
          <div className="mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
              <div>
                <h1 className="text-[clamp(2rem,11.2vw,2.9rem)] font-extrabold leading-[1.04] sm:text-6xl">Trier avant de déménager : garder, donner, vendre ou jeter</h1>
                <p className="mt-5 text-lg leading-relaxed">Chaque objet inutile sera emballé, porté, transporté et rangé. Trier, c&apos;est réduire le volume, donc le camion et souvent le prix.</p>
                <div className="mt-8"><QueFaire /></div>
                <div className="mt-5"><MisAJour page={page} /></div>
              </div>
              <Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 440px" className="mx-auto max-w-md rounded-[2.5rem] lg:max-w-none" />
            </div>
          </div>
        </section>
      }>
      <section className="bg-[var(--fond)] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={titre2}>Quatre piles, pas une de plus</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">{PILES.map(([t, d, c]) => <div key={t} className={`rounded-[2rem] p-7 ${c}`}><h3 className="text-4xl font-extrabold">{t}</h3><p className="mt-3">{d}</p></div>)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-16">
        <h2 className={titre2}>Par où commencer ?</h2>
        <ol className="mt-8 divide-y-2 divide-[#C9D9FF]">{ORDRE.map(([t, d], i) => <li key={t} className="flex gap-6 py-5"><span aria-hidden="true" className="w-10 shrink-0 text-5xl font-extrabold leading-none text-[#C94700]">{i + 1}</span><div><h3 className="text-2xl font-extrabold">{t}</h3><p className="mt-1">{d}</p></div></li>)}</ol>
        <p className="mt-8">Une fois le tri fini, <Link href="/calculateur-volume" className={lien}>calculez votre volume</Link> avec ce qui reste vraiment.</p>
        <h2 className={`mt-14 ${titre2}`}>Meubles et appareils&nbsp;: qui les reprend ?</h2>
        <p className="mt-4">Vous achetez un appareil électrique neuf ? Le magasin doit reprendre l&apos;ancien gratuitement. Les petits appareils peuvent aussi être déposés, sans achat, dans les magasins spécialisés de plus de 400 m².</p>
        <p className="mt-4">Pour un meuble, certains magasins le reprennent, mais pas tous. Sinon, il y a la déchèterie, ou le service des encombrants si votre commune en a un. Prenez rendez-vous tôt.</p>
        <p className="mt-10 border-t border-slate-300 pt-5 text-base">Sources de l&apos;ADEME, consultées le 29 décembre 2026 : <a href="https://quefairedemesdechets.ademe.fr/categories/petit-electromenager/" className={lien}>petit électroménager</a> (page mise à jour le 8 septembre 2026) et <a href="https://quefairedemesdechets.ademe.fr/categories/meubles/" className={lien}>meubles</a> (17 mars 2026).</p>
      </section>
    </PageConseil>
  );
}
