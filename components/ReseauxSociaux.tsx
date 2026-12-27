import { RESEAUX } from "../lib/reseaux";

/** De simples liens : rien n'est chargé depuis ces réseaux et aucun visiteur n'est suivi. */
export function ReseauxSociaux() {
  return (
    <ul className="flex gap-3" aria-label="MOVINDEM sur les réseaux sociaux">
      {RESEAUX.map((r) => (
        <li key={r.nom}>
          <a href={r.url} target="_blank" rel="noopener" aria-label={`MOVINDEM sur ${r.nom} (nouvel onglet)`} title={r.nom} className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0A1F4D] transition hover:bg-[#FF5500]">
            <svg viewBox={r.vue} fill="currentColor" aria-hidden="true" className="h-5 w-5"><path d={r.trace} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
