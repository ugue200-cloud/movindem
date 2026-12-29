import Link from "next/link";
import { DessinSecheresse } from "../../../components/DessinSecheresse";
import { ListeACocher } from "../../../components/ListeACocher";
import { FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo, BoutonDevis } from "../../../components/PageConseil";
import { SolArgile } from "../../../components/SolArgile";
import { publiables } from "../../../lib/donnees-verifiees";
import { APPEL_NOUVEAU_DEPART, PAGES_EN_ATTENTE } from "../../../lib/pages-conseils";

const page = PAGES_EN_ATTENTE.secheresse;
export const metadata = metadataConseil(page);

const CARTE = publiables("argile-maisons", "argile-territoire");
const [FRANCHISE] = publiables("catnat-franchise-secheresse");
const [DELAI] = publiables("catnat-declaration");
const ORDRE = [
  ["Gardez des preuves", "Photos avec une règle à côté, date, pièce par pièce. Refaites-les chaque mois : on voit si la fissure avance."],
  ["Prévenez l'assureur et la mairie", "C'est la commune qui demande la reconnaissance de catastrophe naturelle, généralement dans les 24 mois."],
  ["Faites chercher la cause", "Sol, fuite, arbre proche, défaut de construction : la réparation dépend de la réponse."],
  ["Décidez ensuite", "Avec un avis écrit et un devis de réparation, le choix devient plus simple."],
];
const VISITE = ["J'ai cherché l'adresse sur Géorisques", "J'ai lu l'état des risques, daté de moins de 6 mois", "J'ai regardé les murs dehors, surtout près des portes et des fenêtres", "Les portes et les fenêtres ferment bien", "J'ai demandé si la maison a déjà été réparée", "J'ai demandé s'il existe une étude de sol"];
const T2 = "text-4xl font-extrabold tracking-tight sm:text-5xl";
const SP = "https://www.service-public.gouv.fr/particuliers/";

