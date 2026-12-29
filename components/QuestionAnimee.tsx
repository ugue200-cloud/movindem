/** Question qui s'ouvre avec une animation ; une seule ouverte à la fois. */
export function QuestionAnimee({ q, r }: { q: string; r: string }) {
  return (
    <details name="questions" className="question group rounded-[1.75rem] bg-white px-6 transition-colors open:bg-[#06183F] open:text-white">
      <summary className="flex cursor-pointer items-center justify-between gap-5 py-5 text-xl font-extrabold">{q}<span aria-hidden="true" className="relative h-10 w-10 shrink-0 rounded-full bg-[#FF6200] transition-transform duration-300 before:absolute before:left-3 before:top-[18px] before:h-1 before:w-4 before:rounded before:bg-[#06245A] after:absolute after:left-[18px] after:top-3 after:h-4 after:w-1 after:rounded after:bg-[#06245A] group-open:rotate-45 motion-reduce:transition-none" /></summary>
      <p className="pb-6 text-lg leading-relaxed">{r}</p>
    </details>
  );
}
