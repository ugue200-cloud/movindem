/** Petits dessins de la ville posés autour de sa photo. Décor seulement : ce ne sont pas les blasons officiels. */
const PLACES = ["-bottom-[9%] -left-[3.5%] w-[27%]", "-right-[3.5%] top-[24%] w-[16%]", "-bottom-[6%] right-[9%] w-[19%]"];
export function Medaillons({ noms }: { noms?: string[] }) {
  return noms?.slice(0, 3).map((n, i) => <img key={n} src={`/images/emblemes/${n}.svg`} alt="" width={250} height={250} className={`pointer-events-none absolute h-auto drop-shadow-lg ${PLACES[i]}`} />);
}
