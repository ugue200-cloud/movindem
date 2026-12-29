"use client";
import { useState } from "react";

/** Même jour, un ou trois mois plus tard. Le 31 devient le dernier jour du mois s'il n'existe pas. */
export function finDePreavis(recu: string, mois: number): Date | null {
  const [a, m, j] = recu.split("-").map(Number);
  if (!a || a < 2000 || !m || !j) return null;
  const dernier = new Date(a, m - 1 + mois + 1, 0).getDate();
  return new Date(a, m - 1 + mois, Math.min(j, dernier));
}

export function FinDePreavis() {
  const [recu, setRecu] = useState("");
  const [mois, setMois] = useState(3);
  const fin = finDePreavis(recu, mois);
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-xl sm:p-8">
      <h2 className="text-2xl font-extrabold sm:text-3xl">Quand finit votre préavis ?</h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="block font-bold">Jour où le propriétaire reçoit la lettre
          <input type="date" value={recu} onChange={(e) => setRecu(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-500 bg-white px-3 py-3 text-base" />
        </label>
        <fieldset>
          <legend className="font-bold">Durée de votre préavis</legend>
          <div className="mt-2 flex gap-3">
            {[1, 3].map((n) => (
              <label key={n} className={`flex-1 cursor-pointer rounded-lg border-2 px-3 py-2.5 text-center text-base font-bold ${mois === n ? "border-[#06245A] bg-[#06245A] text-white" : "border-slate-400 bg-white"}`}>
                <input type="radio" name="duree-preavis" checked={mois === n} onChange={() => setMois(n)} className="mr-2" />{n} mois
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <p aria-live="polite" className="mt-5 text-lg">
        {fin ? <>Votre préavis se termine le <strong>{fin.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</strong>, à minuit.</> : "Choisissez une date pour voir le résultat."}
      </p>
    </div>
  );
}
