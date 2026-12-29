"use client";
import { useState } from "react";

const lire = (d: Date) => d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

const cle = (d: Date) => `${d.getMonth() + 1}-${d.getDate()}`;
/** Jours fériés en France métropolitaine. */
function feries(an: number) {
  const g = an % 19, s = Math.floor(an / 100), h = (s - Math.floor(s / 4) - Math.floor((8 * s + 13) / 25) + 19 * g + 15) % 30;
  const i = h - Math.floor(h / 28) * (1 - Math.floor(29 / (h + 1)) * Math.floor((21 - g) / 11));
  const p = i - ((an + Math.floor(an / 4) + i + 2 - s + Math.floor(s / 4)) % 7);
  const mois = 3 + Math.floor((p + 40) / 44), jour = p + 28 - 31 * Math.floor(mois / 4);
  return ["1-1", "5-1", "5-8", "7-14", "8-15", "11-1", "11-11", "12-25", ...[1, 39, 50].map((n) => cle(new Date(an, mois - 1, jour + n)))];
}
function reculer(d: Date, jours: number, ouvres?: boolean) {
  if (!ouvres) return new Date(d.getFullYear(), d.getMonth(), d.getDate() - jours);
  const r = new Date(d);
  for (let n = jours; n > 0;) {
    r.setDate(r.getDate() - 1);
    if (r.getDay() % 6 && !feries(r.getFullYear()).includes(cle(r))) n--;
  }
  return r;
}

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
