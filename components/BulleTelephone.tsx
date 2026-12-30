"use client";
import { useRef } from "react";
import Link from "next/link";
import { EMAIL } from "../lib/editeur";

/** Message ouvert par l'icône de téléphone tant que la ligne n'existe pas. */
export function BulleTelephone() {
  const bulle = useRef<HTMLDivElement>(null);
  return (
    <div ref={bulle} id="telephone" popover="auto" role="dialog" aria-label="Téléphone" data-nosnippet className="m-auto w-[min(24rem,calc(100vw-2rem))] rounded-3xl bg-white p-6 text-center text-slate-900 shadow-2xl backdrop:bg-[#0A1F4D]/50">
      <p className="text-xl font-extrabold text-[#0A1F4D]">Notre ligne ouvre bientôt</p>
      <p className="mt-2 text-base text-slate-700">En attendant, demandez votre devis gratuit en ligne ou écrivez-nous.</p>
      <Link href="/#devis" onClick={() => bulle.current?.hidePopover()} className="mt-5 block rounded-xl bg-[#FF5500] px-5 py-3.5 text-lg font-extrabold text-[#0A1F4D] transition hover:bg-[#FF7A33]">Demander mon devis</Link>
      <a href={`mailto:${EMAIL}`} className="mt-2 block break-words py-2.5 text-sm font-semibold text-[#0038A8] underline underline-offset-2">{EMAIL}</a>
      <button type="button" popoverTarget="telephone" popoverTargetAction="hide" className="min-h-11 px-4 text-sm font-semibold text-slate-600 hover:text-slate-900">Fermer</button>
    </div>
  );
}
