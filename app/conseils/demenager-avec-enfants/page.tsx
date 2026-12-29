import { OngletsAge } from "../../../components/OngletsAge";
import { BoutonDevis, FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo, titre2 } from "../../../components/PageConseil";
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
    <PageConseil page={page}
      liens={[{ href: "/conseils/devis-demenagement-en-ligne", label: "Obtenir un devis de déménagement en ligne" }, { href: "/conseils/trier-avant-de-demenager", label: "Trier avant de déménager" }, { href: "/conseils/liste-demenagement", label: "La liste semaine par semaine" }]}
      haut={
        <section className="overflow-hidden bg-[#FFC59B] pb-32 pt-8">
          <div className="mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <h1 className="text-[clamp(2rem,11.2vw,2.9rem)] font-extrabold leading-[1.04] sm:text-6xl">Déménager avec des enfants, sans larmes ni oubli</h1>
                <p className="mt-5 text-lg leading-relaxed">Un enfant n&apos;a pas choisi de partir. Prévenez-le tôt, donnez-lui une petite mission et gardez ses repères. Côté école, il y a trois démarches à faire.</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
              </div>
              <div className="relative">
                <div aria-hidden="true" className="absolute -right-10 -top-8 h-48 w-48 rounded-full bg-[#FF6200]" />
                <div aria-hidden="true" className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-[#1B3A73]" />
                <Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 580px" className="relative rounded-[3rem]" />
              </div>
            </div>
          </div>
        </section>
      }>
      <section className="mx-auto -mt-20 max-w-6xl px-4"><OngletsAge /></section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className={titre2}>Changer d&apos;école en trois étapes</h2>
        <p className="mt-4 max-w-3xl">Après 3 ans, l&apos;enfant doit être inscrit dans les 8 jours qui suivent le changement de domicile. Pour une école publique, de la maternelle au CM2 :</p>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {ECOLE.map(([t, d], i) => <li key={t} className={`rounded-[2rem] p-6 ${["bg-[#DCE7FF]", "bg-[#FFE3CF]", "bg-[#1B3A73] text-white"][i]}`}><span aria-hidden="true" className="text-6xl font-extrabold leading-none">{i + 1}</span><h3 className="mt-3 text-2xl font-extrabold">{t}</h3><p className="mt-2 text-base">{d}</p></li>)}
        </ol>
        <p className="mt-7 max-w-3xl">Vous déménagez dans une autre commune&nbsp;? Votre enfant peut parfois finir la maternelle ou l&apos;élémentaire dans son école actuelle. Parlez-en à la mairie avant de tout changer.</p>
      </section>
      <section className="bg-[#1B3A73] py-14 text-white">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className={titre2}>Le jour du déménagement</h2>
          <dl className="mt-8 space-y-7">{JOUR_J.map(([t, d]) => <div key={t} className="grid gap-1 border-t border-white/40 pt-5 md:grid-cols-[17rem_1fr] md:gap-8"><dt className="text-2xl font-extrabold text-[#FFB27A]">{t}</dt><dd>{d}</dd></div>)}</dl>
        </div>
      </section>
      <p className="mx-auto max-w-4xl px-4 py-10 text-base">Sources officielles, consultées le 29 décembre 2026 : <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1881" className={lien}>inscription à l&apos;école après un déménagement</a> (page vérifiée le 23 septembre 2025) et <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F10720" className={lien}>rester dans la même école</a> (10 septembre 2026).</p>
    </PageConseil>
  );
}
