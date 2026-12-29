import { Constellation } from "../../../components/Constellation";
import { BoutonDevis, FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo } from "../../../components/PageConseil";
import { PAGES_CONSEILS } from "../../../lib/pages-conseils";

const page = PAGES_CONSEILS.apres;
export const metadata = metadataConseil(page);

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits/";
const DELAIS = [
  ["8 jours", "L'école", "Pour inscrire un enfant de plus de 3 ans après le changement de domicile."],
  ["15 jours", "L'assurance", "Locataire, prévenez l'assureur de l'ancien logement par lettre recommandée. Le contrat peut s'arrêter, ou suivre si l'assureur accepte."],
  ["1 mois", "La carte grise", "La démarche se fait en ligne ou chez un professionnel habilité. En retard, vous risquez une amende de 135 €."],
  ["3 mois", "Le titre de séjour", "Avec une carte de plus d'un an, la déclaration est gratuite et se fait en ligne."],
];
const MAISON = [["Relevez les compteurs", "Eau, gaz, électricité : une photo de chaque, le jour de l'entrée et celui de la sortie."], ["Vérifiez les meubles", "Un dégât découvert en déballant se signale tout de suite, par écrit et avec des photos."], ["Testez la sécurité", "Détecteur de fumée, coupure d'eau, tableau électrique : repérez-les avant d'en avoir besoin."]];
const SOURCES = [["R11193", "déclaration de changement d'adresse", "17 décembre 2026"], ["F12118", "carte grise", "6 mars 2026"], ["F10827", "assurance habitation", "2 mai 2025"], ["F1881", "école", "23 septembre 2025"], ["F35807", "titre de séjour", "1er mai 2026"], ["F1372", "listes électorales", "20 novembre 2026"], ["F14128", "je déménage en France", "9 juillet 2024"]];
const T2 = "text-4xl font-extrabold tracking-tight sm:text-5xl";

export default function ApresPage() {
  return (
    <PageConseil page={page} moderne
      liens={[{ href: "/conseils/devis-demenagement-en-ligne", label: "Obtenir un devis de déménagement en ligne" }, { href: "/conseils/liste-demenagement", label: "La liste semaine par semaine" }, { href: "/conseils/preavis-et-etat-des-lieux", label: "Préavis et état des lieux" }]}
      haut={
        <section className="overflow-hidden bg-[#FFF4EC] bg-[radial-gradient(circle_at_100%_0%,#FF8A3D_0%,transparent_46%),radial-gradient(circle_at_0%_100%,#C9D9FF_0%,transparent_45%)] pb-44 pt-8">
          <div className="mx-auto max-w-7xl px-4">
            <FilAriane page={page} />
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
              <div>
                <h1 className="text-[clamp(2.1rem,11.4vw,3.2rem)] font-extrabold leading-[0.98] tracking-tight sm:text-6xl">Après le déménagement&nbsp;: les démarches à ne pas oublier</h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">Les cartons sont posés, mais votre ancienne adresse est encore partout. Une bonne partie se règle en ligne, en une seule fois. Le reste a des délais précis.</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
              </div>
              <Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 660px" className="rounded-[2.5rem] shadow-[0_50px_90px_-35px_rgba(6,36,90,.6)]" />
            </div>
          </div>
        </section>
      }>
      <section className="mx-auto -mt-28 max-w-7xl px-4"><Constellation /></section>
      <section className="mx-auto max-w-6xl px-4 pt-24">
        <div className="grid gap-8 rounded-[2.5rem] bg-[#0038A8] bg-[linear-gradient(110deg,#0038A8,#1B5BE0)] p-7 text-white sm:p-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <h2 className={T2}>Une déclaration, plusieurs organismes</h2>
          <div><p>Le site officiel Service Public transmet gratuitement votre nouvelle adresse aux impôts, à la Caf, à l&apos;Assurance maladie, à France Travail, à certains fournisseurs d&apos;énergie et au service des cartes grises. Préparez vos identifiants avant de commencer.</p><p className="mt-4"><a href={`${SP}R11193`} className={lien}>Ouvrir le service officiel</a></p></div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className={T2}>Les délais à respecter</h2>
        <ol className="mt-9">{DELAIS.map(([n, t, d]) => <li key={t} className="monte grid gap-x-10 gap-y-2 border-t-2 border-[#FFC9A3] py-7 md:grid-cols-[17rem_15rem_1fr] md:items-baseline"><strong className="text-5xl font-extrabold tracking-tighter sm:text-6xl">{n}</strong><h3 className="text-2xl font-extrabold tracking-tight">{t}</h3><p>{d}</p></li>)}</ol>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className={T2}>Dans la maison, la première semaine</h2>
        <div className="mt-9 grid gap-5 lg:grid-cols-3">{MAISON.map(([t, d], i) => <div key={t} className={`monte rounded-[2rem] p-8 ${["bg-[#FF8A3D] text-[#06183F]", "bg-[#FFE3CF]", "bg-[#06183F] text-white"][i]}`}><h3 className="text-3xl font-extrabold tracking-tight">{t}</h3><p className="mt-3">{d}</p></div>)}</div>
        <p className="mt-12 border-t border-slate-300 pt-5 text-base">Sources : Service Public, consulté le 29 décembre 2026. {SOURCES.map(([f, t, d], i) => <span key={f}>{i > 0 && ", "}<a href={SP + f} className={lien}>{t}</a> (vérifiée le {d})</span>)}.</p>
      </section>
    </PageConseil>
  );
}
