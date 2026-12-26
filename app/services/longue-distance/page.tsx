import type { Metadata } from "next";
import Link from "next/link";
import { Bloc, Cartes, PageContenu } from "../../../components/PageContenu";
import { TRAJETS, ville } from "../../../lib/seo-data";

export const metadata: Metadata = {
  title: "Déménagement longue distance en France : devis gratuit",
  description: "Déménager à plusieurs centaines de kilomètres : camion dédié ou groupage, délais, préparation et trajets fréquents. Devis gratuit après visio.",
  alternates: { canonical: "/services/longue-distance" },
};

export default function LongueDistancePage() {
  return (
    <PageContenu surtitre="Prestations" titre="Déménagement longue distance" service="Déménagement longue distance" zone="France"
      intro={["Quand la nouvelle adresse est à plusieurs heures de route, on ne peut plus revenir chercher ce qui a été oublié. Le volume, les dates et les accès doivent être justes dès le départ.", "MOVINDEM coordonne le chargement, le transport et la livraison, avec un seul interlocuteur."]}
      fil={[{ nom: "Longue distance", href: "/services/longue-distance" }]}>
      <Bloc titre="Camion dédié ou groupage">
        <Cartes items={[
          { titre: "Camion dédié", texte: "Seuls vos meubles sont à bord. À choisir pour un logement entier, une date fixe ou une livraison rapide." },
          { titre: "Groupage", texte: "Plusieurs clients partagent le camion. À choisir pour un petit volume, avec une livraison sur une période plutôt qu'à une date précise." },
        ]} />
      </Bloc>
      <Bloc titre="Ce qui fait varier le prix" gris>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Le volume :</strong> c&apos;est le premier facteur. Trier avant de partir réduit directement la facture.</li>
          <li><strong>La distance :</strong> carburant, péages et temps de conduite.</li>
          <li><strong>Les accès :</strong> étage, ascenseur, distance entre la porte et le camion, monte-meuble.</li>
          <li><strong>La formule :</strong> faire ses cartons soi-même ou confier l&apos;emballage.</li>
          <li><strong>La date :</strong> l&apos;été et les fins de mois sont les plus demandés.</li>
        </ul>
      </Bloc>
      <Bloc titre="Distances des trajets fréquents">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead><tr className="border-b-2 border-slate-300"><th scope="col" className="p-3">Trajet</th><th scope="col" className="p-3">Distance</th><th scope="col" className="p-3">Durée en voiture</th></tr></thead>
            <tbody>{TRAJETS.map((t) => (
              <tr key={t.slug} className="border-b border-slate-200">
                <th scope="row" className="p-3"><Link href={`/trajet/${t.slug}`} className="font-bold text-[#0038A8] underline-offset-2 hover:underline">{ville(t.de)!.nom} – {ville(t.vers)!.nom}</Link></th>
                <td className="p-3">{t.km} km</td><td className="p-3">{t.duree}</td>
              </tr>))}</tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-600">Valeurs approximatives, sans trafic. Un camion met plus de temps.</p>
      </Bloc>
      <Bloc titre="Bien préparer un départ lointain" gris>
        <Cartes items={[
          { titre: "Gardez l'essentiel avec vous", texte: "Papiers, clés, médicaments, chargeurs et vêtements pour deux jours voyagent dans votre voiture." },
          { titre: "Réservez les deux places", texte: "Une au départ, une à l'arrivée. Les délais vont de 5 jours ouvrés à trois semaines selon la ville." },
          { titre: "Évitez le dimanche pour un gros camion", texte: "En France, les poids lourds de plus de 7,5 tonnes ne peuvent en principe pas circuler du samedi 22 h au dimanche 22 h." },
          { titre: "Numérotez les cartons", texte: "Notez la pièce et un numéro. À l'arrivée, vous vérifiez en quelques minutes que tout est là." },
        ]} />
      </Bloc>
    </PageContenu>
  );
}
