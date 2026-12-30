import { CONSERVATION, COURRIER, EMAIL, MEDIATEUR } from "../lib/editeur";
import { PHONE_DISPLAY } from "../lib/seo-data";

// Chargé seulement à l'ouverture de la fenêtre (voir FenetreLegale) : ce texte n'alourdit ni ne répète les pages du site.
// Ne décrire que ce que MOVINDEM fait vraiment. Relu le 30/12/2026 : L224-63, L221-28, L223-1, médiation, conciliateur et LCEN contrôlés sur des sources en ligne ; les autres articles restent à faire relire.
type Rubrique = [titre: string, lignes: React.ReactNode[]];

function Rubriques({ items }: { items: Rubrique[] }) {
  return items.map(([titre, lignes], i) => (
    <section key={titre} className="border-t border-slate-200 pt-4">
      <h3 className="text-base font-bold text-[#0A1F4D]">{i + 1}. {titre}</h3>
      {lignes.map((l, j) => <p key={j} className="mt-2">{l}</p>)}
    </section>
  ));
}

const Lien = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} className="font-semibold text-[#0038A8] underline underline-offset-2">{children}</a>;

const MENTIONS: Rubrique[] = [
  ["Le rôle de ce site", [
    "MOVINDEM présente ses services de déménagement, reçoit vos demandes de devis et publie des conseils. Ces informations sont données selon la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (article 1-1).",
    "MOVINDEM peut confier tout ou partie d'un déménagement à un déménageur partenaire. MOVINDEM reste votre interlocuteur, du devis à la fin de la livraison.",
  ]],
  ["Estimations, prix et devis", [
    "Le calculateur de volume, les prix moyens et les conseils sont indicatifs. Ils ne remplacent pas un devis.",
    "Demander un devis est gratuit et ne vous engage pas. Le contrat existe seulement quand vous avez signé le devis. Il précise le prix toutes taxes comprises, les dates, les prestations et les conditions, comme le prévoient les articles L111-1 et L112-1 du Code de la consommation.",
  ]],
  ["Vos droits à la livraison", [
    "Vérifiez vos meubles avec l'équipe et écrivez tout dégât ou objet manquant sur le bon de livraison, avec précision.",
    "Si vous êtes un particulier, vous avez aussi 10 jours calendaires après la réception de vos biens pour envoyer une réclamation motivée par lettre recommandée, même sans réserve écrite à la livraison. Ce délai passe à trois mois si vous n'avez pas été informé de cette procédure (article L224-63 du Code de la consommation).",
    "Après un an, une demande liée à une perte, un dégât ou un retard n'est en principe plus recevable (article L133-6 du Code de commerce).",
    "L'assurance, la valeur déclarée de vos biens et le montant maximum des indemnités sont écrits sur votre devis. Lisez-les avant de signer et déclarez à part vos objets de valeur.",
  ]],
  ["Annulation et rétractation", [
    "Le délai de rétractation de 14 jours ne s'applique pas à un transport de biens prévu à une date ou pendant une période déterminée (article L221-28, 12°, du Code de la consommation). Les conditions d'annulation et de report figurent sur votre devis.",
  ]],
  ["Une réclamation ou un désaccord", [
    "Un problème ? Parlons-en d'abord. Une simple discussion suffit souvent à trouver une solution.",
    <><strong>1. Par téléphone.</strong> Appelez le {PHONE_DISPLAY}. Un conseiller ou notre secrétariat vous écoute et cherche une solution avec vous.</>,
    <><strong>2. Par e-mail.</strong> Écrivez à {EMAIL} avec votre nom, la date du déménagement, le numéro du devis et vos photos. Chacun garde ainsi une trace écrite des échanges.</>,
    <><strong>3. Par courrier recommandé.</strong> Vous pouvez l&apos;envoyer à tout moment, même le week-end ou quand nous ne sommes pas joignables : {COURRIER}. Pour un dégât ou un objet manquant, respectez le délai indiqué à la rubrique 3, même si une discussion est en cours.</>,
    MEDIATEUR.adherent
      ? <><strong>4. Avec le médiateur de la consommation.</strong> Si votre réclamation écrite n&apos;a pas abouti, un particulier peut saisir gratuitement {MEDIATEUR.nom}, dans l&apos;année qui suit cette réclamation : {MEDIATEUR.adresse}, <Lien href={MEDIATEUR.site}>{MEDIATEUR.site.replace("https://www.", "")}</Lien> (articles L611-1 et suivants du Code de la consommation).</>
      : <><strong>4. Avec un médiateur de la consommation.</strong> MOVINDEM a demandé son adhésion à l&apos;{MEDIATEUR.nom}, qui aide gratuitement les particuliers à trouver un accord. Cette adhésion est en cours : les coordonnées pour la saisir seront affichées ici dès sa confirmation.</>,
    <><strong>5. Avec un conciliateur de justice.</strong> Cette personne neutre aide aussi les deux parties à se mettre d&apos;accord. C&apos;est gratuit et ouvert à tous, dès maintenant (décret n° 78-381 du 20 mars 1978) : <Lien href="https://www.conciliateurs.fr">conciliateurs.fr</Lien>.</>,
  ]],
  ["Appels téléphoniques", [
    "Nous appelons pour répondre à votre demande ou pour suivre votre déménagement. Laisser votre numéro pour un devis ne vaut pas accord pour recevoir d'autres offres commerciales par téléphone (article L223-1 du Code de la consommation).",
  ]],
  ["Déménageurs partenaires", [
    "Une demande de partenariat ne vaut pas acceptation. Chaque dossier est étudié, puis un contrat écrit fixe les missions, les prix, les assurances et les responsabilités de chacun.",
    "La sous-traitance suit la loi n° 75-1334 du 31 décembre 1975, qui protège le paiement du sous-traitant. Les justificatifs demandés répondent notamment à l'obligation de vigilance contre le travail dissimulé (articles L8222-1 et D8222-5 du Code du travail).",
    "Entre professionnels, un retard de paiement entraîne des pénalités et une indemnité forfaitaire de 40 € pour frais de recouvrement (articles L441-10 et D441-5 du Code de commerce).",
    "Les informations sur les clients et les missions sont confidentielles. Elles servent uniquement à réaliser la mission confiée. Le secret des affaires est protégé par les articles L151-1 et suivants du Code de commerce.",
  ]],
  ["Contenus, logo et images", [
    "Les textes, dessins, outils, photos, le logo et la présentation du site sont protégés par le Code de la propriété intellectuelle. Les reproduire ou les adapter sans accord écrit est interdit (article L122-4) et peut constituer une contrefaçon (article L335-2). Une courte citation avec un lien vers la page reste possible.",
    "Copier de façon massive ou automatique les données du site est interdit lorsque la loi les protège (articles L342-1 et suivants).",
    "Les autres marques et logos affichés appartiennent à leurs propriétaires. Certaines images sont des illustrations, dont certaines créées par ordinateur : elles ne montrent pas forcément une situation réelle.",
    <>Un contenu vous semble inexact ou porte atteinte à vos droits ? Écrivez à {EMAIL} en indiquant la page concernée.</>,
  ]],
  ["Bon usage et responsabilité", [
    "Merci de donner des informations exactes et de ne pas utiliser l'identité d'une autre personne. Accéder sans droit au site ou perturber son fonctionnement est puni par les articles 323-1 et suivants du Code pénal.",
    "Nous faisons de notre mieux pour garder le site exact et disponible, mais une erreur ou une interruption reste possible. Les règles et les aides peuvent changer : vérifiez-les auprès de la source officielle indiquée. Nous ne contrôlons pas le contenu des sites extérieurs vers lesquels nous renvoyons.",
    "Rien dans ces mentions ne retire ou ne réduit les droits que la loi donne aux consommateurs.",
  ]],
  ["Loi applicable", [
    "Ce site et ces mentions suivent la loi française. Dernière mise à jour : 30 décembre 2026.",
  ]],
];

