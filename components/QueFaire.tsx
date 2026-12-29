"use client";
import { useState } from "react";

const QUESTIONS = ["L'avez-vous utilisé cette année ?", "Est-il en bon état ?", "Vaut-il le temps d'une annonce ?"];
const FINS = {
  garder: ["Gardez-le", "Il vous sert vraiment : il mérite sa place dans le camion."],
  jeter: ["Déposez-le au bon endroit", "Déchèterie, encombrants ou magasin selon l'objet. Pas sur le trottoir sans l'accord de la mairie."],
  vendre: ["Vendez-le", "Publiez l'annonce tôt, et fixez une date limite. Passé ce jour, donnez-le."],
  donner: ["Donnez-le", "Proche, voisin ou association. Appelez avant de vous déplacer : tout n'est pas accepté."],
};

/** Trois questions au plus pour décider du sort d'un objet. */
export function QueFaire() {
  const [r, setR] = useState<boolean[]>([]);
  const fin = r[0] ? "garder" : r[1] === false ? "jeter" : r.length === 3 ? (r[2] ? "vendre" : "donner") : null;
  return (
    <div className="rounded-[2rem] bg-[#FF7417] p-6 text-[#06245A] sm:p-9">
      <h2 className="text-lg font-extrabold">Prenez un objet, et répondez</h2>
      <div aria-live="polite" className="mt-3 min-h-28">
        {fin ? <><p className="text-3xl font-extrabold sm:text-4xl">{FINS[fin][0]}</p><p className="mt-3 text-lg font-medium">{FINS[fin][1]}</p></>
          : <p className="text-3xl font-extrabold sm:text-4xl">{QUESTIONS[r.length]}</p>}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        {fin ? <button type="button" onClick={() => setR([])} className="rounded-xl bg-[#06245A] px-6 py-3 text-lg font-extrabold text-white">Un autre objet</button>
          : [true, false].map((v) => <button key={String(v)} type="button" onClick={() => setR([...r, v])} className="min-w-28 rounded-xl bg-[#06245A] px-6 py-3 text-lg font-extrabold text-white hover:bg-[#0038A8]">{v ? "Oui" : "Non"}</button>)}
      </div>
    </div>
  );
}
