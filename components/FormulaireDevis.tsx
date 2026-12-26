"use client";
import { useRef, useState, useSyncExternalStore } from "react";

const lireVolume = () => { try { return sessionStorage.getItem("movindem-volume"); } catch { return null; } };
const sansSuivi = () => () => {};

const ETAPES = ["Votre trajet", "Vos logements", "Date et volume", "Vos coordonnées"];
export const champ = "mt-1 w-full rounded-lg border border-slate-400 bg-white px-3 py-3 text-base text-slate-900 focus:border-[#0038A8] focus:outline-2 focus:outline-[#0038A8]";

export function Champ({ label, name, ...p }: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <label className="block text-sm font-semibold text-slate-800">{label}{p.required ? "" : " (facultatif)"}<input name={name} className={champ} {...p} /></label>;
}
export function Choix({ label, name, options, required }: { label: string; name: string; options: [string, string][]; required?: boolean }) {
  return (
    <label className="block text-sm font-semibold text-slate-800">{label}
      <select name={name} required={required} defaultValue={required ? "" : options[0][0]} className={champ}>
        {required && <option value="" disabled>Choisir</option>}
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </label>
  );
}

/** Envoie la demande ; renvoie false si le service refuse ou ne répond pas en 12 secondes. */
async function envoyer(url: string, donnees: Record<string, unknown>) {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(donnees),
      signal: AbortSignal.timeout(12000),
    });
    const r = await res.json().catch(() => null);
    return res.ok && (r?.ok === true || String(r?.success) === "true");
  } catch {
    return false;
  }
}

export function FormulaireDevis() {
  const [etape, setEtape] = useState(0);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const garde = useSyncExternalStore(sansSuivi, lireVolume, () => null);
  const calcul: { volume: number; liste: string } | null = garde ? JSON.parse(garde) : null;
  const titre = useRef<HTMLHeadingElement>(null);

  const aller = (n: number) => { setEtape(n); requestAnimationFrame(() => titre.current?.focus()); };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const zone = form.current!.querySelectorAll("fieldset")[etape];
    const invalide = [...zone.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select")].find((c) => !c.checkValidity());
    if (invalide) { invalide.reportValidity(); return; }
    if (etape < ETAPES.length - 1) { aller(etape + 1); return; }

    setSending(true);
    setFailed(false);
    try {
      const payload = Object.fromEntries(new FormData(form.current!).entries());
      payload._subject = "Nouveau devis MOVINDEM";
      if (!(await envoyer("https://formspree.io/f/mgayppqa", payload)) &&
          !(await envoyer("https://formsubmit.co/ajax/8d83a6975839e9a010e0f96fa20aa1fd", { ...payload, _template: "table" }))) throw new Error("Envoi refusé");
      window.location.assign("/devis-envoye");
    } catch {
      setFailed(true);
      setSending(false);
    }
  };

  const cadre = (n: number) => ({ hidden: etape !== n, className: "space-y-4" });
  return (
    <form id="devis" ref={form} onSubmit={handleSubmit} noValidate className="scroll-mt-24 rounded-3xl bg-white p-5 text-slate-900 shadow-2xl sm:p-7">
      <p className="text-sm font-semibold text-slate-600">Devis gratuit, étape {etape + 1} sur {ETAPES.length}</p>
      <div aria-hidden="true" className="mt-2 grid grid-cols-4 gap-1.5">
        {ETAPES.map((t, i) => <span key={t} className={`h-1.5 rounded-full ${i <= etape ? "bg-[#FF5500]" : "bg-slate-200"}`} />)}
      </div>
      <h2 ref={titre} tabIndex={-1} className="mb-4 mt-4 text-2xl font-extrabold outline-none">{ETAPES[etape]}</h2>

      <fieldset {...cadre(0)}>
        <legend className="sr-only">Votre trajet</legend>
        {([["depart", "Départ"], ["arrivee", "Arrivée"]] as const).map(([k, t]) => (
          <div key={k}>
            <p className="font-extrabold text-[#0038A8]">{t}</p>
            <div className="mt-1 grid grid-cols-[7rem_1fr] gap-3">
              <Champ label="Code postal" name={`${k}_cp`} required inputMode="numeric" maxLength={10} />
              <Champ label="Ville" name={`${k}_ville`} required />
            </div>
          </div>
        ))}
      </fieldset>

      <fieldset {...cadre(1)}>
        <legend className="sr-only">Vos logements</legend>
        {([["depart", "Au départ"], ["arrivee", "À l'arrivée"]] as const).map(([k, t]) => (
          <div key={k}>
            <p className="font-extrabold text-[#0038A8]">{t}</p>
            <div className="mt-1 grid grid-cols-2 gap-3">
              <div className="col-span-2"><Champ label="Numéro et rue" name={`${k}_adresse`} required /></div>
              <Choix label="Logement" name={`${k}_type`} required options={[["appartement", "Appartement"], ["maison", "Maison"]]} />
              <Choix label="Ascenseur" name={`${k}_ascenseur`} options={[["non", "Non"], ["oui", "Oui"]]} />
              <Champ label="Étage" name={`${k}_etages`} type="number" min={0} />
              <Champ label="Pièces" name={`${k}_pieces`} type="number" min={1} />
            </div>
          </div>
        ))}
      </fieldset>

      <fieldset {...cadre(2)}>
        <legend className="sr-only">Date et volume</legend>
        <Champ label="Date souhaitée" name="date_souhaitee" type="date" />
        <Champ key={garde} label="Volume estimé en m³" name="volume_estime_m3" type="number" min={1} defaultValue={calcul?.volume} />
        {calcul && <input type="hidden" name="inventaire" value={calcul.liste} />}
        <p className="text-sm text-slate-600">{calcul ? "Volume repris du calculateur. Votre liste de meubles sera jointe à la demande." : "Vous ne connaissez pas le volume ? Passez à la suite : un conseiller le calcule avec vous en visio."}</p>
      </fieldset>

      <fieldset {...cadre(3)}>
        <legend className="sr-only">Vos coordonnées</legend>
        <div className="grid grid-cols-2 gap-3">
          <Champ label="Prénom" name="prenom" required autoComplete="given-name" />
          <Champ label="Nom" name="nom" required autoComplete="family-name" />
        </div>
        <Champ label="Téléphone" name="telephone" type="tel" required autoComplete="tel" />
        <Champ label="E-mail" name="email" type="email" required autoComplete="email" />
      </fieldset>

      <div className="mt-6 flex gap-3">
        {etape > 0 && <button type="button" onClick={() => aller(etape - 1)} className="rounded-xl border-2 border-slate-300 px-4 py-3.5 font-bold text-slate-800 hover:border-slate-500">Retour</button>}
        <button type="submit" disabled={sending} className="flex-1 rounded-xl bg-[#FF5500] px-5 py-3.5 text-lg font-extrabold text-[#0A1F4D] transition hover:bg-[#FF7A33] disabled:opacity-60">
          {etape < ETAPES.length - 1 ? "Continuer" : sending ? "Envoi en cours…" : "Demander mon devis gratuit"}
        </button>
      </div>
      {failed && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">Votre demande n&apos;est pas partie. Réessayez dans un instant ou écrivez à contactmovindem.fr@gmail.com.</p>}
    </form>
  );
}
