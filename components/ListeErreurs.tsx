"use client";
import Link from "next/link";
import { useState } from "react";

/** Les erreurs, à cocher une par une, avec un score lumineux. Rien n'est enregistré ni envoyé. */
export function ListeErreurs({ erreurs }: { erreurs: { t: string; d: string; href?: string; l?: string }[] }) {
  const [faits, setFaits] = useState<number[]>([]);
  const n = faits.length, total = erreurs.length;
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-6 px-4 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
      <div className="sticky top-3 z-10 self-start rounded-[2rem] bg-[#06183F] p-3 text-white lg:top-28 lg:bg-transparent lg:p-0">
        <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-7">
          <svg viewBox="0 0 120 120" aria-hidden="true" className="m-3 h-16 w-16 shrink-0 overflow-visible lg:m-6 lg:h-52 lg:w-52">
            <defs><linearGradient id="score" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFB27A" /><stop offset="1" stopColor="#FF6200" /></linearGradient></defs>
            <g className="radar" style={{ transform: `rotate(${n * 36}deg)`, transformOrigin: "60px 60px" }}><circle cx="60" cy="60" r="63" fill="none" stroke="#7FB2FF" strokeWidth="4" pathLength="60" strokeDasharray=".35 .65" /><path d="M60 -7l6 -9h-12z" fill="#FF8A3D" /></g>
            <circle cx="60" cy="60" r="38" fill="none" stroke="#2F6BEA" strokeWidth="1" strokeDasharray="3 4" />
            <circle cx="60" cy="60" r="50" fill="none" stroke="#1B4791" strokeWidth="9" />
            {["blur(7px)", "none"].map((f) => <circle key={f} cx="60" cy="60" r="50" fill="none" stroke="url(#score)" strokeWidth="9" strokeLinecap="round" pathLength={total} strokeDasharray={`${n} ${total}`} opacity={n ? 1 : 0} transform="rotate(-90 60 60)" style={{ filter: f }} className="transition-all duration-700 motion-reduce:transition-none" />)}
            <text x="60" y="77" textAnchor="middle" fontSize="48" fontWeight="800" fill="#fff">{n}</text>
          </svg>
          <p aria-live="polite" className="text-lg font-extrabold leading-tight lg:text-2xl">{n === total ? "Tout est prévu. Vous pouvez partir tranquille." : n ? `${n} ${n > 1 ? "erreurs évitées" : "erreur évitée"} sur ${total}` : "Votre score commence ici"}</p>
        </div>
      </div>
      <ol className="grid gap-5">
        {erreurs.map((e, i) => {
          const ok = faits.includes(i);
          return (
            <li key={e.t} onPointerMove={(p) => { const b = p.currentTarget.getBoundingClientRect(); p.currentTarget.style.setProperty("--x", `${p.clientX - b.left}px`); p.currentTarget.style.setProperty("--y", `${p.clientY - b.top}px`); }}
              className={`lueur monte rounded-[2rem] p-6 text-white ring-2 transition-shadow duration-500 sm:p-8 ${ok ? "shadow-[0_0_45px_-5px_#FF6200] ring-[#FF8A3D]" : "ring-[#1B4791]"}`}>
              <div className="grid gap-x-7 gap-y-4 sm:grid-cols-[7rem_1fr]">
                <span aria-hidden="true" className="text-8xl font-extrabold leading-[0.8] tracking-tighter text-[#FF8A3D]">{i + 1}</span>
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{e.t}</h2>
                  <p className="mt-3 text-lg leading-relaxed">{e.d}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <button type="button" aria-pressed={ok} onClick={() => setFaits(ok ? faits.filter((x) => x !== i) : [...faits, i])} className={`rounded-full px-5 py-3 text-base font-extrabold transition-colors ${ok ? "bg-[#FF8A3D] text-[#06183F]" : "bg-white text-[#06245A] hover:bg-[#FFE3CF]"}`}>{ok ? "C'est prévu ✓" : "J'y ai pensé"}</button>
                    {e.href && <Link href={e.href} className="py-2 text-base font-bold underline underline-offset-4">{e.l}</Link>}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
