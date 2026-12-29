import { BoutonDevis, FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo } from "../../../components/PageConseil";
import { Relief } from "../../../components/Relief";
import { StudioAMeubler, type Objet } from "../../../components/StudioAMeubler";
import { PIECES } from "../../../lib/meubles";
import { PAGES_CONSEILS } from "../../../lib/pages-conseils";

const page = PAGES_CONSEILS.premier;
export const metadata = metadataConseil(page);

const NOMS: [string, string, number?][] = [["lit1", "Lit simple"], ["carton", "10 cartons", 10], ["bureau", "Bureau"], ["siege", "Fauteuil de bureau"], ["commode", "Commode"], ["tele", "Télévision"], ["basse", "Table basse"], ["canape2", "Canapé 2 places"], ["frigo", "Réfrigérateur"], ["lavelinge", "Lave-linge"], ["micro", "Micro-ondes"]];
// Mêmes volumes que le calculateur du site.
const VOLUMES = new Map(PIECES.flatMap((p) => p.meubles).map((m) => [m.id as string, m.v as number]));
const OBJETS: Objet[] = NOMS.map(([id, nom, n = 1]) => ({ id, nom, v: VOLUMES.get(id)! * n }));

const ETAPES = [
  ["Avant de signer", "Demandez la garantie Visale si vous n'avez pas de garant. C'est gratuit, sous conditions, et trop tard une fois le bail signé."],
  ["Le bail", "Aucun argent avant la signature. Le dépôt de garantie est limité à un mois de loyer sans les charges en location vide, deux mois en meublé."],
  ["L'assurance", "Elle est obligatoire pour le locataire. L'attestation se donne le jour des clés : sans elle, la remise peut se compliquer."],
  ["Les clés", "Photographiez tout pendant l'état des lieux. Un défaut oublié ? Vous avez 10 jours pour demander à le faire ajouter."],
  ["L'APL", "Faites la demande à la Caf dès l'entrée. Le droit commence le mois qui suit la demande : chaque mois perdu compte."],
];
const KIT = ["Ampoules et multiprise", "Papier toilette et savon", "Draps, couette, serviette", "Tournevis et ciseaux", "Une casserole, un couvert", "Chargeur, bail, attestation"];
const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const SOURCES = [["F33453", "garantie Visale", "23 janvier 2026"], ["F1169", "dossier du locataire", "10 avril 2025"], ["F31269", "dépôt de garantie", "9 juin 2026"], ["F31300", "assurance", "16 avril 2025"], ["F31270", "état des lieux d'entrée", "10 mars 2026"], ["F12006", "APL", "1er juillet 2026"]];
const T2 = "text-4xl font-extrabold tracking-tight sm:text-5xl";

export default function PremierPage() {
  return (
    <PageConseil page={page} moderne
      liens={[{ href: "/conseils/prix-demenagement", label: "Combien coûte un déménagement ?" }, { href: "/conseils/combien-de-cartons", label: "Combien de cartons prévoir ?" }, { href: "/conseils/quel-camion-pour-demenager", label: "Quel camion pour déménager ?" }]}
      haut={
        <section className="overflow-hidden bg-[#D3E6FF] bg-[radial-gradient(circle_at_75%_30%,#FFFFFF_0%,transparent_45%),linear-gradient(120deg,#A9CCFF,#F0F7FF)] pb-44 pt-8">
          <div className="mx-auto max-w-7xl px-4">
            <FilAriane page={page} />
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
              <div>
                <h1 className="text-[clamp(2.1rem,11.4vw,3.2rem)] font-extrabold leading-[0.96] tracking-tight sm:text-7xl">Premier déménagement<span className="mt-3 block text-[0.55em] leading-tight text-[#0038A8]">réussir son premier chez-soi</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">Un premier logement, c&apos;est peu de meubles mais beaucoup de premières fois. Voici l&apos;ordre des choses, ce que vous avez le droit de refuser, et de quoi choisir ce que vous emportez.</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
              </div>
              <Relief><Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 650px" className="rounded-[2.5rem] shadow-[0_50px_90px_-35px_rgba(18,50,107,.7)]" /></Relief>
            </div>
          </div>
        </section>
      }>
      <section className="mx-auto -mt-28 max-w-7xl px-4"><StudioAMeubler objets={OBJETS} /></section>
      <section className="pt-24">
        <div className="mx-auto max-w-7xl px-4"><h2 className={T2}>Cinq étapes, dans cet ordre</h2></div>
        <ol tabIndex={0} aria-label="Les cinq étapes" className="mx-auto mt-9 flex max-w-7xl snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-5 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {ETAPES.map(([t, d], i) => <li key={t} className={`w-[17rem] shrink-0 snap-start rounded-[2rem] p-6 lg:w-auto ${["bg-[#12326B] text-white", "bg-[#1B5BE0] text-white", "bg-[#A9CCFF]", "bg-[#FFD9B5]", "bg-[#FF8F33] text-[#06183F]"][i]}`}><span aria-hidden="true" className="text-7xl font-extrabold leading-none tracking-tighter">{i + 1}</span><h3 className="mt-5 text-2xl font-extrabold tracking-tight">{t}</h3><p className="mt-2 text-base leading-relaxed">{d}</p></li>)}
        </ol>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-9 rounded-[2.5rem] bg-[#06183F] p-7 text-white sm:p-12 lg:grid-cols-[1fr_1.5fr] lg:items-center">
          <div><h2 className={T2}>Le sac du premier soir</h2><p className="mt-4">Il reste avec vous, pas dans le camion. Le magasin sera fermé quand vous chercherez une ampoule.</p></div>
          <ul className="grid gap-3 sm:grid-cols-2">{KIT.map((k) => <li key={k} className="lueur monte rounded-2xl px-5 py-4 text-xl font-bold ring-2 ring-[#1B4791]">{k}</li>)}</ul>
        </div>
        <p className="mt-12 border-t border-slate-300 pt-5 text-base">Sources : Service Public, consulté le 29 décembre 2026. {SOURCES.map(([f, t, d], i) => <span key={f}>{i > 0 && ", "}<a href={SP + f} className={lien}>{t}</a> (vérifiée le {d})</span>)}.</p>
      </section>
    </PageConseil>
  );
}
