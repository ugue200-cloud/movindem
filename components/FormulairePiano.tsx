"use client";
import { useRef, useState } from "react";
import { Champ, Choix, champ } from "./FormulaireDevis";

const ETAPES = ["Votre piano", "Le trajet", "Vos coordonnées"];

export function FormulairePiano({ pianos, methodes }: { pianos: string[]; methodes: string[] }) {
  const [etape, setEtape] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const form = useRef<HTMLFormElement>(null);
  const titre = useRef<HTMLHeadingElement>(null);
  const aller = (n: number) => { setEtape(n); requestAnimationFrame(() => titre.current?.focus()); };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const zone = form.current!.querySelectorAll("fieldset[data-etape]")[etape];
    const invalide = [...zone.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select")].find((c) => !c.checkValidity());
    if (invalide) { invalide.reportValidity(); return; }
    if (etape < ETAPES.length - 1) { aller(etape + 1); return; }
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mgayppqa", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: "Nouvelle demande devis Piano - Movindem", ...Object.fromEntries(new FormData(form.current!).entries()) }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  const cadre = (n: number) => ({ hidden: etape !== n, className: "space-y-4", "data-etape": n });
  if (status === "sent") {
    return (
      <div id="devis-piano" role="status" className="scroll-mt-24 rounded-3xl bg-white p-7 text-slate-900 shadow-2xl">
        <h2 className="text-2xl font-extrabold text-[#0A1F4D]">Votre demande est envoyée</h2>
        <p className="mt-3 leading-relaxed">Un conseiller va étudier votre piano et les accès, puis vous recontacter.</p>
      </div>
    );
  }
  return (
    <form id="devis-piano" ref={form} onSubmit={handleSubmit} noValidate className="scroll-mt-24 rounded-3xl bg-white p-5 text-slate-900 shadow-2xl sm:p-7">
      <p className="text-sm font-semibold text-slate-600">Devis piano gratuit, étape {etape + 1} sur {ETAPES.length}</p>
      <div aria-hidden="true" className="mt-2 grid grid-cols-3 gap-1.5">
        {ETAPES.map((t, i) => <span key={t} className={`h-1.5 rounded-full ${i <= etape ? "bg-[#FF5500]" : "bg-slate-200"}`} />)}
      </div>
      <h2 ref={titre} tabIndex={-1} className="mb-4 mt-4 text-2xl font-extrabold outline-none">{ETAPES[etape]}</h2>

      <fieldset {...cadre(0)}>
        <legend className="sr-only">Votre piano</legend>
        <Choix label="Type de piano" name="pianoType" required options={pianos.map((p) => [p, p])} />
        <Champ label="Marque et modèle" name="brandModel" required />
        <Choix label="Passage souhaité" name="preferredMethod" options={methodes.map((m) => [m, m])} />
      </fieldset>

      <fieldset {...cadre(1)}>
        <legend className="sr-only">Le trajet</legend>
        <Champ label="Adresse de départ" name="departureAddress" required />
        <Champ label="Étage et ascenseur au départ" name="departureFloor" />
        <Champ label="Adresse d'arrivée" name="arrivalAddress" required />
        <Champ label="Étage et ascenseur à l'arrivée" name="arrivalFloor" />
      </fieldset>

      <fieldset {...cadre(2)}>
        <legend className="sr-only">Vos coordonnées</legend>
        <Champ label="E-mail" name="email" type="email" required autoComplete="email" />
        <Champ label="Téléphone" name="phone" type="tel" required autoComplete="tel" />
        <Champ label="Date souhaitée" name="date" type="date" />
        <label className="block text-sm font-semibold text-slate-800">Autres meubles, accès difficile, lien vers des photos (facultatif)
          <textarea name="otherItems" rows={2} className={champ} />
        </label>
      </fieldset>

      <div className="mt-6 flex gap-3">
        {etape > 0 && <button type="button" onClick={() => aller(etape - 1)} className="rounded-xl border-2 border-slate-300 px-4 py-3.5 font-bold text-slate-800 hover:border-slate-500">Retour</button>}
        <button type="submit" disabled={status === "sending"} className="flex-1 rounded-xl bg-[#FF5500] px-5 py-3.5 text-lg font-extrabold text-[#0A1F4D] transition hover:bg-[#FF7A33] disabled:opacity-60">
          {etape < ETAPES.length - 1 ? "Continuer" : status === "sending" ? "Envoi en cours…" : "Demander mon devis piano"}
        </button>
      </div>
      {status === "error" && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">Votre demande n&apos;est pas partie. Réessayez dans un instant ou écrivez à contactmovindem.fr@gmail.com.</p>}
    </form>
  );
}
