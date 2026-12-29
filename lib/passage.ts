/** Un meuble passe-t-il du couloir à la pièce ? Tout est en centimètres. Calcul prudent : virage à angle droit, au bout du couloir. */
export type Mesures = { longueur: number; profondeur: number; hauteur: number; porteL: number; porteH: number; couloir: number; fenetreL: number; fenetreH: number };
export type Pose = { nom: string; v: number; l: number; w: number };
export type Verdict = { etat: "passe" | "juste" | "fenetre" | "bloque"; pose: Pose; /** Angle, en degrés, où le meuble se bloque. */ bloqueA: number | null };

const PLAFOND = 250;
const rad = (deg: number) => (deg * Math.PI) / 180;
/** Place qui reste entre le meuble et l'angle du mur, pour un angle donné. Négatif : il touche. */
const jeu = (p: Pose, m: Mesures, deg: number) => {
  const s = Math.sin(rad(deg)), c = Math.cos(rad(deg));
  return m.porteL * s + m.couloir * c - p.l * s * c - p.w;
};
const ANGLES = Array.from({ length: 181 }, (_, i) => i / 2);

export function verdict(m: Mesures): Verdict {
  const { longueur: L, profondeur: P, hauteur: H } = m;
  const poses: Pose[] = [
    { nom: "posé normalement", v: H, l: Math.max(L, P), w: Math.min(L, P) },
    { nom: "basculé sur le dossier", v: P, l: Math.max(L, H), w: Math.min(L, H) },
    { nom: "debout, sur un côté", v: L, l: Math.max(P, H), w: Math.min(P, H) },
  ];
  const tient = (p: Pose, marge: number) => p.v + marge <= m.porteH && ANGLES.every((a) => jeu(p, m, a) >= marge) && (p !== poses[2] || Math.hypot(L, Math.min(P, H)) <= PLAFOND);
  const large = poses.find((p) => tient(p, 4));
  if (large) return { etat: "passe", pose: large, bloqueA: null };
  const juste = poses.find((p) => tient(p, 0));
  if (juste) return { etat: "juste", pose: juste, bloqueA: null };
  const pose = poses.find((p) => p.v <= m.porteH) ?? poses[0];
  const [a, b] = [L, P, H].sort((x, y) => x - y);
  const fenetre = a + 10 <= Math.min(m.fenetreL, m.fenetreH) && b + 10 <= Math.max(m.fenetreL, m.fenetreH);
  return { etat: fenetre ? "fenetre" : "bloque", pose, bloqueA: ANGLES.find((x) => jeu(pose, m, x) < 0) ?? 0 };
}
