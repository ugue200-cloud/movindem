import { FenetreLegale } from "./FenetreLegale";
import { CONSERVATION, COURRIER, EDITEUR, EMAIL, HEBERGEUR, MEDIATEUR } from "../lib/editeur";
import { PHONE_DISPLAY } from "../lib/seo-data";

const suite = (lignes: [string, string | null][]) => lignes.filter(([, v]) => v).map(([l, v]) => `${l} : ${v}`).join(" · ");

/** Deux liens discrets, chacun ouvre une petite fenêtre sans quitter la page. Ne décrit que ce que le site fait (voir lib/envoi.ts). */
export function MentionsBas() {
  return (
    <div data-nosnippet className="w-full text-[11px] opacity-80">
      <button type="button" popoverTarget="mentions" className="py-2 pr-4 hover:underline">Mentions légales</button>
      <button type="button" popoverTarget="confidentialite" className="py-2 pr-4 hover:underline">Confidentialité</button>
      <FenetreLegale id="mentions" titre="Mentions légales">
        <p>{suite(EDITEUR)}</p>
        <p>{PHONE_DISPLAY} · {EMAIL}</p>
        <p>Courrier et réclamations : {COURRIER}</p>
        <p>Hébergeur : {HEBERGEUR.map(([, v]) => v).filter(Boolean).join(", ")}</p>
        {MEDIATEUR.adherent && <p>Médiateur de la consommation : {MEDIATEUR.nom}, {MEDIATEUR.adresse}, {MEDIATEUR.site.replace("https://", "")}</p>}
      </FenetreLegale>
      <FenetreLegale id="confidentialite" titre="Confidentialité">
        <p>Vos informations servent à répondre à votre demande et à réaliser votre déménagement. Elles ne sont pas vendues, et une demande sans suite est gardée {CONSERVATION} Pour exercer vos droits : {EMAIL}.</p>
      </FenetreLegale>
    </div>
  );
}
