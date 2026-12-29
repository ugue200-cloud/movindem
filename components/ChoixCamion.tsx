"use client";
import { useState } from "react";

const CHOIX = [
  { nom: "Studio", camion: "12 m³", texte: "Un fourgon sans hayon suffit en général. Il se conduit presque comme une grande voiture, mais il est haut : attention aux parkings." },
  { nom: "T2", camion: "12 à 14 m³", texte: "Prenez le plus grand des deux si vous avez une cave, un canapé d'angle ou plus de 60 cartons." },
  { nom: "T3", camion: "14 à 20 m³", texte: "Un T3 peu meublé tient dans 14 m³. Pour une famille, visez 20 m³ et surveillez le poids." },
  { nom: "T4 ou maison", camion: "20 m³, souvent en plusieurs voyages", texte: "Un seul voyage suffit rarement quand il y a un garage, une cave ou beaucoup de livres. C'est ici qu'un déménageur fait gagner le plus de temps." },
];

export function ChoixCamion() {
  const [n, setN] = useState(1);
  return (
    <div className="rounded-3xl bg-white p-6 text-[#06245A] shadow-xl sm:p-8">
      <fieldset>
        <legend className="text-xl font-extrabold">Quel est votre logement ?</legend>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CHOIX.map((c, i) => (
            <label key={c.nom} className={`cursor-pointer rounded-xl border-2 px-3 py-3 text-center font-bold has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#06245A] ${i === n ? "border-[#06245A] bg-[#06245A] text-white" : "border-slate-300 bg-white"}`}>
              <input type="radio" name="logement-camion" checked={i === n} onChange={() => setN(i)} className="sr-only" />{c.nom}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" className="mt-6">
        <p className="text-3xl font-extrabold sm:text-4xl">{CHOIX[n].camion}</p>
        <p className="mt-2 text-lg leading-relaxed">{CHOIX[n].texte}</p>
      </div>
    </div>
  );
}