const CONFIDENTIALITE: Rubrique[] = [
  ["Qui est responsable de vos données", [
    <>MOVINDEM, éditeur de ce site. Pour toute question : {EMAIL} ou {PHONE_DISPLAY}. Ces règles suivent le Règlement général sur la protection des données (RGPD, règlement UE 2016/679) et la loi Informatique et Libertés n° 78-17 du 6 janvier 1978.</>,
  ]],
  ["Les informations demandées", [
    "Devis de déménagement : nom, prénom, téléphone, e-mail, adresses de départ et d'arrivée, logement, accès, date souhaitée, volume et liste de meubles si vous utilisez le calculateur.",
    "Devis de piano : coordonnées, adresses, accès, type et modèle du piano, date et précisions.",
    "Déménageur partenaire : nom, prénom, entreprise, SIRET, adresse, téléphone et e-mail.",
    "Les champs marqués « facultatif » peuvent rester vides. Sans les autres, nous ne pouvons pas traiter la demande.",
  ]],
  ["Pourquoi nous les utilisons", [
    "Pour vous répondre, préparer le devis et réaliser le déménagement, ou pour étudier une candidature : c'est nécessaire au contrat ou à sa préparation (article 6.1.b du RGPD).",
    "Pour tenir la comptabilité et répondre à nos obligations : c'est une obligation légale (article 6.1.c).",
    "Pour protéger le site, éviter les abus et défendre nos droits en cas de litige : c'est notre intérêt légitime (article 6.1.f).",
    "Vos informations ne sont pas vendues. Aucune décision n'est prise à votre sujet par une machine seule.",
  ]],
  ["Qui les reçoit", [
    "MOVINDEM, puis le déménageur retenu, seulement après validation de son contrat et pour réaliser votre déménagement.",
    "Nos prestataires techniques : Vercel (hébergement), Supabase (dossiers), FormSubmit et Formspree (envoi des formulaires), Resend et Google (e-mails). Certains peuvent traiter des données aux États-Unis. Vous pouvez nous demander quelles garanties s'appliquent.",
    "Une autorité ou un tribunal, si la loi l'exige.",
  ]],
  ["Combien de temps", [
    `Une demande sans suite est gardée ${CONSERVATION}`,
    "Les factures et pièces comptables sont gardées 10 ans (article L123-22 du Code de commerce). Les documents d'un contrat sont gardés le temps nécessaire pour l'exécuter et répondre à un éventuel litige.",
  ]],
  ["Cookies", [
    "Ce site n'utilise aucun cookie de suivi, aucune mesure d'audience et aucune publicité : il n'y a donc pas de bandeau à accepter. Le calculateur garde votre volume dans l'onglet ouvert, et il disparaît quand vous le fermez.",
    "Les réseaux sociaux ouverts depuis nos liens appliquent leurs propres règles.",
  ]],
  ["Vos droits", [
    "Vous pouvez consulter, corriger, supprimer ou recevoir vos informations, limiter leur usage ou vous y opposer (articles 15 à 21 du RGPD). Vous pouvez aussi décider de ce qu'elles deviennent après votre décès (article 85 de la loi Informatique et Libertés).",
    <>Écrivez à {EMAIL}. Nous répondons dans un délai d&apos;un mois, qui peut être prolongé si la demande est complexe (article 12 du RGPD). Une preuve d&apos;identité n&apos;est demandée qu&apos;en cas de doute.</>,
    <>Si la réponse ne vous convient pas, vous pouvez saisir la CNIL : 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, ou <Lien href="https://www.cnil.fr/fr/plaintes">cnil.fr/fr/plaintes</Lien>.</>,
  ]],
  ["Sécurité", [
    "Les échanges avec le site sont chiffrés (HTTPS). L'accès aux dossiers est réservé aux personnes autorisées. Dernière mise à jour : 30 décembre 2026.",
  ]],
];

