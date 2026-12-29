import Link from "next/link";
import { CarteFraicheur } from "../../../components/CarteFraicheur";
import { DessinChaleur } from "../../../components/DessinChaleur";
import { ListeACocher } from "../../../components/ListeACocher";
import { BoutonDevis, FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo } from "../../../components/PageConseil";
import { publiables } from "../../../lib/donnees-verifiees";
import { APPEL_NOUVEAU_DEPART, PAGES_EN_ATTENTE } from "../../../lib/pages-conseils";

const page = PAGES_EN_ATTENTE.chaleur;
export const metadata = metadataConseil(page);

const CHIFFRES = publiables("chaleur-logement", "chaleur-vagues");
const VISITE = ["Il y a des volets ou des stores à l'extérieur", "Le toit est isolé, surtout au dernier étage", "Les fenêtres donnent sur deux côtés", "Il y a des arbres ou de l'ombre autour", "On peut ouvrir la nuit sans trop de bruit", "J'ai demandé aux voisins comment se passe l'été"];
const APRES = [["Le travail", "Un poste signé, ou un télétravail écrit."], ["Les écoles", "Une place dans la bonne classe, et le trajet."], ["Les soins", "Un médecin qui accepte de nouveaux patients."], ["Les autres risques", "Inondation, sécheresse, tempête : cherchez l'adresse sur Géorisques."]];
const DEPART = [["Tôt", "Demandez un chargement le matin."], ["Léger", "Triez avant : moins de cartons, moins d'effort."], ["Au frais", "Plantes, bougies et médicaments voyagent avec vous."]];
const T2 = "text-4xl font-extrabold tracking-tight sm:text-5xl";

export default function ChaleurPage() {
  return (
    <PageConseil page={page} moderne appel={APPEL_NOUVEAU_DEPART}
      liens={[{ href: "/conseils/demenager-pour-reduire-son-cout-de-vie", label: "Déménager pour vivre moins cher" }, { href: "/conseils/demenager-apres-des-inondations", label: "Inondations : rester, réparer ou déménager" }, { href: "/services/longue-distance", label: "Le déménagement longue distance" }]}
      haut={
        <section className="relative overflow-hidden bg-[#1A0B1E] bg-[radial-gradient(circle_at_88%_8%,#FF6200_0%,transparent_46%),radial-gradient(circle_at_0%_100%,#0E8A93_0%,transparent_42%),linear-gradient(160deg,#120A24,#3A1230)] pb-44 pt-8 text-white">
          <p aria-hidden="true" className="filigrane pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[19vw]">MOVINDEM</p>
          <div className="relative mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <div>
                <h1 className="text-[clamp(2.1rem,11.4vw,3.2rem)] font-extrabold leading-[0.98] tracking-tight sm:text-6xl">Déménager pour fuir la chaleur&nbsp;: <span className="text-[#FFB27A]">que vérifier avant&nbsp;?</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">Trop chaud chez vous l&apos;été ? Changer de ville peut aider, à condition de regarder aussi le logement, le loyer, les études et le travail.</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
              </div>
              <Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 510px" className="rounded-[2.5rem] shadow-[0_50px_90px_-30px_rgba(0,0,0,.8)]" />
            </div>
          </div>
        </section>
      }>
      <section className="mx-auto -mt-28 max-w-6xl px-4"><DessinChaleur /></section>
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:pt-24">
        <div className="mx-auto max-w-6xl">
          <h2 className={T2}>Moins chaud, moins cher, avec des études&nbsp;: où regarder&nbsp;?</h2>
          <p className="mb-8 mt-4 max-w-3xl">Glissez le bouton sous la carte. Les villes qui dépassent rarement 30 °C s&apos;allument, avec leur loyer et leur nombre d&apos;étudiants.</p>
        </div>
        <CarteFraicheur />
        <div className="mx-auto mt-8 max-w-6xl text-base">
          <p className="max-w-4xl"><strong>Ce n&apos;est pas un classement.</strong> Les jours chauds sont des moyennes de 1991 à 2020 : les étés récents sont souvent plus chauds. Une ville moins chaude peut avoir d&apos;autres risques, comme les tempêtes ou les inondations.</p>
          <p className="mt-3 max-w-4xl">Sources, relevées le 29 décembre 2026 : <a href="https://donneespubliques.meteofrance.fr/?fond=produit&id_produit=117&id_rubrique=39" className={lien}>fiches climat de Météo-France</a>, <a href="https://www.data.gouv.fr/datasets/carte-des-loyers-indicateurs-de-loyers-dannonce-par-commune-en-2025" className={lien}>carte des loyers 2025</a> (appartements, charges comprises, estimations) et <a href="https://data.enseignementsup-recherche.gouv.fr/explore/dataset/fr-esr-atlas_regional-effectifs-d-etudiants-inscrits/" className={lien}>étudiants inscrits en 2025-2026</a>, arrondis au millier.</p>
        </div>
      </section>
      {CHIFFRES.length > 0 && <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
        <dl className="grid gap-5 md:grid-cols-2">{CHIFFRES.map((c, i) => <div key={c.id} className={`monte flex flex-col-reverse justify-end rounded-[2rem] p-8 sm:p-10 ${i ? "bg-[#1A0B1E] text-white" : "bg-[#FF6200] text-[#0A0E1A]"}`}><dt className="mt-3 text-xl leading-snug">{c.label}.<span className="mt-3 block text-base">Source : <a href={c.sourceUrl} className="font-bold underline underline-offset-4">{c.source}</a></span></dt><dd className="text-7xl font-extrabold tracking-tighter">{c.value}{c.unit && ` ${c.unit}`}</dd></div>)}</dl>
      </section>}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
        <h2 className={T2}>Le logement compte autant que la ville</h2>
        <div className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.35fr]">
          <div><p>Dans la même rue, deux logements peuvent être très différents l&apos;été. Visitez l&apos;après-midi si vous pouvez, et cochez ce que vous voyez.</p><p className="mt-5">Chez vous, dès maintenant : fermez les volets le jour, aérez la nuit, buvez régulièrement de l&apos;eau et évitez les gros efforts. Ce sont les <a href="https://sante.gouv.fr/les-recommandations-en-cas-de-vague-de-chaleur" className={lien}>conseils du ministère de la Santé</a>.</p></div>
          <ListeACocher items={VISITE} fini="Ce logement est bien parti pour l'été." />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
        <h2 className={T2}>Et le reste de la vie&nbsp;?</h2>
        <dl className="mt-8 grid gap-x-12 sm:grid-cols-2">{APRES.map(([t, d]) => <div key={t} className="monte border-t-4 border-[#0E8A93] py-6"><dt className="text-2xl font-extrabold tracking-tight">{t}</dt><dd className="mt-1">{d}</dd></div>)}</dl>
        <p className="mt-2"><a href="https://www.georisques.gouv.fr/" className={lien}>Chercher une adresse sur Géorisques</a></p>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="rounded-[2.5rem] bg-[#FFF1E6] p-7 sm:p-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Déménager quand il fait chaud</h2>
          <dl className="mt-6 grid gap-6 md:grid-cols-3">{DEPART.map(([t, d]) => <div key={t}><dt className="text-3xl font-extrabold tracking-tight text-[#B8430A]">{t}</dt><dd className="mt-1">{d}</dd></div>)}</dl>
          <p className="mt-6 max-w-3xl">Commencez par <Link href="/conseils/trier-avant-de-demenager" className={lien}>trier vos affaires</Link>. MOVINDEM peut confier une partie du travail à un déménageur partenaire.</p>
        </div>
      </section>
    </PageConseil>
  );
}
