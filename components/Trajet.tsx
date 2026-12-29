/** Étapes le long d'une route. Le camion avance quand la section défile, si le navigateur le permet ; sinon il reste au départ. */
export function Trajet({ etapes }: { etapes: string[][] }) {
  return (
    <div className="trajet relative">
      <div aria-hidden="true" className="absolute left-6 top-0 h-full -translate-x-1/2 border-l-4 border-dotted border-[#FF6200] md:left-0 md:top-[5.5rem] md:h-0 md:w-full md:translate-x-0 md:border-l-0 md:border-t-4" />
      <div aria-hidden="true" className="relative hidden h-20 overflow-x-clip md:block">
        <div className="camion absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 120 64" className="h-16 w-auto">
            <rect x="2" y="6" width="74" height="44" rx="6" fill="#06245A" />
            <path d="M78 18h20l16 17v15H78z" fill="#FF6200" />
            <path d="M84 24h11l10 11H84z" fill="#EEF3FF" />
            <rect x="12" y="25" width="36" height="6" rx="3" fill="#fff" /><rect x="50" y="25" width="16" height="6" rx="3" fill="#FF6200" />
            {[24, 94].map((x) => <g key={x}><circle cx={x} cy="52" r="10" fill="#06245A" /><circle cx={x} cy="52" r="4" fill="#fff" /></g>)}
          </svg>
        </div>
      </div>
      <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
        {etapes.map(([t, d], i) => (
          <li key={t} className="flex gap-5 md:block">
            <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#FF6200] text-xl font-extrabold text-[#06245A] md:-mt-1">{i + 1}</span>
            <div className="md:mt-4"><h3 className="text-2xl font-extrabold">{t}</h3><p className="mt-1 text-base leading-relaxed">{d}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
