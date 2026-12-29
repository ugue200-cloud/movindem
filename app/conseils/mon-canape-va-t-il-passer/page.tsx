import Link from "next/link";
import { BoutonDevis, FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo } from "../../../components/PageConseil";
import { PassageMeuble } from "../../../components/PassageMeuble";
import { Relief } from "../../../components/Relief";
import { PAGES_CONSEILS } from "../../../lib/pages-conseils";

const page = PAGES_CONSEILS.canape;
export const metadata = metadataConseil(page);

const MESURES = [
  ["Le canapé", "Longueur, profondeur et hauteur, aux points qui dépassent le plus. Notez aussi la hauteur sans les pieds."],
  ["La porte", "Le passage libre, porte ouverte à fond. La poignée et l'épaisseur de la porte mangent plusieurs centimètres."],
  ["Le couloir", "Au plus étroit : radiateur, compteur, meuble à chaussures. C'est là que le canapé doit tourner."],
  ["L'escalier et l'ascenseur", "La largeur entre le mur et la rampe, la hauteur sous plafond dans le virage, puis la cabine et sa porte."],
];
const GAGNER = [["Les pieds", "Ils se dévissent souvent à la main.", "5 à 15 cm"], ["Les coussins", "Assises et dossiers partent dans un sac.", "Plus souple"], ["La porte", "Sortie de ses gonds, elle libère son épaisseur.", "3 à 5 cm"]];
const T2 = "text-4xl font-extrabold tracking-tight sm:text-5xl";

export default function CanapePage() {
  return (
    <PageConseil page={page} moderne
      liens={[{ href: "/conseils/prix-demenagement", label: "Combien coûte un déménagement ?" }, { href: "/services/monte-meubles", label: "Notre monte-meubles, jusqu'au 9e étage" }, { href: "/conseils/erreurs-a-eviter", label: "Les 10 erreurs à éviter" }]}
      haut={
        <section className="overflow-hidden bg-[#0B1E4F] bg-[linear-gradient(rgb(127_178_255/.13)_1px,transparent_1px),linear-gradient(90deg,rgb(127_178_255/.13)_1px,transparent_1px),radial-gradient(circle_at_80%_20%,#1B5BE0_0%,transparent_50%)] bg-[size:32px_32px,32px_32px,auto] pb-44 pt-8 text-white">
          <div className="mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
              <div>
                <h1 className="text-[clamp(2.4rem,13vw,3.6rem)] font-extrabold leading-[0.95] tracking-tight sm:text-7xl">Mon canapé <span className="text-[#FFA45C]">va-t-il passer&nbsp;?</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">La largeur de la porte ne suffit pas. Le plus souvent, un canapé se bloque en tournant dans le couloir. Prenez un mètre, entrez vos mesures et regardez-le passer, ou non.</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
              </div>
              <Relief><Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 580px" className="rounded-[2.5rem] shadow-[0_50px_90px_-30px_rgba(0,0,0,.75)]" /></Relief>
            </div>
          </div>
        </section>
      }>
      <section className="mx-auto -mt-28 max-w-6xl px-4"><PassageMeuble />
        <p className="mx-auto mt-8 max-w-5xl text-base">Estimation prudente&nbsp;: virage à angle droit au bout du couloir, plafond à 2,50 m. L&apos;escalier n&apos;est pas compté.</p>
      </section>
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className={T2}>Où poser le mètre</h2>
        <dl className="mt-9 grid gap-x-12 md:grid-cols-2">{MESURES.map(([t, d]) => <div key={t} className="monte border-t-4 border-[#1B5BE0] py-6"><dt className="text-3xl font-extrabold tracking-tight">{t}</dt><dd className="mt-2">{d}</dd></div>)}</dl>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className={T2}>Gagner les derniers centimètres</h2>
        <div className="mt-9 grid gap-5 md:grid-cols-3">{GAGNER.map(([t, d, g], i) => <div key={t} className={`monte rounded-[2rem] p-8 ${["bg-[#0B1E4F] text-white", "bg-[#FF7A1A] text-[#06183F]", "bg-[#CFE0FF]"][i]}`}><p className="text-4xl font-extrabold tracking-tight">{g}</p><h3 className="mt-6 text-2xl font-extrabold">{t}</h3><p className="mt-1">{d}</p></div>)}</div>
        <p className="mt-5 text-base">Ces gains sont des ordres de grandeur : mesurez sur votre meuble.</p>
        <div className="mt-14 grid gap-6 rounded-[2.5rem] bg-[#E4ECFF] p-7 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div><h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Et s&apos;il ne passe vraiment pas&nbsp;?</h2><p className="mt-3">Par la fenêtre, le meuble évite le couloir, l&apos;escalier et l&apos;ascenseur. Il faut une ouverture assez grande, de la place dans la rue et souvent l&apos;accord de la mairie. Comptez ce délai avant de fixer la date.</p></div>
          <ul className="space-y-1"><li><Link href="/services/monte-meubles" className={`inline-block py-2 ${lien}`}>Comment marche le monte-meubles</Link></li><li><Link href="/demenagement" className={`inline-block py-2 ${lien}`}>Les règles de votre ville</Link></li></ul>
        </div>
      </section>
    </PageConseil>
  );
}
