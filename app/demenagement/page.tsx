import type { Metadata } from "next";
import { Bloc, Cartes, Liens, PageContenu } from "../../components/PageContenu";
import { CORE_SERVICES, TRAJETS, VILLES, ville, villeHref } from "../../lib/seo-data";

export const metadata: Metadata = {
  title: "Déménagement partout en France : villes et trajets",
  description: "MOVINDEM organise votre déménagement partout en France : règles de stationnement par ville, trajets longue distance et devis gratuit après visio.",
  alternates: { canonical: "/demenagement" },
};

export default function FrancePage() {
  return (
    <PageContenu surtitre="France entière" titre="Déménagement partout en France" service="Déménagement" zone="France"
      intro={["MOVINDEM organise les déménagements de particuliers et d'entreprises sur tout le territoire. Vous avez un seul interlocuteur, du devis à la livraison.", "Votre ville n'est pas dans la liste ? Demandez quand même un devis : ces pages rassemblent des conseils locaux, elles ne limitent pas les départs ni les arrivées."]}
      fil={[{ nom: "Déménagement en France", href: "/demenagement" }]}>
      <Bloc titre="Choisir une ville"><Liens items={VILLES.map((v) => ({ href: villeHref(v), label: `Déménagement ${v.a} (${v.dept})` }))} /></Bloc>
      <Bloc titre="Réserver la place du camion : les délais par ville" gris>
        <p>Chaque mairie fixe ses règles. Voici les délais minimums relevés sur les sites des villes en décembre 2026.</p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse bg-white text-left text-sm">
            <thead><tr className="border-b-2 border-slate-300"><th scope="col" className="p-3">Ville</th><th scope="col" className="p-3">Quand faire la demande</th></tr></thead>
            <tbody>{VILLES.map((v) => <tr key={v.city} className="border-b border-slate-200"><th scope="row" className="p-3 font-bold">{v.nom}</th><td className="p-3">{v.delai}</td></tr>)}</tbody>
          </table>
        </div>
      </Bloc>
      <Bloc titre="Comment se passe votre demande">
        <Cartes items={[
          { titre: "1. Vous décrivez votre projet", texte: "Les deux adresses, le type de logement, l'étage, l'ascenseur et une première idée du volume." },
          { titre: "2. Un conseiller vérifie en visio", texte: "Vous montrez les pièces et les accès. Le volume est calculé à distance, sans déplacement inutile." },
          { titre: "3. Vous recevez un devis", texte: "Il correspond à la formule choisie : Luxe, Standard ou Économique." },
          { titre: "4. Le jour du déménagement est préparé", texte: "Date, véhicule, équipe et stationnement sont calés avant le départ." },
        ]} />
      </Bloc>
      <Bloc titre="Trajets longue distance" gris><Liens items={TRAJETS.map((t) => ({ href: `/trajet/${t.slug}`, label: `${ville(t.de)!.nom} – ${ville(t.vers)!.nom} (${t.km} km)` }))} /></Bloc>
      <Bloc titre="Nos prestations"><Liens items={CORE_SERVICES} /></Bloc>
    </PageContenu>
  );
}
