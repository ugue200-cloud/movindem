import { CurseurAge } from "../../../components/CurseurAge";
import { BoutonDevis, FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo } from "../../../components/PageConseil";
import { PAGES_CONSEILS } from "../../../lib/pages-conseils";

const page = PAGES_CONSEILS.enfants;
export const metadata = metadataConseil(page);

const ECOLE = [
  ["L'école actuelle", "Prévenez la direction. Elle vous remet un certificat de radiation."],
  ["La nouvelle mairie", "Avec une pièce d'identité pour vous et l'enfant, et un justificatif de domicile. Elle vous donne un certificat d'inscription avec le nom de l'école."],
  ["La nouvelle école", "Apportez les deux certificats, le livret de famille et la preuve des vaccins obligatoires."],
];
const JOUR_J = [
  ["Le sac de l'enfant", "Doudou, pyjama, change, goûter, eau et un jeu. Il voyage avec vous, jamais dans le camion."],
  ["Un adulte pour lui seul", "Entre le hayon, la rue et les portes ouvertes, un enfant ne doit pas circuler au milieu des meubles."],
  ["Sa chambre d'abord", "Marquez ses cartons d'une couleur et demandez-les en premier. Il dort dans son lit dès le premier soir."],
];

export default function EnfantsPage() {
  return (
    <PageConseil page={page} moderne
      liens={[{ href: "/conseils/devis-demenagement-en-ligne", label: "Obtenir un devis de déménagement en ligne" }, { href: "/conseils/trier-avant-de-demenager", label: "Trier avant de déménager" }, { href: "/conseils/liste-demenagement", label: "La liste semaine par semaine" }]}
      haut={
        <section className="overflow-hidden bg-[radial-gradient(circle_at_85%_10%,#FF8A3D_0%,transparent_45%),radial-gradient(circle_at_10%_90%,#FFD9BD_0%,transparent_50%),linear-gradient(#FFB585,#FFE9DA)] pb-44 pt-8">
          <div className="mx-auto max-w-7xl px-4">
            <FilAriane page={page} />
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
              <div>
                <h1 className="text-[clamp(2.1rem,11.6vw,3.2rem)] font-extrabold leading-[0.98] tracking-tight sm:text-7xl">Déménager avec des enfants, sans larmes ni oubli</h1>
                <p className="mt-6 text-xl leading-relaxed">Un enfant n&apos;a pas choisi de partir. Prévenez-le tôt, donnez-lui une petite mission et gardez ses repères. Côté école, il y a trois démarches à faire.</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
              </div>
              <Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 680px" className="rounded-[2.5rem] shadow-[0_50px_90px_-35px_rgba(27,58,115,.65)]" />
            </div>
          </div>
        </section>
      }>
      <section className="mx-auto -mt-28 max-w-7xl px-4"><CurseurAge /></section>
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Changer d&apos;école en trois étapes</h2>
          <p>Après 3 ans, l&apos;enfant doit être inscrit dans les <strong>8 jours</strong> qui suivent le changement de domicile. Pour une école publique, de la maternelle au CM2 :</p>
        </div>
        <ol className="mt-10 grid gap-5 lg:grid-cols-3">
          {ECOLE.map(([t, d], i) => <li key={t} className={`monte flex flex-col rounded-[2.5rem] p-7 sm:p-9 ${["bg-[#DCE7FF]", "bg-[#FF8A3D] text-[#06183F] lg:translate-y-8", "bg-[#0038A8] text-white lg:translate-y-16"][i]}`}><span aria-hidden="true" className="text-[7rem] font-extrabold leading-[0.8] tracking-tighter">{i + 1}</span><h3 className="mt-10 text-3xl font-extrabold tracking-tight">{t}</h3><p className="mt-3">{d}</p></li>)}
        </ol>
        <p className="mt-10 max-w-3xl lg:mt-28">Vous déménagez dans une autre commune&nbsp;? Votre enfant peut parfois finir la maternelle ou l&apos;élémentaire dans son école actuelle. Parlez-en à la mairie avant de tout changer.</p>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-10">
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Le jour du déménagement</h2>
        <dl className="mt-10 grid gap-5 lg:grid-cols-5">{JOUR_J.map(([t, d], i) => <div key={t} className={`monte rounded-[2.5rem] p-7 sm:p-10 ${["bg-[#06183F] text-white lg:col-span-3", "bg-[#FFE3CF] lg:col-span-2", "bg-[#0038A8] bg-[linear-gradient(100deg,#0038A8,#1B5BE0)] text-white lg:col-span-5"][i]}`}><dt className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t}</dt><dd className="mt-4 max-w-2xl">{d}</dd></div>)}</dl>
      </section>
      <p className="mx-auto max-w-7xl px-4 pb-14 text-base">Sources officielles, consultées le 29 décembre 2026 : <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1881" className={lien}>inscription à l&apos;école après un déménagement</a> (page vérifiée le 23 septembre 2025) et <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10720" className={lien}>rester dans la même école</a> (10 septembre 2026).</p>
    </PageConseil>
  );
}
