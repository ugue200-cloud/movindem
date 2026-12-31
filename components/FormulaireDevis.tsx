"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import { envoyerDemande } from "../lib/envoi";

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

const communes = new Map<string, Promise<Record<string, string[]>>>();
/** Communes d'un code postal français. Liste vide si le code est inconnu ou la lecture impossible : la ville se tape alors à la main. */
function villesDe(cp: string): Promise<string[]> {
  const d = cp.slice(0, 2);
  if (!communes.has(d)) communes.set(d, fetch(`/codes-postaux/${d}.json`).then((r) => (r.ok ? r.json() : {})).catch(() => { communes.delete(d); return {}; }));
  return communes.get(d)!.then((liste) => liste[cp] ?? []);
}

function CodePostalVille({ cle }: { cle: "depart" | "arrivee" }) {
  const [ville, setVille] = useState("");
  const [choix, setChoix] = useState<string[]>([]);
  const dernier = useRef("");

  const chercher = async (cp: string) => {
    dernier.current = cp;
    const trouvees = /^\d{5}$/.test(cp) ? await villesDe(cp) : [];
    if (dernier.current !== cp) return; // le client a déjà changé le code
    setChoix(trouvees.length > 1 ? trouvees : []);
    if (trouvees.length === 1) setVille(trouvees[0]);
    else if (trouvees.length > 1) setVille((v) => (trouvees.includes(v) ? v : ""));
  };

  return (
    <div className="mt-1 grid grid-cols-[7rem_1fr] gap-3">
      <Champ label="Code postal" name={`${cle}_cp`} required inputMode="numeric" maxLength={10} onChange={(e) => chercher(e.target.value.trim())} />
      {choix.length > 1 ? (
        <label className="block text-sm font-semibold text-slate-800">Ville
          <select name={`${cle}_ville`} required value={ville} className={champ} onChange={(e) => { if (e.target.value === "autre") { setChoix([]); setVille(""); } else setVille(e.target.value); }}>
            <option value="" disabled>Choisir la commune</option>
            {choix.map((v) => <option key={v} value={v}>{v}</option>)}
            <option value="autre">Autre ville</option>
          </select>
        </label>
      ) : <Champ label="Ville" name={`${cle}_ville`} required value={ville} onChange={(e) => setVille(e.target.value)} />}
    </div>
  );
}

export function FormulaireDevis() {
  const [etape, setEtape] = useState(0);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [chargement, setChargement] = useState("");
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
      await envoyerDemande("Nouveau devis MOVINDEM", form.current!, "demenagement");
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
            <CodePostalVille cle={k} />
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
        <Champ label="Date souhaitée" name="date_souhaitee" type="date" onChange={(e) => setChargement(e.target.value)} />
        <Champ label="Date de livraison souhaitée" name="date_livraison_souhaitee" type="date" min={chargement || undefined} />
        <Choix label="Formule souhaitée (facultatif)" name="formule_souhaitee" options={["Je ne sais pas encore", "Économique", "Standard", "Luxe"].map((f) => [f, f])} />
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
