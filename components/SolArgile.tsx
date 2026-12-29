"use client";
import { useState } from "react";

/** On glisse du sec au mouillé : le sol rétrécit ou gonfle, et la maison suit. Dessin volontairement exagéré, sans lien avec une adresse. */
export function SolArgile() {
  const [eau, setEau] = useState(50);
  const sec = Math.max(0, (45 - eau) / 45), mouille = Math.max(0, (eau - 55) / 45), stable = !sec && !mouille;
  const droite = 262 + sec * 26 - mouille * 20, pente = (Math.atan2(droite - 262, 330) * 180) / Math.PI;
  const ouvre = sec * 11 + mouille * 6;
  const [titre, texte] = stable ? ["Le sol est stable", "Ni trop sec, ni trop mouillé : la maison ne bouge pas."] : sec ? [sec > 0.6 ? "Très sec : l'argile rétrécit" : "Le sol sèche", "Le sol se tasse sous un côté de la maison. Les murs tirent, et une fissure s'ouvre."] : [mouille > 0.6 ? "Très mouillé : l'argile gonfle" : "La pluie revient", "Le sol remonte et pousse la maison. À force de bouger dans les deux sens, elle s'abîme."];
  const vite = { transition: "transform .35s ease-out, opacity .35s" };
  return (
    <div className="neon mx-auto max-w-5xl rounded-[2rem]">
      <div className="hologramme overflow-hidden rounded-[2rem] bg-[#0B0F1E] text-white">
        <h2 className="px-5 pb-3 pt-4 text-2xl font-extrabold tracking-tight sm:px-7">Pourquoi la maison se fissure</h2>
        <svg viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="block aspect-[6/5] w-full sm:aspect-[5/2]">
          <defs>
            <linearGradient id="ciel-sec" x2="0" y2="1"><stop stopColor="#FF8A3D" /><stop offset="1" stopColor="#FFE0A8" /></linearGradient>
            <linearGradient id="ciel-pluie" x2="0" y2="1"><stop stopColor="#3C5C94" /><stop offset="1" stopColor="#A9C4E6" /></linearGradient>
            <linearGradient id="ciel-doux" x2="0" y2="1"><stop stopColor="#6FC3FF" /><stop offset="1" stopColor="#E4F6FF" /></linearGradient>
          </defs>
          <rect width="1000" height="420" fill="url(#ciel-doux)" /><rect width="1000" height="420" fill="url(#ciel-sec)" style={vite} opacity={sec} /><rect width="1000" height="420" fill="url(#ciel-pluie)" style={vite} opacity={mouille} />
          <circle cx="330" cy="68" r="34" fill="#FFD04D" style={vite} opacity={1 - mouille} />
          <g stroke="#E6F1FF" strokeWidth="3" strokeLinecap="round" style={vite} opacity={mouille}>{Array.from({ length: 34 }, (_, i) => <path key={i} d={`M${(i * 173) % 1000} ${(i * 59) % 230}l-6 22`} />)}</g>
          <path d={`M0 262H335L665 ${droite}H1000V420H0Z`} fill={mouille > 0.3 ? "#8A5A34" : "#C98B52"} className="transition-colors duration-500" /><path d={`M0 262H335L665 ${droite}H1000`} fill="none" stroke={sec > 0.4 ? "#D9B36C" : "#5FB072"} strokeWidth="14" className="transition-colors duration-500" />
          <g stroke="#6E4520" strokeWidth={2 + sec * 6} strokeLinecap="round" fill="none" style={vite} opacity={sec}><path d="M420 300l14 34l-10 30M520 306l-16 36l12 34M600 312l12 30l-14 34M690 306l-10 40l14 24M330 296l-12 38l10 26" /></g>
          <g fill="#3E8FD6" style={vite} opacity={mouille}>{[[360, 330], [450, 372], [540, 338], [620, 376], [690, 336]].map(([x, y]) => <path key={x} d={`M${x} ${y - 16}q14 18 0 26q-14 -8 0 -26Z`} />)}</g>
          <text x="500" y="406" textAnchor="middle" fontSize="22" fontWeight="800" letterSpacing="4" fill="#FFF3E4">ARGILE</text>
          <g transform={`rotate(${pente} 335 262)`}>
            <path d="M318 128L500 34L682 128Z" fill="#E4572E" /><rect x="345" y="124" width="310" height="138" fill="#FFF3E4" />
            <rect x="374" y="156" width="54" height="48" fill="#7FB2FF" stroke="#fff" strokeWidth="5" /><rect x="572" y="156" width="54" height="48" fill="#7FB2FF" stroke="#fff" strokeWidth="5" /><rect x="474" y="180" width="50" height="82" rx="3" fill="#0038A8" />
            {ouvre > 0 && <path d={`M556 126l-${6 + ouvre} 30l${8 + ouvre} 26l-${7 + ouvre} 28l${5 + ouvre} 26l-6 26l${4 + ouvre} -26l-${4 + ouvre / 2} -26l${7 + ouvre} -28l-${7 + ouvre / 2} -26l${6 + ouvre} -30Z`} fill="#2B1A10" stroke="#2B1A10" strokeWidth={1 + ouvre / 5} strokeLinejoin="round" />}
          </g>
        </svg>
        <div className="px-5 pb-6 pt-4 sm:px-7">
          <label className="block"><span className="sr-only">Eau dans le sol</span>
            <input type="range" min={0} max={100} step={5} value={eau} aria-valuetext={titre} onChange={(e) => setEau(Number(e.target.value))} style={{ "--p": `${eau}%` } as React.CSSProperties} className="curseur w-full" />
            <span aria-hidden="true" className="flex justify-between text-lg font-extrabold"><span className="text-[#FFB27A]">Très sec</span><span className="text-[#8CC8FF]">Très mouillé</span></span>
          </label>
          <div aria-live="polite" className="mt-3 min-h-[6.5rem] sm:min-h-[4.5rem]"><p className="text-2xl font-extrabold tracking-tight">{titre}</p><p className="mt-1 text-lg leading-snug">{texte}</p></div>
          <p className="mt-2 text-sm">Glissez le bouton avec le doigt. Le mouvement est exagéré pour qu&apos;on le voie bien.</p>
        </div>
      </div>
    </div>
  );
}
