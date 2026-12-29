import Link from "next/link";
import { DessinAssurance } from "../../../components/DessinAssurance";
import { ListeACocher } from "../../../components/ListeACocher";
import { BoutonDevis, FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo } from "../../../components/PageConseil";
import { PartClimat } from "../../../components/PartClimat";
import { publiables } from "../../../lib/donnees-verifiees";
import { APPEL_NOUVEAU_DEPART, PAGES_EN_ATTENTE } from "../../../lib/pages-conseils";

const page = PAGES_EN_ATTENTE.assurances;
export const metadata = metadataConseil(page);

const CHIFFRES = publiables("assurance-hausse", "surprime-catnat");
const QUESTIONS = ["Quel est le prix avec cette adresse exacte ?", "Quelle somme reste à ma charge après un dégât ?", "La garantie catastrophes naturelles est-elle incluse ?", "Mes objets sont-ils remboursés à leur valeur neuve ?", "La cave, le garage et le jardin sont-ils couverts ?", "Le contrat commence-t-il le jour où j'ai les clés ?"];
const DATES = [["Avant de signer", "Demandez un prix à l'assureur, avec l'adresse et la surface exactes."], ["Le jour des clés", "Prévoyez un contrat qui commence ce jour-là, même si le camion passe plus tard."], ["15 jours", "Locataire, c'est le délai maximum pour prévenir l'assureur après votre départ."], ["3 mois", "Locataire, c'est le délai maximum pour demander la fin du contrat. Il s'arrête 1 mois après réception du courrier."]];
const T2 = "text-4xl font-extrabold tracking-tight sm:text-5xl";
const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";

export default function AssurancesPage() {
  return (
    <PageConseil page={page} moderne appel={APPEL_NOUVEAU_DEPART}
      liens={[{ href: "/conseils/apres-demenagement-demarches", label: "Les démarches après un déménagement" }, { href: "/conseils/demenager-apres-des-inondations", label: "Inondations : rester, réparer ou déménager" }, { href: "/conseils/demenager-pour-reduire-son-cout-de-vie", label: "Déménager pour vivre moins cher" }]}
      haut={
        <section className="relative overflow-hidden bg-[#150B33] bg-[radial-gradient(circle_at_90%_5%,#7A3FF2_0%,transparent_48%),radial-gradient(circle_at_0%_100%,#B8430A_0%,transparent_40%),linear-gradient(160deg,#0B0720,#24124F)] pb-44 pt-8 text-white">
          <p aria-hidden="true" className="filigrane pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[19vw]">MOVINDEM</p>
          <div className="relative mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <div>
                <h1 className="text-[clamp(2.1rem,11.4vw,3.2rem)] font-extrabold leading-[0.98] tracking-tight sm:text-6xl">Assurance habitation en hausse&nbsp;: <span className="text-[#FFC27A]">l&apos;adresse compte-t-elle&nbsp;?</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">Oui, en partie. Une part du prix ne dépend pas de l&apos;adresse. Pour le reste, une seule bonne idée : demander le prix avant de signer.</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
              </div>
              <Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 510px" className="rounded-[2.5rem] shadow-[0_50px_90px_-30px_rgba(0,0,0,.8)]" />
            </div>
          </div>
        </section>
      }>
      <section className="mx-auto -mt-28 max-w-6xl px-4"><DessinAssurance /></section>
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:pt-20"><PartClimat /></section>
      {CHIFFRES.length > 0 && <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
        <h2 className={T2}>Pourquoi ça augmente</h2>
        <dl className="mt-9 grid gap-5 md:grid-cols-2">{CHIFFRES.map((c, i) => <div key={c.id} className={`monte flex flex-col-reverse justify-end rounded-[2rem] p-8 sm:p-10 ${i ? "bg-[#24124F] text-white" : "bg-[#FFC27A] text-[#150B33]"}`}><dt className="mt-3 text-xl leading-snug">{c.label}.<span className="mt-3 block text-base">Source : <a href={c.sourceUrl} className="font-bold underline underline-offset-4">{c.source}</a></span></dt><dd className="text-7xl font-extrabold tracking-tighter">{c.value} {c.unit}</dd></div>)}</dl>
        <p className="mt-6 max-w-4xl">Ces chiffres sont valables pour toute la France. Votre contrat peut avoir augmenté plus, ou moins.</p>
      </section>}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
        <h2 className={T2}>À demander avant de signer</h2>
        <div className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.35fr]">
          <div><p>Appelez l&apos;assureur pendant que vous hésitez encore entre deux logements. Un bon loyer peut cacher une assurance plus chère, et l&apos;inverse arrive aussi.</p><p className="mt-5">Regardez aussi les risques de l&apos;adresse sur <a href="https://www.georisques.gouv.fr/" className={lien}>Géorisques</a> : inondation, sécheresse, mouvement du sol.</p></div>
          <ListeACocher items={QUESTIONS} fini="Vous pouvez comparer deux logements pour de vrai." />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
        <h2 className={T2}>Quoi faire, et quand</h2>
        <ol className="mt-9 grid gap-x-12 gap-y-9 sm:grid-cols-2">{DATES.map(([t, x]) => <li key={t} className="monte border-l-8 border-[#7A3FF2] pl-6"><h3 className="text-3xl font-extrabold tracking-tight">{t}</h3><p className="mt-2">{x}</p></li>)}</ol>
        <p className="mt-9 max-w-4xl">Source des délais : <a href={`${SP}F10827`} className={lien}>Service Public</a>, page vérifiée le 2 mai 2025. Elle concerne les locataires. Propriétaire, demandez les délais à votre assureur.</p>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="rounded-[2.5rem] bg-[#150B33] p-7 text-white sm:p-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Un assureur refuse&nbsp;?</h2>
          <p className="mt-4 max-w-3xl">Demandez le refus par écrit, puis interrogez d&apos;autres assureurs. Si le refus vient du risque de catastrophe naturelle, un organisme peut être saisi : le Bureau central de tarification.</p>
          <p className="mt-4 max-w-3xl">Demandez-lui vite les conditions et le délai. <a href="https://www.senat.fr/rap/r23-603/r23-6035.html" className="font-bold underline underline-offset-4">Voir l&apos;explication du Sénat</a> (mai 2024).</p>
        </div>
        <p className="mt-10 max-w-4xl">Vous comparez aussi le prix du départ&nbsp;? <Link href="/conseils/devis-demenagement-en-ligne" className={lien}>Demandez un devis de déménagement</Link>. MOVINDEM peut confier une partie du travail à un déménageur partenaire.</p>
        <p className="mt-10 border-t border-slate-300 pt-5 text-base">MOVINDEM n&apos;est pas assureur et ne vend pas d&apos;assurance habitation. Cette page informe, elle ne remplace pas l&apos;avis d&apos;un professionnel. Pages consultées le 29 décembre 2026.</p>
      </section>
    </PageConseil>
  );
}
