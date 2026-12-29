"use client";
import { useState } from "react";

const AGES = [
  { nom: "Avant 3 ans", titre: "Garder ses repères", points: ["Installez sa chambre en premier, avec le même lit et la même veilleuse.", "Ne lavez pas le doudou juste avant : l'odeur le rassure.", "Faites-le garder le jour J, si possible chez quelqu'un qu'il connaît."] },
  { nom: "3 à 6 ans", titre: "Raconter et montrer", points: ["Expliquez avec des mots simples : on part tous ensemble, et les jouets viennent aussi.", "Passez devant la nouvelle maison et la nouvelle école avant le départ.", "Laissez-le décorer son propre carton."] },
  { nom: "7 à 11 ans", titre: "Lui donner un rôle", points: ["Confiez-lui le tri de ses jouets et de ses livres.", "Prenez les adresses de ses amis avant le dernier jour.", "Cherchez avec lui un club ou une activité près du nouveau logement."] },
  { nom: "12 ans et plus", titre: "Le prévenir tôt", points: ["Annoncez-lui la date dès qu'elle est connue, sans attendre les cartons.", "Laissez-le choisir la place de ses meubles.", "Prévoyez une visite aux anciens amis après l'installation."] },
];

/** Un conseil par âge. Boutons simples : ils se lisent aussi au clavier. */
export function OngletsAge() {
  const [i, setI] = useState(1);
  const a = AGES[i];
  return (
    <div className="rounded-[2rem] bg-white p-5 text-[#06245A] shadow-xl sm:p-8">
      <h2 className="text-2xl font-extrabold sm:text-3xl">Quel âge a votre enfant ?</h2>
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {AGES.map((x, n) => <button key={x.nom} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`rounded-full border-2 border-[#06245A] px-3 py-3 font-extrabold transition-colors ${n === i ? "bg-[#06245A] text-white" : "bg-white hover:bg-[#FFE3CF]"}`}>{x.nom}</button>)}
      </div>
      <div aria-live="polite" className="mt-6">
        <p className="text-2xl font-extrabold">{a.titre}</p>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">{a.points.map((p) => <li key={p} className="rounded-3xl bg-[#FFF1E3] p-5 text-base font-medium leading-relaxed">{p}</li>)}</ul>
      </div>
    </div>
  );
}
