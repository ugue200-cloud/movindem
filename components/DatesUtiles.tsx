"use client";
import { useEffect, useRef, useState } from "react";
import { reculer } from "../lib/dates";
import { SceneRue, type Decor } from "./SceneRue";

const mot = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("fr-FR", o);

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
    <div className="neon mx-auto max-w-5xl rounded-[2rem]">
      <div ref={boite} className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[2rem] bg-[#06183F] text-white lg:grid-cols-[23rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
        <div className="p-6 pb-4 lg:pb-3">
          <h2 className="text-2xl font-extrabold tracking-tight">Vos trois dates à retenir</h2>
          <label className="mt-3 block text-base font-bold">Jour de votre déménagement {a}
            <input type="date" value={date} onChange={(e) => { setDate(e.target.value); jouer(); }} className="mt-1.5 w-full rounded-xl bg-white px-4 py-2.5 text-base font-bold text-[#06245A]" />
          </label>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1"><SceneRue etape={etape} decor={decor} /></div>
        <div className="p-4 lg:px-6 lg:pb-5 lg:pt-0">
        <ol className="grid gap-2">
          {etapes.map((e, i) => (
            <li key={e.titre}>
              <button type="button" aria-pressed={i === etape} onClick={() => { arreter(); setEtape(i); }} className={`flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-left transition-colors duration-300 ${i === etape ? "bg-[#FF6200] text-[#06183F]" : "bg-[#0E2A5E] text-white hover:bg-[#0038A8]"}`}>
                <span className="text-base font-bold leading-tight">{e.titre}</span>
                {e.d ? <span key={date} className="fondu flex shrink-0 items-center gap-2"><strong className="text-4xl font-extrabold leading-none tracking-tighter tabular-nums">{e.d.getDate()}</strong><span className="w-20 text-sm font-semibold leading-tight">{mot(e.d, { weekday: "long" })}<br />{mot(e.d, { month: "long" })}</span></span>
                  : <span className="shrink-0 text-right text-base font-extrabold">{e.repere}</span>}
              </button>
            </li>
          ))}
        </ol>
        <p aria-live="polite" className="mt-3 min-h-12 text-base leading-snug">{passe ? <strong className="text-[#FFB27A]">Le délai est déjà dépassé. Appelez la mairie avant tout, ou décalez la date.</strong> : limite ? <>Demande à envoyer au plus tard le <strong>{limite.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</strong>.</> : "Choisissez votre date : vos trois jours s'affichent ici."}</p>
        </div>
      </div>
    </div>
  );
}
