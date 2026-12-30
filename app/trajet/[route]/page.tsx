import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bloc, Liens, PageContenu } from "../../../components/PageContenu";
import { PageTrajet } from "../../../components/PageTrajet";
import { DOSSIERS } from "../../../lib/dossiers-trajets";
import { TRAJETS, trajet, ville, villeHref } from "../../../lib/seo-data";

type Props = { params: Promise<{ route: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return TRAJETS.map((t) => ({ route: t.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = trajet((await params).route);
  if (!t) return {};
  return { title: `Déménagement ${ville(t.de)!.nom} – ${ville(t.vers)!.nom} : ${t.km} km, devis gratuit`, description: t.description, alternates: { canonical: `/trajet/${t.slug}` } };
}
export default async function RoutePage({ params }: Props) {
  const t = trajet((await params).route);
  if (!t) notFound();
  const de = ville(t.de)!, vers = ville(t.vers)!;
  const nom = `${de.nom} – ${vers.nom}`;
  const autres = TRAJETS.filter((x) => x.slug !== t.slug && [x.de, x.vers].some((c) => c === t.vers || c === t.de)).slice(0, 5);
  const dossier = DOSSIERS[t.slug];
  if (dossier) return <PageTrajet t={t} d={dossier} autres={autres.map((x) => ({ href: `/trajet/${x.slug}`, label: `${ville(x.de)!.nom} – ${ville(x.vers)!.nom}` }))} />;
  return (
    <PageContenu surtitre="Déménagement longue distance" titre={`Déménagement ${nom}`} intro={t.texte} service="Déménagement longue distance" zone="France"
      fil={[{ nom: "Longue distance", href: "/services/longue-distance" }, { nom, href: `/trajet/${t.slug}` }]}>
      <Bloc titre="Le trajet en bref">
        <dl className="grid gap-5 sm:grid-cols-3">
          {[["Distance", `Environ ${t.km} km`], ["Route principale", t.route], ["Durée en voiture", `Environ ${t.duree}, sans trafic`]].map(([a, b]) => (
            <div key={a} className="rounded-2xl border border-slate-200 p-5"><dt className="text-sm text-slate-600">{a}</dt><dd className="mt-1 text-lg font-extrabold text-slate-900">{b}</dd></div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-slate-600">Un camion roule moins vite et le conducteur doit faire des pauses : la durée réelle est plus longue.</p>
      </Bloc>
      <Bloc titre="Stationnement au départ et à l'arrivée" gris>
        <div className="grid gap-5 md:grid-cols-2">
          {[["Départ", de] as const, ["Arrivée", vers] as const].map(([r, v]) => (
            <div key={r} className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-extrabold text-[#0038A8]">{r} : {v.nom}</h3>
              <p className="mt-2 text-sm">Délai pour réserver la place : <strong>{v.delai.charAt(0).toLowerCase() + v.delai.slice(1)}</strong>.</p>
              <div className="mt-2"><Liens items={[{ href: villeHref(v), label: `Règles et conseils ${v.a}` }]} /></div>
            </div>
          ))}
        </div>
      </Bloc>
      <Bloc titre={t.question.q}>
        <p>{t.question.r}</p>
        <p className="mt-3"><Link href="/services/longue-distance" className="font-semibold text-[#0038A8] underline">Camion dédié ou groupage : comment choisir</Link></p>
      </Bloc>
      <Bloc titre="Autres trajets" gris><Liens items={autres.map((x) => ({ href: `/trajet/${x.slug}`, label: `${ville(x.de)!.nom} – ${ville(x.vers)!.nom}` }))} /></Bloc>
    </PageContenu>
  );
}
