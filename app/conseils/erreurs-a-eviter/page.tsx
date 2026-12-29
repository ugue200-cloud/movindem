import Link from "next/link";
import { BoutonDevis, FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo } from "../../../components/PageConseil";
import { PAGES_CONSEILS } from "../../../lib/pages-conseils";

const page = PAGES_CONSEILS.erreurs;
export const metadata = metadataConseil(page);

const ERREURS: { t: string; d: string; href?: string; l?: string }[] = [
  { t: "S'y prendre trop tard", d: "Les fins de mois et l'été se remplissent en premier. Demandez vos devis dès que la date est probable, même si elle peut encore bouger.", href: "/conseils/liste-demenagement", l: "La liste semaine par semaine" },
  { t: "Deviner son volume", d: "« Un petit T3 » ne veut rien dire pour un camion. Comptez les meubles un par un, sans oublier la cave et le balcon.", href: "/calculateur-volume", l: "Calculer mon volume" },
  { t: "Oublier la place du camion", d: "Sans autorisation, le camion se gare loin et tout prend plus de temps. Le délai change d'une mairie à l'autre, et il faut penser aux deux adresses.", href: "/demenagement", l: "Les règles par ville" },
  { t: "Remplir de grands cartons de livres", d: "Trop lourd, le fond cède, ou c'est le dos. Petits cartons pour les livres, grands cartons pour le linge.", href: "/conseils/combien-de-cartons", l: "Combien de cartons prévoir" },
  { t: "Ne pas mesurer les passages", d: "Porte, ascenseur, virage d'escalier : mesurez-les avant le canapé. Si ça ne passe pas, il reste la fenêtre.", href: "/services/monte-meubles", l: "Le monte-meubles" },
  { t: "Tout emporter", d: "Un meuble que vous jetterez à l'arrivée aura quand même été porté et transporté.", href: "/conseils/trier-avant-de-demenager", l: "Trier avant de partir" },
  { t: "Comparer seulement le total", d: "Deux devis au même prix peuvent cacher un travail très différent : emballage, démontage, étage, assurance.", href: "/conseils/devis-demenagement-en-ligne", l: "Ce qu'il faut relire" },
  { t: "Cacher un détail gênant", d: "Un piano, un cinquième étage sans ascenseur, une rue en travaux : dites-le avant. Le jour même, il n'y a parfois plus de solution." },
  { t: "Perdre les affaires du premier soir", d: "Draps, chargeurs, papiers, médicaments, outils et papier toilette : une seule caisse, qui voyage avec vous." },
  { t: "Signer la livraison sans regarder", d: "Ouvrez les cartons fragiles et faites le tour des meubles. Notez chaque dégât avec précision sur le bon avant de signer, et prenez des photos." },
];

export default function ErreursPage() {
  return (
    <PageConseil page={page}
      liens={[{ href: "/conseils/prix-demenagement", label: "Combien coûte un déménagement ?" }, { href: "/conseils/trier-avant-de-demenager", label: "Trier avant de déménager" }, { href: "/conseils/preavis-et-etat-des-lieux", label: "Préavis et état des lieux" }]}
      haut={
        <section className="overflow-hidden bg-[#C94700] pb-16 pt-8 text-white">
          <div className="mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-2">
              <div>
                <h1 className="font-extrabold leading-[0.98]"><span className="text-[9rem] leading-[0.8] sm:text-[13rem]">10</span><span className="mt-4 block text-[clamp(2rem,10vw,2.9rem)] sm:text-5xl">erreurs à éviter pour son déménagement</span></h1>
                <p className="mt-5 text-lg leading-relaxed">La plupart se jouent des semaines avant le camion. Voici les dix plus gênantes, et quoi faire à la place.</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"><Link href="/#devis" className="rounded-xl bg-[#06245A] px-6 py-3.5 text-lg font-extrabold hover:bg-[#0038A8]">Demander mon devis gratuit</Link><MisAJour page={page} /></div>
              </div>
              <div className="relative">
                <div aria-hidden="true" className="absolute inset-0 rotate-3 rounded-[2rem] bg-[#06245A]" />
                <Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 552px" className="relative rounded-[2rem]" />
              </div>
            </div>
          </div>
        </section>
      }>
      <ol className="mx-auto max-w-5xl px-4 py-8">
        {ERREURS.map((e, i) => (
          <li key={e.t} className="grid items-start gap-x-10 gap-y-2 border-b-2 border-[#FFD0B0] py-9 last:border-0 sm:grid-cols-[9rem_1fr]">
            <span aria-hidden="true" className={`text-8xl font-extrabold leading-[0.85] tracking-tighter ${i % 2 ? "text-[#06245A]" : "text-[#C94700]"}`}>{i + 1}</span>
            <div><h2 className="text-3xl font-extrabold">{e.t}</h2><p className="mt-2">{e.d}</p>{e.href && <Link href={e.href} className={`mt-1 inline-block py-2 ${lien}`}>{e.l}</Link>}</div>
          </li>
        ))}
      </ol>
      <section className="bg-[#06245A] py-14 text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-8 px-4">
          <div className="max-w-xl"><h2 className="text-3xl font-extrabold sm:text-4xl">Un regard extérieur, ça aide</h2><p className="mt-3">Pendant la visio, un conseiller regarde les accès, les gros meubles et la rue avec vous.</p></div>
          <BoutonDevis />
        </div>
      </section>
    </PageConseil>
  );
}
