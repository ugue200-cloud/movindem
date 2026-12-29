const cle = (d: Date) => `${d.getMonth() + 1}-${d.getDate()}`;
/** Jours fériés en France métropolitaine. */
function feries(an: number) {
  const g = an % 19, s = Math.floor(an / 100), h = (s - Math.floor(s / 4) - Math.floor((8 * s + 13) / 25) + 19 * g + 15) % 30;
  const i = h - Math.floor(h / 28) * (1 - Math.floor(29 / (h + 1)) * Math.floor((21 - g) / 11));
  const p = i - ((an + Math.floor(an / 4) + i + 2 - s + Math.floor(s / 4)) % 7);
  const mois = 3 + Math.floor((p + 40) / 44), jour = p + 28 - 31 * Math.floor(mois / 4);
  return ["1-1", "5-1", "5-8", "7-14", "8-15", "11-1", "11-11", "12-25", ...[1, 39, 50].map((n) => cle(new Date(an, mois - 1, jour + n)))];
}
/** Recule de n jours calendaires, ou ouvrés : du lundi au vendredi, sans les fériés. */
export function reculer(d: Date, jours: number, ouvres?: boolean) {
  if (!ouvres) return new Date(d.getFullYear(), d.getMonth(), d.getDate() - jours);
  const r = new Date(d);
  for (let n = jours; n > 0;) {
    r.setDate(r.getDate() - 1);
    if (r.getDay() % 6 && !feries(r.getFullYear()).includes(cle(r))) n--;
  }
  return r;
}
