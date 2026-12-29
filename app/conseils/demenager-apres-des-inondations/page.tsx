import Link from "next/link";
import { ListeACocher } from "../../../components/ListeACocher";
import { MaisonEnCoupe } from "../../../components/MaisonEnCoupe";
import { FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo } from "../../../components/PageConseil";
import { publiables } from "../../../lib/donnees-verifiees";
import { APPEL_NOUVEAU_DEPART, PAGES_EN_ATTENTE } from "../../../lib/pages-conseils";

const page = PAGES_EN_ATTENTE.inondations;
export const metadata = metadataConseil(page);

const REPERES = publiables("catnat-declaration", "catnat-franchise", "catnat-provision");
const [POPULATION] = publiables("inondation-population");
const ORDRE = [
  ["L'alerte", "Suivez les consignes de la mairie et la carte Vigicrues. Coupez le gaz et l'électricité si vous pouvez le faire sans danger. Ne prenez pas la voiture : 30 cm d'eau suffisent à l'emporter."],
  ["Les preuves", "Photographiez chaque pièce et chaque objet. Faites une liste chiffrée, avec les factures ou d'anciennes photos."],
  ["L'assureur", "Déclarez par lettre recommandée. Gardez les objets abîmés : ils servent de preuve."],
  ["Le logement", "S'il est devenu inhabitable, demandez à l'assureur ce qu'il prend en charge pour vous loger."],
];
const CHOIX = [
  ["Rester", "Si l'eau est venue une seule fois, si l'étage est sûr et si la commune fait des travaux. Demandez un diagnostic du logement.", "bg-[#CFEDEE]"],
  ["Réparer autrement", "Prises plus hautes, sol qui sèche vite, réserves à l'étage. Parlez-en avant les travaux, pas après.", "bg-[#0B4FA8] text-white"],
  ["Partir", "Si l'eau revient, si une personne fragile vit au rez-de-chaussée, ou si l'inquiétude ne vous quitte plus.", "bg-[#06183F] text-white"],
];
const VISITE = ["J'ai lu l'état des risques, daté de moins de 6 mois", "J'ai cherché l'adresse sur Géorisques", "J'ai demandé si l'eau est déjà entrée, et jusqu'où", "J'ai regardé le bas des murs, la cave et le garage", "Je sais où se trouvent le tableau électrique et la chaudière", "J'ai posé la question à un voisin"];
const T2 = "text-4xl font-extrabold tracking-tight sm:text-5xl";
const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";

