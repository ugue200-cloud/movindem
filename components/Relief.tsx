"use client";

/** Donne du relief : le contenu s'incline doucement vers la souris. Sans effet au doigt. */
export function Relief({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={className}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const r = e.currentTarget.getBoundingClientRect(), s = e.currentTarget.style;
        s.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
        s.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`);
      }}
      onPointerLeave={(e) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); }}>
      <div className="relief">{children}</div>
    </div>
  );
}
