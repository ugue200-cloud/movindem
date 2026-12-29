"use client";
import { useEffect, useRef, useState } from "react";
import { reculer } from "../lib/dates";
import { SceneRue, type Decor } from "./SceneRue";

const court = (d: Date) => d.toLocaleDateString("fr-FR", { weekday: "long", month: "long", year: "numeric" });

/** Une date choisie, trois dates à retenir, et la rue qui s'anime à chaque étape. */
export function DatesUtiles({ jours, ouvres, affichage, a, decor }: { jours: number; ouvres?: boolean; affichage: { avant: number; titre: string }; a: string; decor: Decor }) {
  const [date, setDate] = useState("");
  const [etape, setEtape] = useState(0);
  const boite = useRef<HTMLDivElement>(null);
  const minuteurs = useRef<number[]>([]);
  const arreter = () => minuteurs.current.forEach(clearTimeout);
  const jouer = () => {
    arreter();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setEtape(2);
    setEtape(0);
    minuteurs.current = [1, 2].map((n) => window.setTimeout(() => setEtape(n), n * 1500));
  };
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); jouer(); } }, { threshold: 0.35 });
    if (boite.current) o.observe(boite.current);
    return () => { o.disconnect(); arreter(); };
  }, []);
  const [an, m, j] = date.split("-").map(Number);
  const jourJ = an >= 2000 && m && j ? new Date(an, m - 1, j) : null;
  const limite = jourJ && reculer(jourJ, jours, ouvres);
  const passe = limite && limite < new Date(new Date().setHours(0, 0, 0, 0));
  const etapes = [
    { titre: "Votre demande doit être reçue", d: limite, repere: `${jours} jours ${ouvres ? "ouvrés " : ""}avant` },
    { titre: affichage.titre, d: jourJ && reculer(jourJ, affichage.avant), repere: `${affichage.avant} jours avant` },
    { titre: "Vous déménagez", d: jourJ, repere: "Jour J" },
  ];
  return (
    <div className="neon rounded-[2.5rem]">
      <div ref={boite} className="overflow-hidden rounded-[2.5rem] bg-[#06183F] text-white">
        <div className="flex flex-wrap items-end justify-between gap-6 p-6 sm:p-9">
          <h2 className="max-w-md text-3xl font-extrabold tracking-tight sm:text-4xl">Vos trois dates à retenir</h2>
          <label className="block w-full font-bold sm:w-80">Jour de votre déménagement {a}
            <input type="date" value={date} onChange={(e) => { setDate(e.target.value); jouer(); }} className="mt-2 w-full rounded-2xl bg-white px-4 py-3.5 text-lg font-bold text-[#06245A]" />
          </label>
        </div>
        <SceneRue etape={etape} decor={decor} />
        <ol className="grid gap-3 p-4 sm:p-6 lg:grid-cols-3">
          {etapes.map((e, i) => (
            <li key={e.titre}>
              <button type="button" aria-pressed={i === etape} onClick={() => { arreter(); setEtape(i); }} className={`h-full w-full rounded-[1.75rem] p-5 text-left transition-colors duration-500 ${i === etape ? "bg-[#FF6200] text-[#06183F]" : "bg-[#0E2A5E] text-white hover:bg-[#0038A8]"}`}>
                <span className="block text-lg font-bold">{e.titre}</span>
                {e.d ? <span key={date} className="fondu mt-2 flex items-end gap-3"><strong className="text-6xl font-extrabold leading-none tracking-tighter tabular-nums">{e.d.getDate()}</strong><span className="font-semibold leading-tight">{court(e.d)}</span></span>
                  : <span className="mt-2 block text-2xl font-extrabold tracking-tight">{e.repere}</span>}
              </button>
            </li>
          ))}
        </ol>
        <p aria-live="polite" className="px-6 pb-7 text-lg sm:px-9">{passe ? <strong className="text-[#FFB27A]">Le délai est déjà dépassé. Appelez la mairie avant tout, ou décalez la date.</strong> : limite ? <>Demande à envoyer au plus tard le <strong>{limite.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</strong>.</> : "Choisissez votre date : vos trois jours s'affichent ici."}</p>
      </div>
    </div>
  );
}