export default function SecheressePage() {
  return (
    <PageConseil page={page} moderne appel={APPEL_NOUVEAU_DEPART}
      liens={[{ href: "/conseils/demenager-apres-des-inondations", label: "Inondations : rester, réparer ou déménager" }, { href: "/conseils/demenager-pour-reduire-son-cout-de-vie", label: "Déménager pour vivre moins cher" }, { href: "/conseils/devis-demenagement-en-ligne", label: "Obtenir un devis de déménagement en ligne" }]}
      haut={
        <section className="relative overflow-hidden bg-[#2A1408] bg-[radial-gradient(circle_at_90%_5%,#C96A14_0%,transparent_48%),radial-gradient(circle_at_0%_100%,#0E8A93_0%,transparent_40%),linear-gradient(160deg,#1C0D05,#4A2208)] pb-44 pt-8 text-white">
          <p aria-hidden="true" className="filigrane pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[19vw]">MOVINDEM</p>
          <div className="relative mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <div>
                <h1 className="text-[clamp(2.1rem,11.4vw,3.2rem)] font-extrabold leading-[0.98] tracking-tight sm:text-6xl">Sécheresse et maison fissurée&nbsp;: <span className="text-[#FFC27A]">rester ou partir&nbsp;?</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">Une fissure fait peur, mais elle ne veut pas toujours dire qu&apos;il faut partir. On comprend d&apos;abord, on fait les démarches, puis on décide.</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
              </div>
              <Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 510px" className="rounded-[2.5rem] shadow-[0_50px_90px_-30px_rgba(0,0,0,.8)]" />
            </div>
          </div>
        </section>
      }>
      <section className="mx-auto -mt-28 max-w-6xl px-4"><DessinSecheresse /></section>
      <p className="mx-auto mt-10 max-w-5xl px-4"><strong>Un mur penche, une porte se bloque d&apos;un coup, une fissure s&apos;ouvre vite&nbsp;?</strong> Sortez, et appelez les pompiers au 18 ou au 112.</p>
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:pt-20"><SolArgile /></section>
      {CARTE.length > 0 && <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
        <h2 className={T2}>Beaucoup de maisons sont concernées</h2>
        <dl className="mt-9 grid gap-5 md:grid-cols-[1.4fr_1fr]">{CARTE.map((c, i) => <div key={c.id} className={`monte flex flex-col-reverse justify-end rounded-[2rem] p-8 sm:p-10 ${i ? "bg-[#0E6A71] text-white" : "bg-[#FFC27A] text-[#2A1408]"}`}><dt className="mt-3 text-xl leading-snug">{c.label}.</dt><dd className="text-5xl font-extrabold tracking-tighter sm:text-6xl">{c.value} {c.unit}</dd></div>)}</dl>
        <p className="mt-6 text-base">Source : <a href={CARTE[0].sourceUrl} className={lien}>{CARTE[0].source}</a>, zones moyennes et fortes. Être dans une zone ne veut pas dire que la maison va se fissurer.</p>
      </section>}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
        <h2 className={T2}>Quoi faire, dans l&apos;ordre</h2>
        <ol className="mt-9 grid gap-x-12 gap-y-10 sm:grid-cols-2">{ORDRE.map(([t, x], i) => <li key={t} className="monte grid grid-cols-[4.5rem_1fr]"><span aria-hidden="true" className="text-7xl font-extrabold leading-[0.8] tracking-tighter text-[#B8430A]">{i + 1}</span><div><h3 className="text-2xl font-extrabold tracking-tight">{t}</h3><p className="mt-2">{x}</p></div></li>)}</ol>
        {FRANCHISE && DELAI && <p className="mt-10 max-w-4xl">À retenir : <strong>{DELAI.value} {DELAI.unit}</strong> au plus après la publication de l&apos;arrêté pour déclarer, et <strong>{FRANCHISE.value} {FRANCHISE.unit}</strong> qui {FRANCHISE.label}. Source : <a href={FRANCHISE.sourceUrl} className={lien}>{FRANCHISE.source}</a>.</p>}
      </section>
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
        <div className="rounded-[2.5rem] bg-[#0B2350] p-7 text-white sm:p-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Une aide pour éviter les fissures</h2>
          <p className="mt-4 max-w-3xl">L&apos;État teste une aide pour un diagnostic et des travaux de prévention. Elle s&apos;adresse aux propriétaires qui habitent leur maison, en zone d&apos;exposition forte, sous conditions de ressources.</p>
          <p className="mt-4 max-w-3xl"><strong>Onze départements :</strong> Allier, Alpes-de-Haute-Provence, Dordogne, Gers, Indre, Lot-et-Garonne, Meurthe-et-Moselle, Nord, Puy-de-Dôme, Tarn et Tarn-et-Garonne.</p>
          <p className="mt-5"><a href={`${SP}actualites/A18807`} className="font-bold underline underline-offset-4">Voir les conditions sur Service Public</a> (mise à jour du 8 juillet 2026).</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <h2 className={T2}>Avant d&apos;acheter la prochaine</h2>
        <div className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.35fr]">
          <div><p>Une maison sans fissure visible peut être sur de l&apos;argile. Le savoir avant de signer évite les mauvaises surprises.</p>
            <ul className="mt-5"><li><a href="https://www.georisques.gouv.fr/" className={`inline-block py-2 ${lien}`}>Chercher une adresse sur Géorisques</a></li><li><a href={`${SP}vosdroits/F12239`} className={`inline-block py-2 ${lien}`}>Comprendre l&apos;état des risques</a></li></ul></div>
          <ListeACocher items={VISITE} fini="Vous savez sur quel sol vous mettez les pieds." />
        </div>
        <p className="mt-10 max-w-4xl">Vous partez&nbsp;? <Link href="/conseils/trier-avant-de-demenager" className={lien}>Triez avant le devis</Link> : le volume compte beaucoup dans le prix. MOVINDEM peut confier une partie du travail à un déménageur partenaire.</p>
        <p className="mt-10 border-t border-slate-300 pt-5 text-base">Pages consultées le 29 décembre 2026. Autre source : <a href="https://www.georisques.gouv.fr/que-faire-en-cas-de-fissures-sur-mon-habitation-0" className={lien}>que faire en cas de fissures</a> (Géorisques, 24 août 2022).</p>
      </section>
    </PageConseil>
  );
}