/** Texte voulu par le propriétaire. Une ambition, pas une promesse : rester au futur ou à « nous voulons ». */
function Ambition() {
  return (
    <section className="rounded-2xl bg-[#0A1F4D] p-5 text-white">
      <h3 className="text-lg font-bold">Notre ambition</h3>
      <p className="mt-2">MOVINDEM veut devenir un acteur majeur du déménagement et mettre les technologies les plus avancées au service de chaque départ.</p>
      <p className="mt-2">Le monde change : hausse des prix, réchauffement climatique, inondations, sécheresse, nouveaux métiers. Pour beaucoup de personnes, déménager n&apos;est plus seulement une envie, cela devient une nécessité.</p>
      <p className="mt-2">Nous voulons faciliter ce changement pour tous, du plus jeune au plus âgé :</p>
      <ul className="mt-1 list-disc space-y-1 pl-5 marker:text-[#FF8A3D]">
        <li>les étudiants et les jeunes qui prennent leur premier logement ;</li>
        <li>les couples, les familles et les parents seuls avec leurs enfants ;</li>
        <li>les personnes qui changent de travail, de ville ou de région ;</li>
        <li>les seniors et les personnes en situation de handicap ;</li>
        <li>les personnes touchées par une inondation, la chaleur ou la hausse du coût de la vie ;</li>
        <li>les artisans, les associations et les entreprises.</li>
      </ul>
      <p className="mt-2">Nous cherchons chaque jour des solutions simples, concrètes et adaptées à chacun. Notre vision : que demain, changer de vie soit plus facile que de faire ses cartons.</p>
    </section>
  );
}

export default function TextesLegaux({ sujet }: { sujet: "mentions" | "confidentialite" }) {
  return sujet === "mentions" ? <><Rubriques items={MENTIONS} /><Ambition /></> : <Rubriques items={CONFIDENTIALITE} />;
}
