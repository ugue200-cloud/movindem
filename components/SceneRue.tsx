export type Decor = "dense" | "vert";

const IMMEUBLES: Record<Decor, [number, number, number][]> = {
  dense: [[0, 120, 210], [124, 150, 250], [430, 130, 230], [564, 160, 270], [728, 172, 215]],
  vert: [[0, 150, 120], [170, 110, 90], [440, 150, 130], [610, 120, 100], [750, 150, 140]],
};
const ARBRES: Record<Decor, number[]> = { dense: [548], vert: [158, 286, 424, 596, 736] };

/** Rue dessinée. Étape 0 : la demande part ; 1 : les panneaux sortent ; 2 : le camion se gare et l'échelle monte. */
export function SceneRue({ etape, decor }: { etape: number; decor: Decor }) {
  const ici = etape >= 2, panneaux = etape >= 1;
  const S = 340, H = decor === "dense" ? 236 : 226, sol = 360, haut = sol - H;
  const fenetre = haut + 52;
  return (
    <svg viewBox="0 0 900 440" aria-hidden="true" preserveAspectRatio="xMidYMax slice" className="scene block h-72 w-full sm:h-[26rem]">
      <defs>
        <linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#06183F" /><stop offset=".6" stopColor="#0038A8" /><stop offset="1" stopColor="#FF8A3D" /></linearGradient>
        <linearGradient id="phare" x1="0" x2="1"><stop offset="0" stopColor="#FFE3A8" stopOpacity=".85" /><stop offset="1" stopColor="#FFE3A8" stopOpacity="0" /></linearGradient>
        <filter id="halo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
      </defs>
      <rect width="900" height="440" fill="url(#ciel)" />
      <circle cx="770" cy="70" r="28" fill="#FFE3CF" />
      {IMMEUBLES[decor].map(([x, l, h], k) => (
        <g key={x}>
          <rect x={x} y={sol - h} width={l} height={h} fill={k % 2 ? "#0B2B66" : "#0A2356"} />
          {decor === "vert" && <path d={`M${x - 10} ${sol - h}L${x + l / 2} ${sol - h - 52}L${x + l + 10} ${sol - h}Z`} fill="#071B45" />}
          {Array.from({ length: Math.floor((h - 30) / 44) }, (_, r) => Array.from({ length: Math.floor((l - 20) / 34) }, (_, c) => (
            <rect key={`${r}-${c}`} x={x + 16 + c * 34} y={sol - h + 20 + r * 44} width="18" height="26" rx="2" fill={(r * 5 + c * 3 + k) % 4 ? "#1B4791" : "#FFC98F"} />
          )))}
        </g>
      ))}
      {/* Votre immeuble */}
      <rect x={S - 60} y={haut} width="140" height={H} fill="#F4E4D3" />
      <rect x={S - 68} y={haut - 12} width="156" height="14" fill="#FF6200" />
      {Array.from({ length: Math.floor((H - 60) / 50) }, (_, r) => [0, 1, 2].map((c) => (
        <rect key={`${r}-${c}`} x={S - 46 + c * 42} y={haut + 22 + r * 50} width="26" height="36" rx="2" fill={r === 0 && c === 2 ? "#FFB347" : "#0B2B66"} />
      )))}
      <rect x={S - 6} y={sol - 48} width="32" height="48" rx="3" fill="#0038A8" />
      {ARBRES[decor].map((x) => <g key={x}><rect x={x - 3} y={sol - 46} width="6" height="46" fill="#3A2A22" /><circle cx={x} cy={sol - 62} r="28" fill="#15706A" /><circle cx={x + 14} cy={sol - 48} r="18" fill="#1C8A7E" /></g>)}
      {/* Rue */}
      <rect y={sol} width="900" height="14" fill="#8C9CBC" /><rect y={sol + 14} width="900" height="70" fill="#101A33" />
      <path d={`M0 ${sol + 74}H900`} stroke="#fff" strokeWidth="3" strokeDasharray="34 26" opacity=".5" />
      {/* La demande */}
      <g data-anime style={{ opacity: etape === 0 ? 1 : 0, transform: etape === 0 ? "none" : "translate(330px,-60px) scale(.4)" }}>
        <rect x={S + 90} y={haut + 4} width="96" height="64" rx="8" fill="#FF6200" filter="url(#halo)" />
        <rect x={S + 90} y={haut + 4} width="96" height="64" rx="8" fill="#fff" /><path d={`M${S + 94} ${haut + 10}l44 32l44 -32`} fill="none" stroke="#FF6200" strokeWidth="6" strokeLinejoin="round" />
      </g>
      {/* La place réservée et ses panneaux */}
      <g data-anime style={{ opacity: panneaux ? 1 : 0 }}>
        <rect x="386" y={sol + 20} width="300" height="38" rx="5" fill="#FF6200" opacity=".5" filter="url(#halo)" />
        <rect x="386" y={sol + 20} width="300" height="38" rx="5" fill="none" stroke="#FFB27A" strokeWidth="4" strokeDasharray="18 10" />
      </g>
      {[378, 694].map((x) => (
        <g key={x} data-anime style={{ opacity: panneaux ? 1 : 0, transform: panneaux ? "none" : "translateY(90px)" }}>
          <rect x={x - 3} y={sol - 74} width="6" height="84" fill="#DCE7FF" /><circle cx={x} cy={sol - 82} r="22" fill="#0038A8" stroke="#E5251B" strokeWidth="7" /><path d={`M${x - 14} ${sol - 96}l28 28M${x + 14} ${sol - 96}l-28 28`} stroke="#E5251B" strokeWidth="6" />
        </g>
      ))}
      {/* L'échelle, puis le carton qui descend */}
      <g data-anime style={{ opacity: ici ? 1 : 0, transform: ici ? "none" : "scale(.1)", transformOrigin: "100% 100%", transitionDelay: ici ? "1s" : "0s" }}>
        <path d={`M452 ${sol + 4}L${S + 52} ${fenetre}`} stroke="#DCE7FF" strokeWidth="13" /><path d={`M452 ${sol + 4}L${S + 52} ${fenetre}`} stroke="#0B2B66" strokeWidth="7" strokeDasharray="4 8" />
      </g>
      <g data-anime style={{ opacity: ici ? 1 : 0, transform: ici ? `translate(${(452 - S - 52) * 0.62}px, ${(sol + 4 - fenetre) * 0.62}px)` : "none", transitionDelay: ici ? "2.1s" : "0s" }}>
        <rect x={S + 40} y={fenetre - 32} width="38" height="30" rx="3" fill="#C98B52" /><path d={`M${S + 40} ${fenetre - 20}h38`} stroke="#FF6200" strokeWidth="5" />
      </g>
      {/* Le camion */}
      <g data-anime style={{ transform: ici ? "none" : "translateX(-940px)" }}>
        <path d={`M676 ${sol + 18}l150 -14v56l-150 -20z`} fill="url(#phare)" />
        <rect x="404" y={sol - 74} width="190" height="108" rx="8" fill="#fff" /><path d={`M600 ${sol - 50}h48l30 36v48h-78z`} fill="#FF6200" /><path d={`M612 ${sol - 40}h32l20 26h-52z`} fill="#CFE0FF" />
        <text x="499" y={sol - 18} textAnchor="middle" fontSize="28" fontWeight="800" fill="#06245A">MOVIN<tspan fill="#FF6200">DEM</tspan></text><rect x="432" y={sol - 6} width="134" height="5" rx="2" fill="#FF6200" />
        {[446, 556, 646].map((x) => <g key={x}><circle cx={x} cy={sol + 36} r="19" fill="#050B1C" /><circle cx={x} cy={sol + 36} r="8" fill="#DCE7FF" /></g>)}
      </g>
    </svg>
  );
}
