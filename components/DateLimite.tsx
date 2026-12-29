"use client";
import { useState } from "react";
import { reculer } from "../lib/dates";

const lire = (d: Date) => d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

/** Dernier jour pour envoyer la demande à la mairie, en jours calendaires ou ouvrés (du lundi au vendredi, sans les fériés). */
export function DateLimite({ jours, ouvres, a }: { jours: number; ouvres?: boolean; a: string }) {
  const [date, setDate] = useState("");
  const [an, m, j] = date.split("-").map(Number);
  const limite = an >= 2000 && m && j ? reculer(new Date(an, m - 1, j), jours, ouvres) : null;
  const passe = limite && limite < new Date(new Date().setHours(0, 0, 0, 0));
  return (
    <div className="rounded-[2rem] bg-white p-6 text-[#06245A] shadow-xl sm:p-8">
      <h2 className="text-2xl font-extrabold sm:text-3xl">Quand envoyer votre demande ?</h2>
      <div className="mt-5 grid items-end gap-6 md:grid-cols-2">
        <label className="block font-bold">Jour de votre déménagement {a}
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-500 bg-white px-3 py-3 text-base" />
        </label>
        <p aria-live="polite" className="text-lg leading-snug">
          {!limite ? "Choisissez votre date : la limite s'affiche ici."
            : passe ? <><strong className="block text-xl text-[#B42318]">Le délai est déjà dépassé.</strong>Appelez la mairie avant tout, ou décalez la date.</>
            : <>À envoyer au plus tard le <strong className="block text-2xl font-extrabold text-[#C24500]">{lire(limite)}</strong></>}
        </p>
      </div>
    </div>
  );
}
