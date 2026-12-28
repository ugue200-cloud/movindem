import { CONSERVATION, EDITEUR, EMAIL, HEBERGEUR, MEDIATEUR } from "../lib/editeur";
import { PHONE_DISPLAY } from "../lib/seo-data";

function Fenetre({ id, titre, children }: { id: string; titre: string; children: React.ReactNode }) {
  return (
    <div id={id} popover="auto" role="dialog" aria-label={titre} className="m-auto max-h-[70vh] w-[min(26rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl bg-white p-5 text-left text-xs leading-relaxed text-slate-600 shadow-2xl backdrop:bg-black/40">
      <div className="mb-2 flex items-center justify-between gap-4">
        <p className="text-sm font-bold text-[#0A1F4D]">{titre}</p>
        <button type="button" popoverTarget={id} popoverTargetAction="hide" aria-label="Fermer" className="-m-2 p-2 text-xl leading-none text-slate-500 hover:text-slate-900">×</button>
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

const suite = (lignes: [string, string | null][]) => lignes.filter(([, v]) => v).map(([l, v]) => `${l} : ${v}`).join(" · ");

/** Deux liens discrets, chacun ouvre une petite fenêtre sans quitter la page. Ne décrit que ce que le site fait (voir lib/envoi.ts). */
export function MentionsBas() {
  const mediateur = suite(MEDIATEUR);
  return (
    <div data-nosnippet className="w-full text-[11px] opacity-80">
      <button type="button" popoverTarget="mentions" className="py-2 pr-4 hover:underline">Mentions légales</button>
      <button type="button" popoverTarget="confidentialite" className="py-2 pr-4 hover:underline">Confidentialité</button>
      <Fenetre id="mentions" titre="Mentions légales">
        <p>{suite(EDITEUR)}</p>
        <p>{PHONE_DISPLAY} · {EMAIL}</p>
        <p>Hébergeur : {HEBERGEUR.map(([, v]) => v).filter(Boolean).join(", ")}</p>
        {mediateur && <p>{mediateur}</p>}
      </Fenetre>
      <Fenetre id="confidentialite" titre="Confidentialité">
        <p>Les informations des formulaires (identité, contact, adresses, logement, volume, piano ou entreprise partenaire) servent à répondre à votre demande, à préparer le devis et à réaliser le contrat, ou à étudier une candidature.</p>
        <p>Elles sont reçues par MOVINDEM, par le déménageur retenu après validation de son contrat, et par nos prestataires techniques : Vercel, Supabase, FormSubmit, Formspree, Resend et Google. Certains peuvent les traiter aux États-Unis.</p>
        <p>Une demande sans suite est gardée {CONSERVATION}</p>
        <p>Aucun cookie de suivi ni publicité. Le calculateur garde votre volume dans l&apos;onglet ouvert seulement.</p>
        <p>Pour consulter, corriger, supprimer ou recevoir vos informations, limiter leur usage ou vous y opposer : {EMAIL}. Vous pouvez aussi saisir la CNIL.</p>
      </Fenetre>
    </div>
  );
}
