import Link from "next/link";
import { BandeauBas } from "../../components/BandeauBas";
import { EnTete } from "../../components/EnTete";
import { FormulairePartenaire } from "../../components/FormulairePartenaire";

const ETAPES = [
  ["Vous vous présentez", "Remplissez la demande avec les coordonnées de votre entreprise."],
  ["Nous vous rappelons", "Notre équipe étudie votre dossier et prend contact avec vous."],
  ["Vous rejoignez la bourse", "Une fois partenaire, vous accédez aux déménagements à réaliser."],
];

export default function BoursePage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <EnTete />

      <section className="bg-[#0038A8] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[minmax(0,1fr)_22rem] md:items-center md:py-14 lg:grid-cols-[minmax(0,1fr)_27rem] lg:gap-12">
          <div>
            <nav aria-label="Fil d'Ariane" className="text-sm"><Link href="/" className="underline-offset-2 hover:underline">Accueil</Link> › Espace Déménageurs</nav>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] lg:text-[3.3rem]">Rejoignez la bourse Movindem</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed">Vous êtes déménageur ? Présentez votre entreprise. Une fois partenaire, vous accédez aux déménagements proposés par Movindem, partout en France.</p>
            <div className="mt-7 overflow-hidden rounded-3xl">
              <img src="/web/reseau-demenageurs.webp" alt="Une équipe de déménageurs réunie devant deux camions MOVINDEM" fetchPriority="high" className="ouverture aspect-[4/3] w-full object-cover object-[50%_35%] lg:aspect-[3/2]" />
            </div>
          </div>
          <FormulairePartenaire />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-[#0A1F4D] sm:text-4xl">Comment devenir partenaire</h2>
            <ol className="mt-8 space-y-7">
              {ETAPES.map(([titre, texte], i) => (
                <li key={titre} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF5500] text-xl font-extrabold text-[#0A1F4D]">{i + 1}</span>
                  <div><h3 className="text-lg font-extrabold text-[#0A1F4D]">{titre}</h3><p className="mt-1 leading-relaxed text-slate-700">{texte}</p></div>
                </li>
              ))}
            </ol>
            <a href="#demande" className="mt-9 inline-block rounded-xl bg-[#FF5500] px-6 py-3.5 text-lg font-extrabold text-[#0A1F4D] transition hover:bg-[#FF7A33]">Faire ma demande</a>
          </div>
          <img src="/web/devenir-partenaire.webp" alt="Une conseillère MOVINDEM au téléphone à son bureau" loading="lazy" className="aspect-square w-full rounded-3xl object-cover object-[50%_45%]" />
        </div>
      </section>
      <BandeauBas />
    </main>
  );
}
