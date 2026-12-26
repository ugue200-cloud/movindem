"use client";
import { useState } from "react";
import { Champ } from "./FormulaireDevis";

export function FormulairePartenaire() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const donnees = Object.fromEntries(new FormData(e.currentTarget).entries());
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mgayppqa", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: "Nouvelle demande partenaire - Espace Déménageurs", ...donnees }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div id="demande" role="status" className="scroll-mt-24 rounded-3xl bg-white p-7 text-slate-900 shadow-2xl">
        <h2 className="text-2xl font-extrabold text-[#0A1F4D]">Votre demande est envoyée</h2>
        <p className="mt-3 leading-relaxed">Votre dossier a bien été transmis. Notre équipe vous rappelle rapidement.</p>
      </div>
    );
  }
  return (
    <form id="demande" onSubmit={handleSubmit} className="scroll-mt-24 space-y-4 rounded-3xl bg-white p-5 text-slate-900 shadow-2xl sm:p-7">
      <h2 className="text-2xl font-extrabold text-[#0A1F4D]">Première demande partenaire</h2>
      <div className="grid grid-cols-2 gap-3">
        <Champ label="Nom" name="nom" required autoComplete="family-name" />
        <Champ label="Prénom" name="prenom" required autoComplete="given-name" />
      </div>
      <Champ label="Nom de l'entreprise" name="entreprise" required autoComplete="organization" />
      <Champ label="Numéro de SIRET" name="siret" required inputMode="numeric" />
      <Champ label="Adresse" name="adresse" required autoComplete="street-address" />
      <Champ label="Téléphone" name="telephone" type="tel" required autoComplete="tel" />
      <Champ label="Adresse e-mail" name="email" type="email" required autoComplete="email" />
      <button type="submit" disabled={status === "sending"} className="w-full rounded-xl bg-[#FF5500] px-5 py-3.5 text-lg font-extrabold text-[#0A1F4D] transition hover:bg-[#FF7A33] disabled:opacity-60">
        {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>
      {status === "error" && <p role="alert" className="text-sm font-semibold text-red-700">Votre demande n&apos;est pas partie. Réessayez dans un instant ou écrivez à contactmovindem.fr@gmail.com.</p>}
    </form>
  );
}