export default function InondationsPage() {
  return (
    <PageConseil page={page} moderne appel={APPEL_NOUVEAU_DEPART}
      liens={[{ href: "/conseils/devis-demenagement-en-ligne", label: "Obtenir un devis de déménagement en ligne" }, { href: "/conseils/trier-avant-de-demenager", label: "Trier avant de déménager" }, { href: "/conseils/preavis-et-etat-des-lieux", label: "Préavis et état des lieux" }]}
      haut={
        <section className="overflow-hidden bg-[#06245A] bg-[radial-gradient(circle_at_90%_100%,#0E8A93_0%,transparent_50%),linear-gradient(165deg,#06183F,#0B4FA8)] pb-44 pt-8 text-white">
          <div className="mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <div>
                <h1 className="text-[clamp(2.1rem,11.4vw,3.2rem)] font-extrabold leading-[0.98] tracking-tight sm:text-6xl">Inondations à répétition&nbsp;: <span className="text-[#8FF0EC]">rester, réparer ou déménager&nbsp;?</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">Rien ne vous oblige à décider dans l&apos;urgence. D&apos;abord la sécurité et l&apos;assurance. Ensuite, on regarde calmement si ce logement est encore le bon, et comment vérifier le suivant.</p>
                <p className="mt-6 max-w-xl rounded-2xl bg-white p-4 text-lg font-bold text-[#06245A]">En danger maintenant ? Montez à l&apos;étage et appelez le 112 ou le 18.</p>
                <div className="mt-5"><MisAJour page={page} /></div>
              </div>
              <Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 510px" className="rounded-[2.5rem] shadow-[0_50px_90px_-30px_rgba(0,0,0,.6)]" />
            </div>
          </div>
        </section>
      }>
      <section className="mx-auto -mt-28 max-w-6xl px-4"><MaisonEnCoupe /><p className="mx-auto mt-8 max-w-5xl text-base">Exemple pour s&apos;organiser au calme, avant une alerte. Ce n&apos;est pas une prévision. Quand l&apos;eau arrive, ne descendez jamais à la cave.</p></section>
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className={T2}>Dans quel ordre agir</h2>
        <ol className="mt-9 border-l-4 border-[#0E8A93]">{ORDRE.map(([t, d]) => <li key={t} className="monte relative pb-9 pl-8 last:pb-0"><span aria-hidden="true" className="absolute -left-[14px] top-1.5 h-6 w-6 rounded-full border-4 border-white bg-[#0E8A93]" /><h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t}</h3><p className="mt-1 max-w-3xl">{d}</p></li>)}</ol>
      </section>
      {REPERES.length > 0 && <section className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className={T2}>Catastrophe naturelle : les repères</h2>
        <p className="mt-4 max-w-3xl">L&apos;assurance habitation multirisque couvre les catastrophes naturelles, mais seulement si un arrêté reconnaît la commune.</p>
        <dl className="mt-9 grid gap-5 md:grid-cols-3">{REPERES.map((d, i) => <div key={d.id} className={`monte flex flex-col-reverse justify-end rounded-[2rem] p-8 ${["bg-[#06245A] text-white", "bg-[#8FF0EC]", "bg-[#E6F3FA]"][i % 3]}`}><dt className="mt-3">{d.label}</dt><dd className="text-5xl font-extrabold tracking-tight">{d.value} {d.unit}</dd></div>)}</dl>
        <p className="mt-6 text-base">Source : <a href={REPERES[0].sourceUrl} className={lien}>{REPERES[0].source}</a>, consultée le 29 décembre 2026. Règles de métropole. Votre contrat peut prévoir mieux.</p>
      </section>}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className={T2}>Rester, réparer ou partir ?</h2>
        <div className="mt-9 grid gap-5 lg:grid-cols-3">{CHOIX.map(([t, d, c]) => <div key={t} className={`monte rounded-[2rem] p-8 ${c}`}><h3 className="text-3xl font-extrabold tracking-tight">{t}</h3><p className="mt-3">{d}</p></div>)}</div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className={T2}>Vérifier le prochain logement</h2>
        <div className="mt-6 grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.35fr]">
          <div>
            {POPULATION && <p><strong className="block text-6xl font-extrabold tracking-tighter">{POPULATION.value} {POPULATION.unit}</strong>{POPULATION.label} ({POPULATION.source}, {POPULATION.year}). Une adresse exposée n&apos;est donc pas rare. Ce qui compte, c&apos;est de le savoir avant de signer.</p>}
            <ul className="mt-5"><li><a href="https://www.georisques.gouv.fr/" className={`inline-block py-2 ${lien}`}>Chercher une adresse sur Géorisques</a></li><li><a href={`${SP}F12239`} className={`inline-block py-2 ${lien}`}>Comprendre l&apos;état des risques</a></li><li><a href="https://www.vigicrues.gouv.fr/" className={`inline-block py-2 ${lien}`}>Suivre les crues sur Vigicrues</a></li></ul>
          </div>
          <ListeACocher items={VISITE} fini="Vous pouvez décider en connaissance de cause." />
        </div>
        <p className="mt-10 max-w-4xl">Vous partez ? Séparez ce qui a pris l&apos;eau du reste, et <Link href="/conseils/trier-avant-de-demenager" className={lien}>triez avec l&apos;accord de l&apos;assureur</Link>. Dites-le aussi au déménageur : un meuble humide ne se charge pas comme un meuble sec.</p>
        <p className="mt-10 border-t border-slate-300 pt-5 text-base">Autres sources, consultées le 29 décembre 2026 : <a href="https://www.georisques.gouv.fr/me-preparer-me-proteger/que-faire-en-cas-d-inondation" className={lien}>que faire en cas d&apos;inondation</a> (Géorisques) et <a href={`${SP}F12239`} className={lien}>état des risques</a> (Service Public, vérifiée le 16 décembre 2026).</p>
      </section>
    </PageConseil>
  );
}
