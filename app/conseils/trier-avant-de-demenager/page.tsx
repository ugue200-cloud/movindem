import Link from "next/link";
import { BoutonDevis, FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo, titre2 } from "../../../components/PageConseil";
import { Relief } from "../../../components/Relief";
import { QueFaire } from "../../../components/QueFaire";
import { PAGES_CONSEILS } from "../../../lib/pages-conseils";

const page = PAGES_CONSEILS.trier;
export const metadata = metadataConseil(page);

const PILES = [
  ["Garder", "Ce qui sert, ce qui compte pour vous, et ce qui entre dans le nouveau logement. Mesurez avant de décider pour les gros meubles.", "bg-[#0E2A5E] text-white"],
  ["Donner", "Vêtements propres, livres, vaisselle, jouets complets. Certaines associations se déplacent pour les meubles : demandez leur délai.", "bg-[#C9D9FF]"],
  ["Vendre", "Seulement ce qui part vite. Une photo claire, les dimensions, et un retrait sur place avant le départ.", "bg-[#FF7417]"],
  ["Jeter", "Ce qui est cassé ou incomplet. La déchèterie trie par matière : séparez déjà bois, métal, carton et appareils.", "bg-[#E9EEF8]"],
];
const ORDRE = [["La cave, le grenier, le garage", "On y touche le moins, et on y trouve le plus à trier."], ["Les placards et les livres", "Les livres pèsent lourd : chaque étagère triée allège le camion."], ["Les vêtements et les jouets", "Une pièce par week-end suffit, sans tout sortir en même temps."], ["La cuisine et les papiers", "En dernier, car vous en avez besoin jusqu'au bout."]];

export default function TrierPage() {
  return (
    <PageConseil page={page} moderne
      liens={[{ href: "/conseils/prix-demenagement", label: "Combien coûte un déménagement ?" }, { href: "/conseils/combien-de-cartons", label: "Combien de cartons prévoir ?" }, { href: "/conseils/erreurs-a-eviter", label: "Les 10 erreurs à éviter" }]}
      haut={
        <section className="overflow-hidden bg-[#0038A8] bg-[radial-gradient(circle_at_90%_0%,#2F6BEA_0%,transparent_45%),linear-gradient(160deg,#0038A8_30%,#06183F)] pb-44 pt-8 text-white">
          <div className="mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
              <div>
                <h1 className="text-[clamp(2.1rem,11.4vw,3rem)] font-extrabold leading-none tracking-tight sm:text-6xl">Trier avant de déménager<span className="mt-3 block text-[#FFB27A]">garder, donner, vendre ou jeter</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">Chaque objet inutile sera emballé, porté, transporté et rangé. Trier, c&apos;est réduire le volume, donc le camion et souvent le prix.</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
              </div>
              <Relief className="mx-auto max-w-[21rem]"><Photo page={page} sizes="336px" className="rounded-[2.5rem] shadow-[0_50px_90px_-30px_rgba(0,0,0,.7)]" /></Relief>
            </div>
          </div>
        </section>
      }>
      <section className="mx-auto -mt-28 max-w-6xl px-4"><QueFaire /></section>
      <section className="mx-auto max-w-6xl px-4 pt-24">
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Quatre piles, pas une de plus</h2>
        <div className="mt-9 grid gap-5 lg:grid-cols-5">{PILES.map(([t, d, c], i) => <div key={t} className={`monte rounded-[2rem] p-7 sm:p-9 ${c} ${i % 3 ? "lg:col-span-2" : "lg:col-span-3"}`}><h3 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{t}</h3><p className="mt-4 max-w-lg">{d}</p></div>)}</div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Par où commencer ?</h2>
        <ol className="mt-9 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">{ORDRE.map(([t, d], i) => <li key={t} className="monte border-t-8 border-[#FF7417] pt-5"><span aria-hidden="true" className="text-7xl font-extrabold leading-none tracking-tighter">{i + 1}</span><h3 className="mt-4 text-2xl font-extrabold tracking-tight">{t}</h3><p className="mt-2">{d}</p></li>)}</ol>
        <p className="mt-12">Une fois le tri fini, <Link href="/calculateur-volume" className={lien}>calculez votre volume</Link> avec ce qui reste vraiment.</p>
        <h2 className={`mt-14 ${titre2}`}>Meubles et appareils&nbsp;: qui les reprend ?</h2>
        <p className="mt-4 max-w-4xl">Vous achetez un appareil électrique neuf ? Le magasin doit reprendre l&apos;ancien gratuitement. Les petits appareils peuvent aussi être déposés, sans achat, dans les magasins spécialisés de plus de 400 m².</p>
        <p className="mt-4 max-w-4xl">Pour un meuble, certains magasins le reprennent, mais pas tous. Sinon, il y a la déchèterie, ou le service des encombrants si votre commune en a un. Prenez rendez-vous tôt.</p>
        <p className="mt-10 border-t border-slate-300 pt-5 text-base">Sources de l&apos;ADEME, consultées le 29 décembre 2026 : <a href="https://quefairedemesdechets.ademe.fr/categories/petit-electromenager/" className={lien}>petit électroménager</a> (page mise à jour le 8 septembre 2026) et <a href="https://quefairedemesdechets.ademe.fr/categories/meubles/" className={lien}>meubles</a> (17 mars 2026).</p>
      </section>
    </PageConseil>
  );
}
