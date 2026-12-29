"use client";
import { useState } from "react";

/** Aide-mémoire à cocher. Rien n'est enregistré ni envoyé. */
export function ListeACocher({ items, fini }: { items: string[]; fini: string }) {
  const [faits, setFaits] = useState<string[]>([]);
  const n = faits.length;
  return (
    <div className="rounded-3xl bg-[#EEF3FF] p-5 sm:p-8">
      <p aria-live="polite" className="font-extrabold">{n === items.length ? fini : `${n} sur ${items.length} vérifiés`}</p>
      <div aria-hidden="true" className="mt-3 h-3 overflow-hidden rounded-full bg-white">
        <div className="h-full origin-left rounded-full bg-[#FF6200] transition-transform duration-300 motion-reduce:transition-none" style={{ transform: `scaleX(${n / items.length})` }} />
      </div>
      <ul className="mt-5 grid gap-3 md:grid-cols-2">
        {items.map((t) => {
          const ok = faits.includes(t);
          return (
            <li key={t}>
              <label className={`flex h-full cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 text-base font-semibold transition-colors ${ok ? "border-[#06245A] bg-[#06245A] text-white" : "border-transparent bg-white hover:border-[#06245A]"}`}>
                <input type="checkbox" checked={ok} onChange={() => setFaits(ok ? faits.filter((x) => x !== t) : [...faits, t])} className="mt-0.5 h-5 w-5 shrink-0 accent-[#FF6200]" />{t}
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
