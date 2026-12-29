"use client";
import { useState } from "react";

const AGES = [
  { max: 2, titre: "Garder ses repères", points: ["Installez sa chambre en premier, avec le même lit et la même veilleuse.", "Ne lavez pas le doudou juste avant : l'odeur le rassure.", "Faites-le garder le jour J, si possible chez quelqu'un qu'il connaît."] },
  { max: 6, titre: "Raconter et montrer", points: ["Expliquez avec des mots simples : on part tous ensemble, et les jouets viennent aussi.", "Passez devant la nouvelle maison et la nouvelle école avant le départ.", "Laissez-le décorer son propre carton."] },
  { max: 11, titre: "Lui donner un rôle", points: ["Confiez-lui le tri de ses jouets et de ses livres.", "Prenez les adresses de ses amis avant le dernier jour.", "Cherchez avec lui un club ou une activité près du nouveau logement."] },
  { max: 17, titre: "Le prévenir tôt", points: ["Annoncez-lui la date dès qu'elle est connue, sans attendre les cartons.", "Laissez-le choisir la place de ses meubles.", "Prévoyez une visite aux anciens amis après l'installation."] },
];

/** On fait glisser l'âge, les conseils suivent. */
export function CurseurAge() {
  const [age, setAge] = useState(5);
  const a = AGES.find((x) => age <= x.max)!;
  const texte = age === 0 ? "Moins d'un an" : age === 1 ? "1 an" : `${age} ans`;
  return (
    <div className="overflow-hidden rounded-[2.5rem] bg-[#0B2350] bg-[radial-gradient(circle_at_-10%_118%,#FF6200_0%,#9A3D1E_24%,#0B2350_56%,#06183F_100%)] p-6 text-white shadow-[0_40px_80px_-30px_rgba(6,24,63,.6)] sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[20rem_1fr] lg:gap-14">
        <div>
          <h2 className="text-xl font-extrabold">Quel âge a votre enfant ?</h2>
          <p aria-hidden="true" className="mt-2 flex items-baseline gap-3 font-extrabold tabular-nums"><span className="text-[8rem] leading-none tracking-tighter sm:text-[10rem]">{age}</span><span className="text-3xl">{age > 1 ? "ans" : "an"}</span></p>
          <input type="range" min={0} max={17} value={age} onChange={(e) => setAge(Number(e.target.value))} aria-label="Âge de l'enfant" aria-valuetext={texte} className="curseur mt-5 w-full" style={{ "--p": `${(age / 17) * 100}%` } as React.CSSProperties} />
          <p className="mt-2 flex justify-between text-sm font-semibold"><span>Bébé</span><span>17 ans</span></p>
        </div>
        <div aria-live="polite" className="lg:min-h-80">
          <div key={a.titre} className="fondu">
            <p className="text-3xl font-extrabold tracking-tight sm:text-5xl">{a.titre}</p>
            <ul className="mt-6 divide-y divide-white/25">{a.points.map((p) => <li key={p} className="py-4 text-lg leading-snug">{p}</li>)}</ul>
          </div>
        </div>
      </div>
    </div>
  );
}
