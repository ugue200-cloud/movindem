import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "../lib/seo-data";

export function EnTete() {
  return (
    <header className="z-50 border-b border-slate-200 bg-white lg:sticky lg:top-0">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-5 gap-y-1 px-4 py-3">
        <Link href="/"><img src="/web/logo.webp" alt="MOVINDEM, déménagement et transport" className="h-11 w-auto object-contain" /></Link>
        <div className="flex items-center gap-2 lg:order-last">
          <a href="https://pro.movindem.fr" className="whitespace-nowrap rounded-full bg-[#FF5500] px-3.5 py-2.5 text-sm font-extrabold text-[#0A1F4D] transition hover:bg-[#FF7A33] sm:px-5">Movindem Pro</a>
          <a href={PHONE_HREF} className="whitespace-nowrap rounded-full bg-[#0A1F4D] px-3.5 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#0038A8] sm:px-5">{PHONE_DISPLAY}</a>
        </div>
        <nav aria-label="Navigation principale" className="flex w-full flex-wrap gap-x-5 text-sm font-semibold text-slate-800 lg:w-auto">
          <a href="https://pro.movindem.fr/devenir-partenaire" className="py-2 hover:text-[#0038A8]">Espace Déménageurs</a>
          <Link href="/services/transfert-administratif" className="py-2 hover:text-[#0038A8]">Bureaux</Link>
          <Link href="/pianos" className="py-2 hover:text-[#0038A8]">Pianos</Link>
          <Link href="/calculateur-volume" className="py-2 hover:text-[#0038A8]">Calculer mon volume</Link>
        </nav>
      </div>
    </header>
  );
}
