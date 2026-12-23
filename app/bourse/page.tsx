"use client";
import React, { useState } from "react";
import Link from "next/link";
export default function BoursePage() {
  const [form, setForm] = useState({ nom: "", prenom: "", entreprise: "", siret: "", adresse: "", telephone: "", email: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setStatus("sending");
    try {
      const res = await fetch("/api", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ _subject: "Nouvelle demande partenaire - Espace Déménageurs", ...form }) });
      setStatus(res.ok ? "sent" : "error");
    } catch { setStatus("error"); }
  };
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <Link href="/" className="text-sm font-semibold text-[#0038A8] hover:underline">← Retour à l&apos;accueil</Link>
        <section className="mt-6 grid gap-8 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
          <div className="flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase text-amber-800">Espace Déménageurs</span>
              <h1 className="text-3xl font-extrabold text-[#0038A8]">Rejoignez la bourse Movinhome &amp; Movindem</h1>
              <p className="text-sm leading-relaxed text-slate-600">Accédez à des déménagements déjà prêts à réaliser sur tout le territoire national — Marseille, Lille, Belfort, Normandie ou ailleurs. Ouvert à tout artisan déménageur en règle.</p>
            </div>
            <img src="/devenir partenaire demenageur.jpg" alt="Devenir partenaire déménageur Movindem" className="h-56 w-full rounded-xl object-cover" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            {status === "sent" ? (
              <div className="space-y-3 py-8 text-center"><p className="text-lg font-bold text-emerald-700">Demande envoyée avec succès</p><p className="text-sm text-slate-600">Votre dossier a bien été transmis. Notre équipe vous rappelle rapidement.</p></div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900">Première demande partenaire</h2>
                <div className="grid grid-cols-2 gap-3">
                  <input required placeholder="Nom *" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} className="rounded-lg border px-3 py-2 text-sm bg-white" />
                  <input required placeholder="Prénom *" value={form.prenom} onChange={(e) => setForm({ ...form, prenom: e.target.value })} className="rounded-lg border px-3 py-2 text-sm bg-white" />
                </div>
                <input required placeholder="Nom de l&apos;entreprise *" value={form.entreprise} onChange={(e) => setForm({ ...form, entreprise: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm bg-white" />
                <input required placeholder="Numéro de SIRET *" value={form.siret} onChange={(e) => setForm({ ...form, siret: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm bg-white" />
                <input required placeholder="Adresse *" value={form.adresse} onChange={(e) => setForm({ ...form, adresse: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm bg-white" />
                <input required type="tel" placeholder="Téléphone *" value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm bg-white" />
                <input required type="email" placeholder="Adresse e-mail *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm bg-white" />
                {status === "error" && <p className="text-xs font-semibold text-red-600">Erreur d&apos;envoi, réessayez.</p>}
                <button type="submit" disabled={status === "sending"} className="mt-2 w-full rounded-lg bg-[#0038A8] py-3 text-sm font-bold text-white hover:bg-[#002a80] disabled:opacity-60">{status === "sending" ? "Envoi..." : "Envoyer ma demande"}</button>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
