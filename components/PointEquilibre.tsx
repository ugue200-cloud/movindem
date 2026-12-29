"use client";
import Link from "next/link";
import { useState } from "react";

const LIGNES = [["loyer", "Loyer et charges"], ["transport", "Transports"], ["autres", "Autres dépenses"], ["revenus", "Revenus du foyer"]] as const;
const euros = (n: number) => `${Math.round(n).toLocaleString("fr-FR")} €`;
const VILLE = [[70, 90], [104, 140], [146, 70], [184, 118], [222, 86]], BOURG = [[600, 44], [640, 34], [684, 52], [724, 38]];

/** Le visiteur entre ses propres chiffres : la courbe s'allume au mois où le déménagement est remboursé. Rien n'est enregistré ni envoyé. */
export function PointEquilibre() {
  const [s, setS] = useState<Record<string, string>>({});
  const n = (k: string) => Math.max(0, Number((s[k] ?? "").replace(",", ".")) || 0);
  const pret = n("loyer0") > 0 && n("loyer1") > 0 && n("cout") > 0;
  const gain = n("loyer0") + n("transport0") + n("autres0") - n("loyer1") - n("transport1") - n("autres1") + n("revenus1") - n("revenus0");
  const mois = pret && gain > 0 ? Math.ceil(n("cout") / gain) : null;
  const montre = mois !== null && mois <= 120;
  const fin = montre ? Math.max(12, Math.ceil((mois * 1.4) / 12) * 12) : 12;
  const x = (m: number) => 40 + (m / fin) * 720, X = montre ? x(mois) : 40;
  const haut = 176 - Math.min(110, montre ? (110 * (gain * fin - n("cout"))) / n("cout") : 0);
  const champ = "mt-1 w-full min-w-0 rounded-xl bg-white px-3 py-2 text-right text-lg font-extrabold tabular-nums text-[#06245A]";
  const saisir = (k: string, nom: string) => <input type="text" inputMode="decimal" aria-label={nom} value={s[k] ?? ""} onChange={(e) => setS({ ...s, [k]: e.target.value.replace(/[^\d,.]/g, "").slice(0, 7) })} className={champ} />;
  return (
    <div className="neon mx-auto max-w-6xl rounded-[2rem]">
      <div className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[2rem] bg-[#0A0E1A] text-white lg:grid-cols-[27rem_minmax(0,1fr)]">
        <div className="p-5 sm:p-6">
          <h2 className="text-2xl font-extrabold tracking-tight">En combien de mois est-ce remboursé ?</h2>
          <div className="mt-3 grid grid-cols-[1.25fr_1fr_1fr] items-center gap-x-3 gap-y-1.5">
            <span className="text-sm">En euros, par mois</span><span className="text-right text-base font-extrabold">Aujourd&apos;hui</span><span className="text-right text-base font-extrabold text-[#FFB27A]">Après</span>
            {LIGNES.map(([k, nom]) => <div key={k} className="contents"><span className="text-base font-semibold leading-tight">{nom}</span>{saisir(`${k}0`, `${nom}, aujourd'hui`)}{saisir(`${k}1`, `${nom}, après`)}</div>)}
          </div>
          <label className="mt-4 grid grid-cols-[2.25fr_1fr] items-center gap-3 border-t border-white/20 pt-3 text-base font-semibold leading-tight"><span>Coût total du départ : devis, double loyer, frais</span><span>{saisir("cout", "Coût total du départ")}</span></label>
          <p className="mt-3 text-sm">Vos chiffres restent sur votre écran. Une case vide compte pour zéro.</p>
        </div>
        <div className="flex flex-col bg-[radial-gradient(circle_at_80%_10%,#5A2408_0%,#141B2E_55%)]">
          <svg viewBox="0 0 800 330" aria-hidden="true" className="scene block w-full flex-1">
            <defs>
              <linearGradient id="equilibre" x1="0" x2="1"><stop stopColor="#7FB2FF" /><stop offset="1" stopColor="#FF6200" /></linearGradient>
              <filter id="halo-equilibre" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="10" /></filter>
            </defs>
            {VILLE.map(([a, h]) => <g key={a}><rect x={a} y={300 - h} width="32" height={h} fill="#0A0E1A" stroke="#4D8BFF" strokeWidth="1.5" />{Array.from({ length: Math.floor(h / 24) }, (_, r) => <rect key={r} x={a + 8} y={308 - h + r * 24} width="16" height="8" fill={(r + a) % 3 ? "#2B3A5E" : "#FFC98F"} />)}</g>)}
            {BOURG.map(([a, h]) => <g key={a}><path d={`M${a - 5} ${300 - h}l21 -20l21 20Z`} fill="#FF6200" /><rect x={a} y={300 - h} width="32" height={h} fill="#F4E4D3" /><rect x={a + 10} y={312 - h} width="12" height="12" fill={montre ? "#FFB347" : "#2B3A5E"} className="transition-colors duration-700" /></g>)}
            <path d="M0 302H800" stroke="#8C9CBC" strokeWidth="4" />
            <path d="M40 176H760" stroke="#CFE4FF" strokeWidth="2" strokeDasharray="5 7" /><text x="760" y="166" textAnchor="end" fontSize="20" fontWeight="700" fill="#CFE4FF">Remboursé</text>
            {montre && <g key={`${mois}-${fin}`}>
              <path d={`M40 286L${X} 176L760 ${haut}`} fill="none" stroke="#FF6200" strokeWidth="14" opacity=".45" filter="url(#halo-equilibre)" className="fondu" />
              <path d={`M40 286L${X} 176L760 ${haut}`} fill="none" stroke="url(#equilibre)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" className="trace" />
              <g className="tombe"><circle cx={X} cy="176" r="22" fill="#FF6200" filter="url(#halo-equilibre)" /><circle cx={X} cy="176" r="10" fill="#fff" stroke="#FF6200" strokeWidth="5" /><text x={Math.min(700, Math.max(90, X))} y="138" textAnchor="middle" fontSize="30" fontWeight="800" fill="#fff" stroke="#0A0E1A" strokeWidth="6" paintOrder="stroke">{mois} mois</text></g>
            </g>}
            {[0, 1, 2, 3, 4].map((i) => <text key={i} x={x((fin * i) / 4)} y="325" textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"} fontSize="19" fontWeight="600" fill="#CFE4FF">{i ? `${(fin * i) / 4} mois` : "Départ"}</text>)}
          </svg>
          <div aria-live="polite" className="min-h-36 bg-[#0A0E1A] p-5 sm:px-6">
            {!pret ? <><p className="text-2xl font-extrabold tracking-tight">Trois chiffres suffisent pour commencer</p><p className="mt-1.5 text-base leading-snug">Vos deux loyers et le coût du départ. Pas encore de devis ? <Link href="/conseils/prix-demenagement" className="font-bold underline underline-offset-4">Voir les prix moyens</Link></p></>
              : gain <= 0 ? <><p className="text-2xl font-extrabold tracking-tight text-[#FFB27A]">Ces chiffres ne font pas d&apos;économie</p><p className="mt-1.5 text-base leading-snug">{gain < 0 ? `Vous auriez ${euros(-gain)} de moins chaque mois.` : "Votre budget resterait le même."} Le départ peut quand même valoir la peine, mais pour d&apos;autres raisons que l&apos;argent.</p></>
              : <><p className="text-3xl font-extrabold tracking-tight text-[#FFB27A]">{montre ? `Remboursé en ${mois} mois` : "Remboursé en plus de dix ans"}</p><p className="mt-1.5 text-base leading-snug">Vous gagnez {euros(gain)} par mois, soit {euros(gain * 12)} par an une fois le départ remboursé. C&apos;est un calcul simple, sans impôts ni hausse des prix.</p></>}
          </div>
        </div>
      </div>
    </div>
  );
}
