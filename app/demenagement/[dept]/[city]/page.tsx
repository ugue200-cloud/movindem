import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bloc, Cartes, Liens, PageContenu } from "../../../../components/PageContenu";
import { PageVille } from "../../../../components/PageVille";
import { CORE_SERVICES, TRAJETS, VILLES, ville, villeHref } from "../../../../lib/seo-data";

type Props = { params: Promise<{ dept: string; city: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return VILLES.map(({ dept, city }) => ({ dept, city })); }
async function trouver({ params }: Props) {
  const { dept, city } = await params;
  const v = ville(city);
  return v?.dept === dept ? v : undefined;
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const v = await trouver(props);
  if (!v) return {};
  return { title: `Déménagement ${v.a} (${v.dept}) : devis gratuit`, description: v.description, alternates: { canonical: villeHref(v) } };
}
export default async function CityPage(props: Props) {
  const v = await trouver(props);
  if (!v) notFound();
  if (v.vitrine) return <PageVille v={v} vitrine={v.vitrine} />;
  const trajets = TRAJETS.filter((t) => t.de === v.city || t.vers === v.city);
  const voisines = v.voisines.map((c) => ville(c)!);
  return (
    <PageContenu surtitre={`${v.region} · ${v.dept}`} titre={`Déménagement ${v.a}`} intro={v.intro} service="Déménagement" zone={v.nom}
      fil={[{ nom: "Déménagement en France", href: "/demenagement" }, { nom: v.nom, href: villeHref(v) }]}>
      <Bloc titre={`Réserver la place du camion ${v.a}`}>
        <p className="text-lg font-extrabold text-slate-900">Délai : {v.delai}</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">{v.regles.map((r) => <li key={r}>{r}</li>)}</ul>
        <p className="mt-4 text-sm text-slate-600">
{v.note ? <>{v.note} <a href={v.source.url} className="font-semibold text-[#0038A8] underline">{v.source.label}</a></> : <>Source : <a href={v.source.url} className="font-semibold text-[#0038A8] underline">{v.source.label}</a>, consultée en décembre 2026. Vérifiez les règles avant votre demande, car elles peuvent changer.</>}
        </p>
      </Bloc>
      <Bloc titre="À vérifier avant le jour J" gris><Cartes items={v.conseils} /></Bloc>
      <Bloc titre={`Questions fréquentes sur un déménagement ${v.a}`}>
        <div className="space-y-6">{v.faq.map((f) => <div key={f.q}><h3 className="font-extrabold text-slate-900">{f.q}</h3><p className="mt-1">{f.r}</p></div>)}</div>
      </Bloc>
      <Bloc titre="Pour aller plus loin" gris>
        <Liens items={[
          ...(v.region === "Île-de-France" ? [{ href: "/demenagement-paris-ile-de-france", label: "Paris et Île-de-France" }] : []),
          ...trajets.map((t) => ({ href: `/trajet/${t.slug}`, label: `Déménagement ${ville(t.de)!.nom} – ${ville(t.vers)!.nom}` })),
          ...voisines.map((x) => ({ href: villeHref(x), label: `Déménagement ${x.a}` })),
          ...CORE_SERVICES,
        ]} />
      </Bloc>
    </PageContenu>
  );
}
