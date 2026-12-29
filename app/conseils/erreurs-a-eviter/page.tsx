import { ListeErreurs } from "../../../components/ListeErreurs";
import { BoutonDevis, FilAriane, metadataConseil, MisAJour, PageConseil, Photo } from "../../../components/PageConseil";
import { Relief } from "../../../components/Relief";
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
    <PageConseil page={page} moderne
      liens={[{ href: "/conseils/prix-demenagement", label: "Combien coûte un déménagement ?" }, { href: "/conseils/trier-avant-de-demenager", label: "Trier avant de déménager" }, { href: "/conseils/preavis-et-etat-des-lieux", label: "Préavis et état des lieux" }]}
      haut={
        <section className="overflow-hidden bg-[#06183F] bg-[radial-gradient(circle_at_8%_30%,#C94700_0%,transparent_42%),radial-gradient(circle_at_100%_100%,#0038A8_0%,transparent_50%)] pb-20 pt-8 text-white">
          <div className="mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <h1 className="font-extrabold tracking-tight"><span className="block text-[9rem] leading-[0.8] tracking-tighter [text-shadow:0_0_60px_#FF6200] sm:text-[14rem]">10</span><span className="mt-6 block text-[clamp(2.1rem,10.5vw,2.8rem)] leading-none sm:text-5xl">erreurs à éviter pour son déménagement</span></h1>
                <p className="mt-6 text-lg leading-relaxed">La plupart se jouent des semaines avant le camion. Cochez celles auxquelles vous avez déjà pensé.</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
              </div>
              <Relief><div className="neon rounded-[2rem]"><Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 548px" className="rounded-[2rem]" /></div></Relief>
            </div>
          </div>
        </section>
      }>
      <section className="bg-[#06183F] pb-20"><ListeErreurs erreurs={ERREURS} /></section>
      <section className="bg-[#0038A8] py-14 text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-8 px-4">
          <div className="max-w-xl"><h2 className="text-3xl font-extrabold sm:text-4xl">Un regard extérieur, ça aide</h2><p className="mt-3">Pendant la visio, un conseiller regarde les accès, les gros meubles et la rue avec vous.</p></div>
          <BoutonDevis />
        </div>
      </section>
    </PageConseil>
  );
}
