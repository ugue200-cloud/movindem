import type { Metadata } from "next";
import Link from "next/link";
import { ACompleter, PageLegale, Partie, lienTexte } from "../../components/PageLegale";
import { CONSERVATION, EMAIL } from "../../lib/editeur";

export const metadata: Metadata = {
  title: "Confidentialité",
  description: "Quelles informations movindem.fr vous demande, à quoi elles servent, qui les reçoit et comment les faire supprimer.",
  alternates: { canonical: "/confidentialite" },
  robots: { index: false, follow: true },
};

// Ne décrit que ce que le site fait réellement (voir lib/envoi.ts). À mettre à jour si un outil de mesure ou de publicité est ajouté.
export default function ConfidentialitePage() {
  return (
    <PageLegale titre="Confidentialité">
      <Partie titre="Qui est responsable">
        <p>MOVINDEM, dont les coordonnées figurent dans les <Link href="/mentions-legales" className={lienTexte}>mentions légales</Link>.</p>
      </Partie>
      <Partie titre="Ce que nous vous demandons">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Pour un déménagement :</strong> nom, prénom, téléphone, e-mail, adresses de départ et d&apos;arrivée, description des logements, date souhaitée, volume et liste des meubles.</li>
          <li><strong>Pour un piano :</strong> e-mail, téléphone, adresses, accès, date souhaitée et description du piano.</li>
          <li><strong>Pour devenir partenaire :</strong> nom, prénom, entreprise, SIRET, adresse, téléphone et e-mail.</li>
        </ul>
        <p>Les champs marqués « facultatif » peuvent rester vides. Sans les autres, nous ne pouvons pas traiter votre demande.</p>
      </Partie>
      <Partie titre="À quoi cela sert">
        <p>À vous répondre, à préparer votre devis puis, si vous l&apos;acceptez, à organiser le déménagement. Ce sont des démarches faites à votre demande avant un contrat, ou pour l&apos;exécuter. Pour les entreprises partenaires, elles servent à étudier leur candidature.</p>
      </Partie>
      <Partie titre="Qui les reçoit">
        <ul className="list-disc space-y-2 pl-5">
          <li>Les personnes de MOVINDEM chargées de votre dossier.</li>
          <li>Le déménageur retenu, qui reçoit vos coordonnées seulement après la validation de son contrat.</li>
          <li>Nos prestataires techniques : Vercel (hébergement), Supabase (base des dossiers), FormSubmit et, en secours, Formspree (envoi des formulaires), Resend (e-mails de suivi) et Google (messagerie).</li>
        </ul>
        <p>Certains de ces prestataires, dont Vercel et Formspree, peuvent traiter des informations aux États-Unis.</p>
      </Partie>
      <Partie titre="Combien de temps">
        <p>Demande restée sans suite : {CONSERVATION ?? <ACompleter />}</p>
        <p>Si vous devenez client, les documents du contrat et de facturation sont gardés pendant les durées imposées par la loi.</p>
      </Partie>
      <Partie titre="Cookies et stockage">
        <p>movindem.fr n&apos;utilise ni publicité, ni mesure d&apos;audience, ni cookie de suivi. Le calculateur garde seulement votre volume et votre liste de meubles dans l&apos;onglet ouvert, pour remplir le devis. Ils disparaissent à sa fermeture.</p>
      </Partie>
      <Partie titre="Vos droits">
        <p>Vous pouvez demander à consulter, corriger, supprimer ou recevoir vos informations, limiter leur usage ou vous y opposer. Écrivez à <a href={`mailto:${EMAIL}`} className={`${lienTexte} [overflow-wrap:anywhere]`}>{EMAIL}</a>.</p>
        <p>Vous pouvez aussi adresser une réclamation à la <a href="https://www.cnil.fr/fr/plaintes" className={lienTexte}>CNIL</a>.</p>
      </Partie>
    </PageLegale>
  );
}
