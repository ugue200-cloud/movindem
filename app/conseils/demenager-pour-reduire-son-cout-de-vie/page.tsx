import Link from "next/link";
import { BoutonDevis, FilAriane, lien, metadataConseil, MisAJour, PageConseil, Photo } from "../../../components/PageConseil";
import { PointEquilibre } from "../../../components/PointEquilibre";
import { Relief } from "../../../components/Relief";
import { publiables } from "../../../lib/donnees-verifiees";
import { APPEL_NOUVEAU_DEPART, PAGES_EN_ATTENTE } from "../../../lib/pages-conseils";

const page = PAGES_EN_ATTENTE.budget;
export const metadata = metadataConseil(page);

const ECARTS = publiables("prix-loyers", "prix-alimentation", "prix-hors-loyers", "prix-transport-individuel");
const BAISSE = ["Le loyer, surtout en quittant une grande ville", "Le parking et le garage", "Certaines sorties et certains services"];
const MONTE = ["Une deuxième voiture, l'essence, l'assurance", "Le chauffage, si le logement est plus grand", "Les trajets pour revoir la famille ou le bureau"];
const ESSAI = [
  ["Regardez les vrais loyers", "La carte officielle donne un repère par commune. Ouvrez ensuite dix annonces récentes, à surface égale."],
  ["Sécurisez le revenu", "Nouveau poste, télétravail écrit, travail du conjoint : tant que ce n'est pas signé, ne le comptez pas."],
  ["Vivez-y une semaine", "Hors vacances. Faites le trajet du matin, les courses, le médecin, l'école."],
  ["Comptez le départ en entier", "Devis, double loyer, dépôt de garantie, petits achats : c'est ce total qu'il faut rembourser."],
];
const T2 = "text-4xl font-extrabold tracking-tight sm:text-5xl";

export default function BudgetPage() {
  return (
    <PageConseil page={page} moderne appel={APPEL_NOUVEAU_DEPART}
      liens={[{ href: "/conseils/prix-demenagement", label: "Combien coûte un déménagement ?" }, { href: "/services/longue-distance", label: "Le déménagement longue distance" }, { href: "/demenagement-paris-ile-de-france", label: "Déménager à Paris et en Île-de-France" }]}
      haut={
        <section className="overflow-hidden bg-[#0A0E1A] bg-[radial-gradient(circle_at_85%_15%,#A83F00_0%,transparent_48%),linear-gradient(160deg,#0A0E1A_40%,#1C2438)] pb-44 pt-8 text-white">
          <div className="mx-auto max-w-6xl px-4">
            <FilAriane page={page} />
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <div>
                <h1 className="text-[clamp(2.1rem,11.4vw,3.2rem)] font-extrabold leading-[0.98] tracking-tight sm:text-6xl">Déménager pour vivre moins cher&nbsp;: <span className="text-[#FF8A3D]">est-ce vraiment rentable&nbsp;?</span></h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">Un loyer plus bas ne suffit pas. Il faut aussi regarder les trajets, le travail et le coût du départ. Posez vos chiffres : vous saurez en combien de mois le changement se rembourse.</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><BoutonDevis /><MisAJour page={page} /></div>
              </div>
              <Relief><Photo page={page} sizes="(max-width: 1023px) calc(100vw - 32px), 510px" className="rounded-[2.5rem] shadow-[0_50px_90px_-30px_rgba(0,0,0,.8)]" /></Relief>
            </div>
          </div>
        </section>
      }>
      <section className="mx-auto -mt-28 max-w-7xl px-4"><PointEquilibre /></section>
      {ECARTS.length > 0 && <section className="mx-auto max-w-6xl px-4 pt-24">
        <h2 className={T2}>Région parisienne ou province : le vrai écart</h2>
        <p className="mt-4 max-w-3xl">Voici de combien les prix étaient plus hauts, ou plus bas, en région parisienne en {ECARTS[0].year}. L&apos;écart le plus fort est sur le loyer.</p>
        <dl className="mt-9 grid gap-6">
          {ECARTS.map((d) => { const v = Number(d.value); return (
            <div key={d.id} className="grid items-center gap-x-6 gap-y-1 md:grid-cols-[19rem_1fr]">
              <dt className="text-xl font-bold leading-tight">{d.label}</dt>
              <dd className="flex items-center gap-4"><span aria-hidden="true" className={`barre h-9 rounded-r-lg ${v < 0 ? "bg-[#FF6200]" : "bg-[#0038A8]"}`} style={{ width: `${Math.max(1.5, Math.abs(v) * 1.8)}%` }} /><strong className="whitespace-nowrap text-3xl font-extrabold tracking-tight">{v > 0 ? "+" : "−"}{Math.abs(v)} {d.unit}</strong></dd>
            </div>); })}
        </dl>
        <p className="mt-7 text-base">Source : <a href={ECARTS[0].sourceUrl} className={lien}>{ECARTS[0].source}</a>, données {ECARTS[0].year}, hors Corse. Consultée le 29 décembre 2026. Ce sont des moyennes, pas une promesse pour votre ville.</p>
      </section>}
      <section className="mx-auto max-w-6xl px-4 pt-24">
        <h2 className={T2}>Ce qui peut baisser, ce qui peut monter</h2>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {[["Peut baisser", BAISSE, "bg-[#0A0E1A] text-white"], ["Peut monter", MONTE, "bg-[#FF6200] text-[#0A0E1A]"]].map(([t, l, c]) => <div key={t as string} className={`monte rounded-[2rem] p-7 sm:p-9 ${c}`}><h3 className="text-3xl font-extrabold tracking-tight">{t}</h3><ul className="mt-4">{(l as string[]).map((x) => <li key={x} className="border-t border-current/30 py-3 text-xl font-semibold leading-snug">{x}</li>)}</ul></div>)}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-24">
        <h2 className={T2}>Avant de donner votre préavis</h2>
        <ol className="mt-9 grid gap-x-12 gap-y-10 sm:grid-cols-2">{ESSAI.map(([t, d], i) => <li key={t} className="monte grid grid-cols-[4.5rem_1fr]"><span aria-hidden="true" className="text-7xl font-extrabold leading-[0.8] tracking-tighter text-[#D94E00]">{i + 1}</span><div><h3 className="text-2xl font-extrabold tracking-tight">{t}</h3><p className="mt-2">{d}</p></div></li>)}</ol>
        <p className="mt-10"><a href="https://www.ecologie.gouv.fr/politiques-publiques/carte-loyers" className={lien}>Ouvrir la carte officielle des loyers</a> (ministère, mise à jour le 30 décembre 2025). Ce sont des loyers d&apos;annonce estimés, charges comprises.</p>
        <div className="mt-14 rounded-[2.5rem] bg-[#FFF1E6] p-7 sm:p-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Quitter l&apos;Île-de-France, côté camion</h2>
          <p className="mt-3 max-w-3xl">Sur une longue distance, chaque mètre cube compte. <Link href="/conseils/trier-avant-de-demenager" className={lien}>Triez avant le devis</Link>, restez souple sur la date, et pensez à réserver la place du camion dans les deux villes. MOVINDEM peut confier une partie du travail à un déménageur partenaire.</p>
        </div>
      </section>
    </PageConseil>
  );
}
