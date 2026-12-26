const SERVICES = ["https://formspree.io/f/mgayppqa", "https://formsubmit.co/ajax/8d83a6975839e9a010e0f96fa20aa1fd"];

async function envoyer(url: string, donnees: Record<string, unknown>) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(donnees),
    keepalive: true,
    signal: AbortSignal.timeout(20000),
  });
  const r = await res.json().catch(() => null);
  if (!res.ok || !(r?.ok === true || String(r?.success) === "true")) throw new Error("Envoi refusé");
}

/**
 * Envoie la demande par les deux services à la fois : si l'un tombe en panne, l'autre la transmet.
 * Échoue seulement si les deux refusent. Après un premier succès, laisse 4 secondes à l'autre pour finir.
 */
export async function envoyerDemande(sujet: string, formulaire: HTMLFormElement) {
  const donnees = { ...Object.fromEntries(new FormData(formulaire).entries()), _subject: sujet, _template: "table" };
  const envois = SERVICES.map((url) => envoyer(url, donnees));
  const tous = Promise.allSettled(envois);
  await Promise.any(envois);
  await Promise.race([tous, new Promise((fin) => setTimeout(fin, 4000))]);
}
