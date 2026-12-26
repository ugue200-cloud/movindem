import type { Metadata } from "next";
import { Bloc, Cartes, Liens, PageContenu } from "../../../components/PageContenu";

export const metadata: Metadata = {
  title: "Transfert de bureaux et déménagement d'entreprise",
  description: "Déménagement de bureaux, d'archives et de postes informatiques : préparer le planning, étiqueter, limiter l'arrêt d'activité. Devis gratuit.",
  alternates: { canonical: "/services/transfert-administratif" },
};

export default function TransfertPage() {
  return (
    <PageContenu surtitre="Prestations" titre="Transfert de bureaux et d'administrations" service="Déménagement d'entreprise" zone="France"
      intro={["Pour une entreprise, un déménagement réussi est celui que les clients ne remarquent pas. L'enjeu n'est pas seulement de transporter des bureaux, mais de reprendre le travail à l'heure prévue.", "MOVINDEM organise le transfert des bureaux, des archives et des postes informatiques avec un planning dédié."]}
      fil={[{ nom: "Transfert de bureaux", href: "/services/transfert-administratif" }]}>
      <Bloc titre="Ce qui est transféré">
        <Cartes items={[
          { titre: "Mobilier et postes de travail", texte: "Bureaux, chaises, armoires et salles de réunion, démontés puis replacés selon votre plan." },
          { titre: "Archives et dossiers", texte: "Rangés dans l'ordre et étiquetés, pour être retrouvés sans tout rouvrir." },
          { titre: "Matériel informatique", texte: "Écrans, unités centrales et imprimantes, protégés et repérés poste par poste." },
          { titre: "Objets lourds ou fragiles", texte: "À signaler dès la demande : coffre, photocopieur ou grande table. Ils peuvent demander un matériel particulier." },
        ]} />
      </Bloc>
      <Bloc titre="Un calendrier simple à suivre" gris>
        <ol className="list-decimal space-y-3 pl-5">
          <li><strong>Deux à trois mois avant :</strong> fixez la date, désignez une personne responsable et prévenez votre opérateur internet. La ligne est souvent ce qui prend le plus de temps.</li>
          <li><strong>Un mois avant :</strong> préparez le plan des nouveaux locaux, avec un numéro pour chaque poste.</li>
          <li><strong>Deux semaines avant :</strong> triez les archives et vérifiez la réservation du stationnement.</li>
          <li><strong>La veille :</strong> sauvegardez les données, débranchez et étiquetez chaque poste.</li>
          <li><strong>Le jour J :</strong> une personne au départ, une autre à l&apos;arrivée pour guider les équipes.</li>
        </ol>
      </Bloc>
      <Bloc titre="Les informations utiles pour votre devis">
        <ul className="list-disc space-y-2 pl-5">
          <li>Le nombre de postes de travail et la surface des locaux.</li>
          <li>Les mètres linéaires d&apos;archives.</li>
          <li>Les étages, monte-charges et horaires d&apos;accès des deux bâtiments.</li>
          <li>Les jours où votre activité peut s&apos;arrêter.</li>
        </ul>
      </Bloc>
      <Bloc titre="Voir aussi" gris><Liens items={[{ href: "/demenagement", label: "Déménagement en France" }, { href: "/services/longue-distance", label: "Longue distance" }, { href: "/services/emballage", label: "Emballage et formules" }]} /></Bloc>
    </PageContenu>
  );
}
