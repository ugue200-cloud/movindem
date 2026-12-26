import type { Metadata } from "next";
import { Bloc, Cartes, Liens, PageContenu } from "../../../components/PageContenu";

export const metadata: Metadata = {
  title: "Emballage et formules de déménagement : que choisir ?",
  description: "Formules Luxe, Standard et Économique : qui fait les cartons, qui démonte les meubles ? Comparez et recevez un devis gratuit.",
  alternates: { canonical: "/services/emballage" },
};

const LIGNES = [
  ["Livraison des cartons", "Oui, avec penderies et cartons spéciaux", "Oui", "Oui"],
  ["Emballage des objets fragiles", "MOVINDEM", "Vous", "Vous"],
  ["Cartons courants", "À préciser au devis", "Vous", "Vous"],
  ["Démontage et protection des meubles", "MOVINDEM", "MOVINDEM", "Vous"],
  ["Chargement, transport, livraison", "MOVINDEM", "MOVINDEM", "MOVINDEM"],
  ["Remontage des meubles", "MOVINDEM", "Non compris pour les gros meubles", "Vous"],
  ["Déballage", "Objets fragiles et reprise des cartons", "Non compris", "Non compris"],
];

export default function EmballagePage() {
  return (
    <PageContenu surtitre="Prestations" titre="Emballage et formules de déménagement" service="Emballage et déménagement" zone="France"
      intro={["La différence entre deux devis vient souvent d'une seule question : qui fait les cartons et qui démonte les meubles ? Nos trois formules y répondent clairement."]}
      fil={[{ nom: "Emballage et formules", href: "/services/emballage" }]}>
      <Bloc titre="Comparer les trois formules">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] border-collapse text-left text-sm">
            <thead><tr className="border-b-2 border-slate-300">{["Étape", "Luxe", "Standard", "Économique"].map((h) => <th key={h} scope="col" className="p-3">{h}</th>)}</tr></thead>
            <tbody>{LIGNES.map(([a, ...r]) => <tr key={a} className="border-b border-slate-200 align-top"><th scope="row" className="p-3 font-bold">{a}</th>{r.map((c, i) => <td key={i} className="p-3">{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </Bloc>
      <Bloc titre="Quelle formule pour vous ?" gris>
        <Cartes items={[
          { titre: "Luxe", texte: "Vous avez peu de temps, beaucoup d'objets fragiles, ou vous préférez tout confier. Le travail se fait sur deux jours." },
          { titre: "Standard", texte: "Vous faites vos cartons à votre rythme et les équipes s'occupent des meubles." },
          { titre: "Économique", texte: "Vous préparez tout, meubles compris. Les équipes portent, chargent et transportent." },
          { titre: "Services à la demande", texte: "Enlèvement des encombrants, reprise des cartons vides et évacuation des déchets s'ajoutent à chaque formule." },
        ]} />
      </Bloc>
      <Bloc titre="Réussir ses cartons soi-même">
        <ul className="list-disc space-y-2 pl-5">
          <li>Les livres vont dans de petits cartons, le linge dans les grands.</li>
          <li>Les assiettes voyagent debout, séparées par du papier.</li>
          <li>Un carton se ferme à plat : s&apos;il gonfle ou s&apos;enfonce, il se déchire dans la pile.</li>
          <li>Écrivez la pièce sur le côté, pas sur le dessus : on le lit même quand les cartons sont empilés.</li>
          <li>Produits inflammables, bouteilles de gaz et objets de valeur ne partent pas dans le camion.</li>
        </ul>
      </Bloc>
      <Bloc titre="Voir aussi" gris><Liens items={[{ href: "/services/longue-distance", label: "Longue distance" }, { href: "/pianos", label: "Transport de piano" }, { href: "/demenagement", label: "Déménagement en France" }]} /></Bloc>
    </PageContenu>
  );
}
