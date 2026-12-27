const PRINCIPAL = "https://formsubmit.co/ajax/8d83a6975839e9a010e0f96fa20aa1fd";
const SECOURS = "https://formspree.io/f/mgayppqa";
const DOSSIERS = process.env.NEXT_PUBLIC_DOSSIERS_URL || "https://pro.movindem.fr/api/demandes";

// Un nouvel essai du même formulaire garde la même clé : il ne crée pas un second dossier.
const cles = new WeakMap<HTMLFormElement, string>();

/**
 * Transmet aussi la demande au back-office, qui crée le dossier. L'e-mail reste l'envoi de référence :
 * une panne ici est ignorée et ne retarde rien. « text/plain » évite une requête préalable du navigateur,
 * et « keepalive » laisse l'envoi finir pendant le changement de page.
 */
function creerDossier(type: "demenagement" | "piano", formulaire: HTMLFormElement) {
  try {
    const cle = cles.get(formulaire) ?? crypto.randomUUID();
    cles.set(formulaire, cle);
    const corps = JSON.stringify({ cle, type, reponses: Object.fromEntries(new FormData(formulaire).entries()) });
    fetch(DOSSIERS, { method: "POST", headers: { "Content-Type": "text/plain" }, body: corps, keepalive: true }).catch(() => {});
  } catch {
    // Navigateur trop ancien : l'e-mail suffit.
  }
}

async function envoyer(url: string, donnees: Record<string, unknown>, attente: number) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(donnees),
    keepalive: true,
    signal: AbortSignal.timeout(attente),
  });
  const r = await res.json().catch(() => null);
  if (!res.ok || !(r?.ok === true || String(r?.success) === "true")) throw new Error("Envoi refusé");
}

/**
 * Envoie la demande par FormSubmit. Formspree ne sert que si FormSubmit refuse ou met plus de 6 secondes :
 * l'envoi principal continue alors en parallèle, car il livre souvent la demande avant de répondre.
 */
export async function envoyerDemande(sujet: string, formulaire: HTMLFormElement, dossier?: "demenagement" | "piano") {
  if (dossier) creerDossier(dossier, formulaire);
  const donnees = { ...Object.fromEntries(new FormData(formulaire).entries()), _subject: sujet, _template: "table" };
  const principal = envoyer(PRINCIPAL, donnees, 45000);
  const rapide = await Promise.race([
    principal.then(() => true, () => false),
    new Promise<boolean>((fin) => setTimeout(() => fin(false), 6000)),
  ]);
  if (!rapide) await Promise.any([principal, envoyer(SECOURS, donnees, 12000)]);
}
