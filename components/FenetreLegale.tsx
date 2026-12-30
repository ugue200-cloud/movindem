"use client";
import { lazy, Suspense, useState } from "react";

const TextesLegaux = lazy(() => import("./TextesLegaux"));

/** Petite fenêtre ouverte depuis le bas de page. L'essentiel est déjà dans la page, le détail arrive à l'ouverture. */
export function FenetreLegale({ id, titre, children }: { id: "mentions" | "confidentialite"; titre: string; children: React.ReactNode }) {
  const [vue, setVue] = useState(false);
  return (
    <div id={id} popover="auto" role="dialog" aria-label={titre} onToggle={(e) => { if (e.newState === "open") setVue(true); }} className="m-auto max-h-[82dvh] w-[min(44rem,calc(100vw-1.5rem))] overflow-y-auto overscroll-contain rounded-2xl bg-white text-left text-sm leading-relaxed text-slate-700 shadow-2xl backdrop:bg-black/40">
      <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-2">
        <p className="text-lg font-bold text-[#0A1F4D]">{titre}</p>
        <button type="button" popoverTarget={id} popoverTargetAction="hide" aria-label="Fermer" className="-mr-2 h-11 w-11 text-2xl leading-none text-slate-600 hover:text-slate-900">×</button>
      </div>
      <div className="space-y-4 px-5 pb-6 pt-4">
        {children}
        {vue && <Suspense fallback={<p>Chargement…</p>}><TextesLegaux sujet={id} /></Suspense>}
      </div>
    </div>
  );
}
