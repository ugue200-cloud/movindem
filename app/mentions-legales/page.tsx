import type { Metadata } from "next";
import Link from "next/link";
import { Lignes, PageLegale, Partie, lienTexte } from "../../components/PageLegale";
import { EDITEUR, EMAIL, HEBERGEUR, MEDIATEUR } from "../../lib/editeur";
import { PHONE_DISPLAY, PHONE_HREF } from "../../lib/seo-data";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, hébergeur et contact du site movindem.fr.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <PageLegale titre="Mentions légales">
      <Partie titre="Éditeur du site">
        <Lignes lignes={[
          ...EDITEUR,
          ["Téléphone", <a key="t" href={PHONE_HREF} className={lienTexte}>{PHONE_DISPLAY}</a>],
          ["E-mail", <a key="e" href={`mailto:${EMAIL}`} className={lienTexte}>{EMAIL}</a>],
        ]} />
      </Partie>
      <Partie titre="Hébergeur"><Lignes lignes={HEBERGEUR} /></Partie>
      <Partie titre="En cas de litige">
        <p>Contactez-nous d&apos;abord : nous cherchons une solution avec vous.</p>
        {MEDIATEUR.some(([, nom]) => nom) && (
          <>
            <p>Si le désaccord persiste, un client particulier peut saisir gratuitement le médiateur de la consommation.</p>
            <Lignes lignes={MEDIATEUR} />
          </>
        )}
      </Partie>
      <Partie titre="Données personnelles">
        <p>L&apos;usage de vos informations est expliqué dans la page <Link href="/confidentialite" className={lienTexte}>Confidentialité</Link>.</p>
      </Partie>
    </PageLegale>
  );
}
