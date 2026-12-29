"use client";
import { useState } from "react";

type Cas = "locataire" | "voiture" | "ecole" | "sejour";
const CAS: [Cas, string][] = [["locataire", "Je suis locataire"], ["voiture", "J'ai une voiture"], ["ecole", "Enfant à l'école"], ["sejour", "Titre de séjour"]];
type Demarche = { id: string; nom: string; court: string; cas?: Cas; jours?: number; mois?: number; repere: string };
const DEMARCHES: Demarche[] = [
  { id: "ligne", nom: "Impôts, Caf, santé, énergie", court: "Service public", repere: "En une fois" },
  { id: "poste", nom: "Suivi du courrier", court: "La Poste", repere: "Avant de partir" },
  { id: "ecole", nom: "Inscription à l'école", court: "École", cas: "ecole", jours: 8, repere: "8 jours" },
  { id: "assurance", nom: "Assurance de l'ancien logement", court: "Assurance", cas: "locataire", jours: 15, repere: "15 jours" },
  { id: "voiture", nom: "Carte grise", court: "Carte grise", cas: "voiture", mois: 1, repere: "1 mois" },
  { id: "sejour", nom: "Titre de séjour", court: "Séjour", cas: "sejour", mois: 3, repere: "3 mois" },
  { id: "vote", nom: "Listes électorales", court: "Mairie", repere: "Avant de voter" },
  { id: "banque", nom: "Banque, mutuelle, employeur", court: "Banque", repere: "Dès que possible" },
];
const plus = (d: Date, x: Demarche) => {
  if (x.jours) return new Date(d.getFullYear(), d.getMonth(), d.getDate() + x.jours);
  const fin = new Date(d.getFullYear(), d.getMonth() + x.mois! + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + x.mois!, Math.min(d.getDate(), fin));
};

/** La nouvelle maison au centre : chaque organisme prévenu s'allume. Rien n'est enregistré ni envoyé. */
export function Constellation() {
  const [cas, setCas] = useState<Cas[]>(["locataire", "voiture"]);
  const [faits, setFaits] = useState<string[]>([]);
  const [date, setDate] = useState("");
  const [an, mo, jo] = date.split("-").map(Number);
  const jour = an >= 2000 && mo && jo ? new Date(an, mo - 1, jo) : null;
  const liste = DEMARCHES.filter((d) => !d.cas || cas.includes(d.cas));
  const n = liste.filter((d) => faits.includes(d.id)).length, tout = n === liste.length;
  const bascule = <T,>(l: T[], x: T) => (l.includes(x) ? l.filter((y) => y !== x) : [...l, x]);
  return (
    <div className="neon mx-auto max-w-6xl rounded-[2rem]">
      <div className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[2rem] bg-[#06183F] text-white lg:grid-cols-[minmax(0,1fr)_31rem]">
        <div className="flex flex-col bg-[radial-gradient(circle_at_50%_55%,#0038A8_0%,#06183F_68%)] p-5 sm:p-6">
          <h2 className="text-2xl font-extrabold tracking-tight">Allumez votre nouvelle adresse</h2>
          <svg viewBox="0 0 480 372" aria-hidden="true" className="scene mx-auto block w-full max-w-[34rem] flex-1">
            <defs><filter id="halo-adresse" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9" /></filter></defs>
            {[96, 146].map((r) => <ellipse key={r} cx="240" cy="186" rx={r * 1.26} ry={r} fill="none" stroke="#2F6BEA" strokeWidth="1.2" strokeDasharray="3 7" />)}
            {liste.map((d, i) => {
              const a = (i / liste.length) * 2 * Math.PI - Math.PI / 2, x = 240 + Math.cos(a) * 184, y = 186 + Math.sin(a) * 146, ok = faits.includes(d.id);
              return (
                <g key={d.id}>
                  <path d={`M240 186L${x} ${y}`} stroke="#2F6BEA" strokeWidth="1.5" opacity=".7" />
                  <path d={`M240 186L${x} ${y}`} stroke="#FF8A3D" strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={ok ? 0 : 1} opacity={ok ? 1 : 0} className="transition-all duration-700 motion-reduce:transition-none" />
                  {ok && <circle cx={x} cy={y} r="28" fill="#FF6200" filter="url(#halo-adresse)" />}
                  <circle cx={x} cy={y} r="17" fill={ok ? "#FF8A3D" : "#0E2A5E"} stroke={ok ? "#FFE3CF" : "#7FB2FF"} strokeWidth="2.5" />
                  {ok ? <path d={`M${x - 7} ${y}l5 6l10 -12`} fill="none" stroke="#06183F" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /> : <circle cx={x} cy={y} r="4" fill="#7FB2FF" />}
                  <text x={x} y={y + (y < 60 ? -23 : 35)} textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff" stroke="#06183F" strokeWidth="4" paintOrder="stroke">{d.court}</text>
                </g>
              );
            })}
            <circle cx="240" cy="186" r={34 + n * 4} fill="#FF6200" opacity={0.25 + (n / liste.length) * 0.65} filter="url(#halo-adresse)" className="transition-all duration-700 motion-reduce:transition-none" />
            <path d="M200 184L240 148L280 184V226H200Z" fill="#fff" /><path d="M192 190L240 146L288 190" fill="none" stroke="#FF6200" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="231" y="200" width="18" height="26" rx="2" fill="#0038A8" />{[208, 256].map((x) => <rect key={x} x={x} y="194" width="16" height="16" rx="2" fill={n ? "#FFB347" : "#0B2B66"} />)}
          </svg>
          <p aria-live="polite" className="text-center text-lg font-extrabold">{tout ? "Tout le monde a votre nouvelle adresse." : `${n} sur ${liste.length} prévenus`}</p>
        </div>
        <div className="bg-[#0B2350] p-5 sm:p-6">
          <label className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-base font-bold">Jour du déménagement<input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-xl bg-white px-4 py-2 text-base font-bold text-[#06245A]" /></label>
          <div className="mt-3 flex flex-wrap gap-2">{CAS.map(([id, nom]) => <button key={id} type="button" aria-pressed={cas.includes(id)} onClick={() => setCas(bascule(cas, id))} className={`rounded-full px-3.5 py-2.5 text-sm font-bold transition-colors ${cas.includes(id) ? "bg-white text-[#06245A]" : "bg-[#1B4791] text-white hover:bg-[#0038A8]"}`}>{nom}</button>)}</div>
          <ul className="mt-4 grid gap-2">
            {liste.map((d) => {
              const ok = faits.includes(d.id);
              return (
                <li key={d.id}>
                  <label className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl px-4 py-2 transition-colors duration-300 has-focus-visible:outline-3 has-focus-visible:outline-white ${ok ? "bg-[#FF8A3D] text-[#06183F]" : "bg-[#0E2A5E] hover:bg-[#0038A8]"}`}>
                    <input type="checkbox" checked={ok} onChange={() => setFaits(bascule(faits, d.id))} className="h-5 w-5 shrink-0 accent-[#06183F]" />
                    <span className="flex-1 text-base font-bold leading-tight">{d.nom}</span>
                    <span className="max-w-32 text-right text-sm font-extrabold leading-tight">{jour && (d.jours || d.mois) ? `jusqu'au ${plus(jour, d).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}` : d.repere}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
